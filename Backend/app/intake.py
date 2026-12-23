"""Farmer intake: text/transcript -> structured fields.

Rule-based extraction runs first and works offline. If ANTHROPIC_API_KEY is set
and the `anthropic` package is installed, the LLM may fill fields the rules left
empty. Unknown fields stay None. They are never guessed.
"""
from __future__ import annotations

import json
import os
import re
from typing import Optional

from .economics import load_params

FIELDS = ["crop", "quantity_tonnes", "village", "deadline_days", "machinery",
          "residue_condition", "preferences"]

TONNE = r"(?:tonnes?|tons?|ton|t|टन|ਟਨ)"
QUINTAL = r"(?:quintals?|क्विंटल|ਕੁਇੰਟਲ)"
DAYS = r"(?:days?|din|दिन|ਦਿਨ)"
NUM = r"(\d+(?:[.,]\d+)?)"


def _num(s: str) -> float:
    return float(s.replace(",", "."))


def _find_village(text: str) -> Optional[str]:
    low = text.lower()
    params = load_params()
    for canon, v in params["villages"].items():
        for alias in [canon.lower()] + [a.lower() for a in v["aliases"]]:
            if alias in low:
                return canon
    return None


def rule_extract(text: str) -> dict:
    low = text.lower()
    out = {k: None for k in FIELDS}
    out["machinery"], out["preferences"] = [], []

    if re.search(r"paddy|rice|धान|ਝੋਨਾ|ਝੋਨੇ", low):
        out["crop"] = "paddy"

    m = re.search(NUM + r"\s*" + TONNE + r"(?![a-z])", low)
    if m:
        out["quantity_tonnes"] = _num(m.group(1))
    else:
        m = re.search(NUM + r"\s*" + QUINTAL, low)
        if m:
            out["quantity_tonnes"] = _num(m.group(1)) / 10.0  # 10 quintals = 1 tonne

    out["village"] = _find_village(text)

    m = re.search(NUM + r"\s*" + DAYS, low)
    if m:
        out["deadline_days"] = int(_num(m.group(1)))
    elif re.search(r"\b(?:a|one|1)\s+week\b", low):
        out["deadline_days"] = 7
    else:
        m = re.search(NUM + r"\s*weeks?", low)
        if m:
            out["deadline_days"] = int(_num(m.group(1)) * 7)

    if re.search(r"(no|without|don'?t have(?: a)?)\s+(?:a\s+)?baler|बेलर नहीं|ਬੇਲਰ ਨਹੀਂ", low):
        out["machinery"] = ["none"]
    elif re.search(r"baler|बेलर|ਬੇਲਰ", low):
        out["machinery"] = ["baler_access"]

    if re.search(r"\bwet\b|damp|नम|गीला|ਗਿੱਲਾ", low):
        out["residue_condition"] = "wet"
    elif re.search(r"\bdry\b|सूखा|ਸੁੱਕਾ", low):
        out["residue_condition"] = "dry"

    prefs = []
    if re.search(r"no upfront|without upfront|no cash upfront", low):
        prefs.append("no_upfront_cash")
    if re.search(r"low effort|minimum effort|less work", low):
        prefs.append("low_effort")
    if re.search(r"nearby|close by|not travel far|short distance", low):
        prefs.append("nearby_only")
    out["preferences"] = prefs
    return out


def llm_extract(text: str) -> Optional[dict]:
    """Optional. Returns None when no key/package or on any error."""
    if not os.getenv("ANTHROPIC_API_KEY"):
        return None
    try:
        import anthropic  # type: ignore

        client = anthropic.Anthropic()
        system = (
            "Extract a farmer's crop-residue case from the message. Reply with ONLY a JSON object with keys: "
            "crop, quantity_tonnes (number), village, deadline_days (integer), machinery (list of strings), "
            "residue_condition ('wet' or 'dry'), preferences (list of strings). "
            "Use null (or []) for anything the farmer did not say. Never guess. Never output prices."
        )
        msg = client.messages.create(model=os.getenv("LLM_MODEL", "claude-sonnet-5-5"), max_tokens=400,
                                     system=system, messages=[{"role": "user", "content": text}])
        raw = "".join(b.text for b in msg.content if getattr(b, "type", "") == "text")
        data = json.loads(raw[raw.index("{"): raw.rindex("}") + 1])
        clean = {k: data.get(k) for k in FIELDS}
        if clean["quantity_tonnes"] is not None:
            clean["quantity_tonnes"] = float(clean["quantity_tonnes"])
        if clean["deadline_days"] is not None:
            clean["deadline_days"] = int(clean["deadline_days"])
        for k in ("machinery", "preferences"):
            clean[k] = [str(x) for x in (clean[k] or [])]
        return clean
    except Exception:
        return None


def extract_fields(text: str) -> dict:
    fields = rule_extract(text)
    llm = llm_extract(text)
    if llm:
        for k in FIELDS:
            if fields[k] in (None, []) and llm.get(k) not in (None, []):
                fields[k] = llm[k]
    return fields


def missing_fields(fields: dict) -> list:
    return [k for k in ("quantity_tonnes", "village", "deadline_days") if fields.get(k) in (None, "")]


def readback(fields: dict) -> str:
    """Sentence the farmer confirms before any money is calculated."""
    def part(label, value):
        return f"{label}: {value if value not in (None, '', []) else 'not told yet'}"
    mach = ", ".join(fields.get("machinery") or []) or None
    return "; ".join([
        part("Crop", fields.get("crop")),
        part("Straw", f"{fields['quantity_tonnes']:g} tonnes" if fields.get("quantity_tonnes") is not None else None),
        part("Village", fields.get("village")),
        part("Deadline", f"{fields['deadline_days']} days" if fields.get("deadline_days") is not None else None),
        part("Machinery", mach),
    ]) + ". Is this correct?"