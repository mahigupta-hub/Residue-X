"""Deterministic economics engine.

No LLM and no network in here. Every price comes from the quotes passed in,
and every conversion constant comes from data/parameters.json.

Net outcome = money in (sale value) minus all farmer-borne costs, in INR.
Ranges: low = worst case, base = typical, high = best case.
They are built from the spread of eligible quotes and the 2-3 t/acre conversion
range. No invented percentages.
"""
from __future__ import annotations

import json
import math
import statistics
from dataclasses import dataclass, field
from pathlib import Path
from typing import Optional

DATA_DIR = Path(__file__).resolve().parent.parent / "data"
PATHWAYS = ["in_situ", "sell", "process", "pool"]


def load_params(path: Optional[Path] = None) -> dict:
    with open(path or DATA_DIR / "parameters.json", encoding="utf-8") as f:
        return json.load(f)


@dataclass
class QuoteRec:
    provider_id: str
    provider_type: str
    name: str
    village: str
    lat: float
    lon: float
    service: str
    price: Optional[float]
    unit: str
    min_quantity: Optional[float]
    min_quantity_unit: Optional[str]
    radius_km: Optional[float]
    included_services: str = ""
    source_tag: str = "Simulated"
    quote_date: str = ""
    basis_note: str = ""


@dataclass
class CaseIn:
    crop: Optional[str] = "paddy"
    quantity_tonnes: Optional[float] = None
    village: Optional[str] = None
    deadline_days: Optional[int] = None
    machinery: list = field(default_factory=list)
    residue_condition: Optional[str] = None
    pool_farms: list = field(default_factory=list)  # neighbours: [{"village":..., "quantity_tonnes":...}]


# ----------------------------------------------------------------- geometry
def village_coords(name: Optional[str], params: dict):
    if not name:
        return None
    key = name.strip().lower()
    for canon, v in params["villages"].items():
        if key == canon.lower() or key in [a.lower() for a in v["aliases"]]:
            return tuple(v["coords"])
    return None


def haversine_km(a, b) -> float:
    r = 6371.0088
    la1, lo1, la2, lo2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 2 * r * math.asin(math.sqrt(h))


def road_km(a, b, params) -> float:
    return haversine_km(a, b) * params["road_factor"]["value"]


# ----------------------------------------------------------------- helpers
def spread(values):
    return min(values), statistics.median(values), max(values)


def acres_range(qty_t: float, params: dict):
    """(fewest acres, base acres, most acres) for a given tonnage."""
    t = params["straw_t_per_acre"]
    return qty_t / t["high"], qty_t / t["base"], qty_t / t["low"]


def reject_reason(q: QuoteRec, origin, qty_t, acres_base, params) -> Optional[str]:
    if q.min_quantity is not None:
        if q.min_quantity_unit == "acres":
            have, unit = acres_base, "acres"
        else:
            have, unit = qty_t, "tonnes"
        if have < q.min_quantity:
            return f"{q.name}: minimum lot {q.min_quantity:g} {unit} is above your {have:.1f} {unit}"
    if q.radius_km is not None:
        d = road_km(origin, (q.lat, q.lon), params)
        if d > q.radius_km:
            return f"{q.name}: about {d:.0f} km away, outside its {q.radius_km:g} km service radius"
    return None


def screen(cands, origin, qty_t, acres_base, params, extra=None):
    """Split candidate quotes into (eligible with price, eligible without price, rejected)."""
    priced, unpriced, rejected = [], [], []
    for q in cands:
        why = reject_reason(q, origin, qty_t, acres_base, params)
        if why is None and extra is not None:
            why = extra(q)
        if why:
            rejected.append((q, why))
        elif q.price is None:
            unpriced.append(q)
        else:
            priced.append(q)
    return priced, unpriced, rejected


def confidence_label(counts, tags) -> str:
    n = min(counts) if counts else 0
    if n >= 3 and tags == {"Real"}:
        return "high"
    if n >= 2:
        return "medium"
    return "low"


def make_option(pathway, status, params, net=None, assumptions=None, reasons=None,
                confidence=None, used=None, missing_quotes=None, extra=None) -> dict:
    p = params["pathways"][pathway]
    tags = {q.source_tag for q in (used or [])} | {params["pathways_source_tag"]}
    out = {
        "pathway": pathway,
        "status": status,  # ok | quote_required | unavailable | needs_input
        "available": status == "ok",
        "net_outcome": None if net is None else {
            "low": round(net[0]), "base": round(net[1]), "high": round(net[2]), "unit": "INR"},
        "time_days": p["time_days"],
        "effort": p["effort"],
        "confidence": confidence,
        "assumptions": (assumptions or []) + [
            "Time and effort are team assumptions (Simulated), not measured."],
        "reasons": reasons or [],
        "quotes_used": sorted({q.provider_id for q in (used or [])}),
        "quotes_missing": missing_quotes or [],
        "source_tag": "Real" if tags == {"Real"} else "Simulated",
    }
    if extra:
        out.update(extra)
    return out


def deadline_reason(pathway, case: CaseIn, params) -> Optional[str]:
    t = params["pathways"][pathway]["time_days"]
    if case.deadline_days is not None and t > case.deadline_days:
        return f"Needs about {t} days (assumption) but your deadline is {case.deadline_days} days"
    return None


def _names(qs):
    return ", ".join(q.name for q in qs)


# ----------------------------------------------------------------- pathway 1: retain in-situ
def eval_in_situ(case: CaseIn, quotes, params, origin) -> dict:
    pw = "in_situ"
    qty = case.quantity_tonnes
    a_lo, a_ba, a_hi = acres_range(qty, params)
    cands = [q for q in quotes if q.provider_type == "CHC" and "in-situ" in q.service.lower()]
    priced, unpriced, rejected = screen(cands, origin, qty, a_ba, params)
    dl = deadline_reason(pw, case, params)
    blocking = [dl] if dl else []
    if not priced and not unpriced:
        blocking.append("No in-situ machinery provider can serve this lot")
        blocking += [r for _, r in rejected]
    if blocking:
        return make_option(pw, "unavailable", params, reasons=blocking)
    if not priced:
        return make_option(pw, "quote_required", params, missing_quotes=[q.provider_id for q in unpriced],
                           reasons=[f"Quote required: {_names(unpriced)} have not given a price"])
    p_lo, p_ba, p_hi = spread([q.price for q in priced])
    cost = (p_lo * a_lo, p_ba * a_ba, p_hi * a_hi)  # (best, base, worst) cost
    assumptions = [
        f"Machinery package price {p_lo:g}-{p_hi:g} INR/acre from {len(priced)} quote(s)",
        f"{qty:g} t of straw = {a_lo:.1f}-{a_hi:.1f} acres at 2-3 t/acre",
        "Avoided burning penalties are not counted",
    ]
    if unpriced:
        assumptions.append(f"Not counted (no price given): {_names(unpriced)}")
    return make_option(pw, "ok", params, net=(-cost[2], -cost[1], -cost[0]), assumptions=assumptions,
                       confidence=confidence_label([len(priced)], {q.source_tag for q in priced}),
                       used=priced, missing_quotes=[q.provider_id for q in unpriced])


# ----------------------------------------------------------------- pathways 2 and 3: sell / process
def _acceptance(case: CaseIn):
    def check(q: QuoteRec):
        s = (q.included_services or "").lower()
        if "low-moisture" in s and (case.residue_condition or "").lower() == "wet":
            return f"{q.name}: accepts low-moisture straw only, but your straw is wet"
        return None
    return check


def _sale_core(buyer_types, case: CaseIn, quotes, params, qty, origin) -> dict:
    a_lo, a_ba, a_hi = acres_range(qty, params)
    buyers = [q for q in quotes if q.provider_type in buyer_types and "purchase" in q.service.lower()]
    b_ok, b_un, b_rej = screen(buyers, origin, qty, a_ba, params, _acceptance(case))
    balers = [q for q in quotes if q.provider_type == "CHC" and "baling" in q.service.lower()]
    c_ok, c_un, c_rej = screen(balers, origin, qty, a_ba, params)

    blocking = []
    if not b_ok and not b_un:
        blocking.append("No buyer can take this lot")
        blocking += [r for _, r in b_rej]
    if not c_ok and not c_un:
        blocking.append("No baling provider within reach")
        blocking += [r for _, r in c_rej]
    if blocking:
        return {"status": "unavailable", "reasons": blocking}
    missing = [q.provider_id for q in b_un + c_un]
    if not c_ok:
        return {"status": "quote_required", "missing": missing,
                "reasons": [f"Quote required: baling price not given by {_names(c_un)}"]}
    if not b_ok:
        return {"status": "quote_required", "missing": missing,
                "reasons": [f"Quote required: buyer price not given by {_names(b_un)}"]}

    bal_p = spread([q.price for q in c_ok])
    bal = (bal_p[0] * a_lo, bal_p[1] * a_ba, bal_p[2] * a_hi)

    t_ok, t_un, t_rej = screen([q for q in quotes if q.provider_type == "Transporter"],
                               origin, qty, a_ba, params)
    rows, skipped = [], []
    for b in b_ok:
        value = b.price * qty
        if "pickup included" in (b.included_services or "").lower():
            tr = (0.0, 0.0, 0.0)
        elif t_ok:
            d = road_km(origin, (b.lat, b.lon), params)
            r_lo, r_ba, r_hi = spread([t.price for t in t_ok])
            tr = (d * qty * r_lo, d * qty * r_ba, d * qty * r_hi)
        else:
            skipped.append(b)
            continue
        rows.append((b, value, tr))
    if not rows:
        if t_un:
            return {"status": "quote_required", "missing": missing + [q.provider_id for q in t_un],
                    "reasons": [f"Quote required: transport price not given by {_names(t_un)}"]}
        return {"status": "unavailable",
                "reasons": ["No transporter within reach"] + [r for _, r in t_rej]}

    best = max(v - bal[0] - tr[0] for _, v, tr in rows)
    worst = min(v - bal[2] - tr[2] for _, v, tr in rows)
    base = statistics.median([v - bal[1] - tr[1] for _, v, tr in rows])
    used = [b for b, _, _ in rows] + c_ok + (t_ok if any(tr[1] > 0 for _, _, tr in rows) else [])
    counts = [len(rows), len(c_ok)] + ([len(t_ok)] if any(tr[1] > 0 for _, _, tr in rows) else [])
    prices = spread([b.price for b, _, _ in rows])
    assumptions = [
        f"Buyer price {prices[0]:g}-{prices[2]:g} INR/tonne from {len(rows)} eligible quote(s)",
        f"Baling {bal_p[0]:g}-{bal_p[2]:g} INR/acre; {qty:g} t = {a_lo:.1f}-{a_hi:.1f} acres at 2-3 t/acre",
    ]
    if any(tr[1] > 0 for _, _, tr in rows):
        assumptions.append("Transport priced per tonne-km over estimated road distance (1.3 x straight line)")
    if skipped:
        assumptions.append(f"Not counted (no transporter within reach): {_names(skipped)}")
    if b_un:
        assumptions.append(f"Not counted (no price given): {_names(b_un)}")
    if c_un:
        assumptions.append(f"Baling quote not counted (no price given): {_names(c_un)}")
    return {"status": "ok", "net": (worst, base, best), "used": used, "counts": counts,
            "assumptions": assumptions, "missing": missing, "reasons": []}


def eval_sale(pathway, buyer_types, case: CaseIn, quotes, params, origin) -> dict:
    dl = deadline_reason(pathway, case, params)
    core = _sale_core(buyer_types, case, quotes, params, case.quantity_tonnes, origin)
    if dl:
        reasons = [dl] + (core["reasons"] if core["status"] == "unavailable" else [])
        return make_option(pathway, "unavailable", params, reasons=reasons)
    if core["status"] != "ok":
        return make_option(pathway, core["status"], params, reasons=core["reasons"],
                           missing_quotes=core.get("missing"))
    tags = {q.source_tag for q in core["used"]}
    return make_option(pathway, "ok", params, net=core["net"], assumptions=core["assumptions"],
                       confidence=confidence_label(core["counts"], tags), used=core["used"],
                       missing_quotes=core["missing"])


# ----------------------------------------------------------------- pathway 4: pool
def eval_pool(case: CaseIn, quotes, params, origin) -> dict:
    pw = "pool"
    dl = deadline_reason(pw, case, params)
    own_qty = case.quantity_tonnes or 0.0
    neighbours = [f for f in case.pool_farms if f.get("quantity_tonnes")]

    if not neighbours:
        reasons = [dl] if dl else []
        mins = [q.min_quantity for q in quotes if q.provider_type in ("Buyer", "Processor")
                and q.min_quantity_unit == "tonnes" and q.min_quantity is not None]
        if mins and own_qty < min(mins):
            reasons.append(f"Your lot of {own_qty:g} t is below the smallest buyer minimum ({min(mins):g} t). "
                           f"Pooling with neighbours would need at least {min(mins) - own_qty:g} t more.")
        reasons.append("Add neighbours' lots to compare pooling.")
        return make_option(pw, "unavailable" if dl else "needs_input", params, reasons=reasons)
    if dl:
        return make_option(pw, "unavailable", params, reasons=[dl])

    farms = [{"village": case.village, "quantity_tonnes": own_qty, "coords": origin}] if own_qty else []
    for f in neighbours:
        c = village_coords(f.get("village"), params)
        if c is None:
            return make_option(pw, "needs_input", params,
                               reasons=[f"Village '{f.get('village')}' not recognised for a pooled farm"])
        farms.append({"village": f["village"], "quantity_tonnes": float(f["quantity_tonnes"]), "coords": c})

    total = sum(f["quantity_tonnes"] for f in farms)
    hub = (sum(f["coords"][0] * f["quantity_tonnes"] for f in farms) / total,
           sum(f["coords"][1] * f["quantity_tonnes"] for f in farms) / total)
    sale = _sale_core(("Buyer", "Processor"), case, quotes, params, total, hub)
    if sale["status"] != "ok":
        return make_option(pw, sale["status"], params, reasons=sale["reasons"], missing_quotes=sale.get("missing"))

    t_ok, t_un, t_rej = screen([q for q in quotes if q.provider_type == "Transporter"],
                               hub, total, acres_range(total, params)[1], params)
    if not t_ok:
        if t_un:
            return make_option(pw, "quote_required", params, missing_quotes=[q.provider_id for q in t_un],
                               reasons=[f"Quote required: collection transport not priced by {_names(t_un)}"])
        return make_option(pw, "unavailable", params,
                           reasons=["No transporter can collect the pooled lot"] + [r for _, r in t_rej])
    r_lo, r_ba, r_hi = spread([t.price for t in t_ok])
    per_farm, coll_tot = [], [0.0, 0.0, 0.0]
    for f in farms:
        d = road_km(f["coords"], hub, params)
        c = (d * f["quantity_tonnes"] * r_lo, d * f["quantity_tonnes"] * r_ba, d * f["quantity_tonnes"] * r_hi)
        for i in range(3):
            coll_tot[i] += c[i]
        share = f["quantity_tonnes"] / total
        w, b, h = sale["net"]
        per_farm.append({
            "village": f["village"], "quantity_tonnes": f["quantity_tonnes"],
            "collection_cost": {"low": round(c[0]), "base": round(c[1]), "high": round(c[2]), "unit": "INR"},
            "net_outcome": {"low": round(share * w - c[2]), "base": round(share * b - c[1]),
                            "high": round(share * h - c[0]), "unit": "INR"},
        })
    w, b, h = sale["net"]
    net = (w - coll_tot[2], b - coll_tot[1], h - coll_tot[0])
    used = sale["used"] + t_ok
    counts = sale["counts"] + [len(t_ok)]
    assumptions = sale["assumptions"] + [
        f"{len(farms)} farms pooled = {total:g} t, collected at a hub near their weighted centre",
        f"Collection transport {r_lo:g}-{r_hi:g} INR/tonne-km; one booking, so provider minimums use the pooled lot",
        "Pooled net is shared by tonnage; each farm also bears its own collection cost",
    ]
    return make_option(pw, "ok", params, net=net, assumptions=assumptions,
                       confidence=confidence_label(counts, {q.source_tag for q in used}),
                       used=used, missing_quotes=sale["missing"],
                       extra={"pooled_quantity_tonnes": total, "farms": len(farms), "per_farm": per_farm})


# ----------------------------------------------------------------- entry point

def evaluate_all(case: CaseIn, quotes: list, params: dict) -> list:
    # Current economic calculations are validated only for paddy straw.
    if getattr(case, "crop", "paddy") not in (None, "", "paddy"):
        crop_name = case.crop.replace("_", " ").title()
        reason = (
            f"{crop_name} is recorded, but crop-specific conversion "
            "rates and verified pricing are not yet available. "
            "Please obtain local quotes before estimating outcomes."
        )
        return [
            make_option(pw, "needs_input", params, reasons=[reason])
            for pw in PATHWAYS
        ]

    missing = []
    if case.quantity_tonnes is None:
        missing.append("quantity")
    origin = None
    if case.village is None:
        missing.append("village")
    else:
        origin = village_coords(case.village, params)
        if origin is None:
            missing.append(f"village '{case.village}' is not recognised")
    if missing:
        return [
            make_option(pw, "needs_input", params, reasons=["Missing: " + ", ".join(missing)])
            for pw in PATHWAYS
        ]
    return [
        eval_in_situ(case, quotes, params, origin),
        eval_sale("sell", ("Buyer",), case, quotes, params, origin),
        eval_sale("process", ("Processor",), case, quotes, params, origin),
        eval_pool(case, quotes, params, origin),
    ]
