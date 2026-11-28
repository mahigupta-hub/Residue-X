import csv
import io
from pathlib import Path
from typing import Optional

from sqlalchemy.orm import Session

from .models import Provider, Quote

DEFAULT_CSV = Path(__file__).resolve().parent.parent / "data" / "providers.csv"
TYPES = {"CHC", "Buyer", "Processor", "Transporter"}
TAGS = {"Real", "Simulated"}


def _f(v: str) -> Optional[float]:
    v = (v or "").strip()
    return float(v) if v else None


def import_providers_csv(db: Session, csv_text: str) -> int:
    """Replace all providers/quotes with the CSV contents. Blank price stays None (quote required)."""
    rows = list(csv.DictReader(io.StringIO(csv_text)))
    errors = []
    for i, r in enumerate(rows, start=2):
        if r["type"] not in TYPES:
            errors.append(f"line {i}: type must be one of {sorted(TYPES)}")
        if r["source_tag"] not in TAGS:
            errors.append(f"line {i}: source_tag must be Real or Simulated")
        for col in ("latitude", "longitude"):
            if not (r.get(col) or "").strip():
                errors.append(f"line {i}: {col} is required")
    if errors:
        raise ValueError("; ".join(errors))
    db.query(Quote).delete()
    db.query(Provider).delete()
    for r in rows:
        db.add(Provider(id=r["id"], type=r["type"], name=r["name"], village=r["village"],
                        latitude=float(r["latitude"]), longitude=float(r["longitude"]),
                        source_tag=r["source_tag"]))
        db.add(Quote(provider_id=r["id"], service=r["service"], price=_f(r["price"]), unit=r["unit"],
                     quote_date=r["quote_date"], min_quantity=_f(r["min_quantity"]),
                     min_quantity_unit=(r.get("min_quantity_unit") or None),
                     radius_km=_f(r["radius_km"]), included_services=r["included_services"],
                     source_tag=r["source_tag"], basis_note=r["basis_note"]))
    db.commit()
    return len(rows)


def import_default(db: Session) -> int:
    return import_providers_csv(db, DEFAULT_CSV.read_text(encoding="utf-8"))