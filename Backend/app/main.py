from contextlib import asynccontextmanager
import secrets
from datetime import datetime, timedelta, timezone
import re

from fastapi import Depends, FastAPI, HTTPException
from sqlalchemy.orm import Session

from . import schemas
from .db import SessionLocal, engine, get_db
from .economics import CaseIn, QuoteRec, evaluate_all, load_params
from .importer import import_default, import_providers_csv
from .intake import extract_fields, missing_fields, readback
from .models import Base, Farmer, FarmerCase, Provider, Quote
from fastapi.middleware.cors import CORSMiddleware

DISCLAIMER = ("Prototype: public data plus clearly labelled simulated providers and quotes. "
              "Not a live marketplace. No guaranteed income.")
# Demo-only OTP storage (temporary, in memory)
DEMO_OTPS = {}
OTP_EXPIRY_MINUTES = 5
MAX_OTP_ATTEMPTS = 3

@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(engine)
    with SessionLocal() as db:
        if db.query(Provider).count() == 0:
            import_default(db)
    yield


app = FastAPI(title="ResidueX API (prototype)", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def case_fields(c: FarmerCase) -> dict:
    return {"crop": c.crop, "quantity_tonnes": c.quantity_tonnes, "village": c.village,
            "deadline_days": c.deadline_days, "machinery": c.machinery or [],
            "residue_condition": c.residue_condition, "preferences": c.preferences or []}


def case_out(c: FarmerCase) -> dict:
    f = case_fields(c)
    return {"id": c.id, "language": c.language, **f, "pool_farms": c.pool_farms or [],
            "confirmed": c.confirmed, "readback": readback(f), "missing_fields": missing_fields(f)}


def get_case(db: Session, case_id: int) -> FarmerCase:
    c = db.get(FarmerCase, case_id)
    if c is None:
        raise HTTPException(404, "Case not found")
    return c


def apply_fields(c: FarmerCase, data: dict):
    for k, v in data.items():
        if v is None:
            continue
        if k == "pool_farms":
            v = [dict(x) for x in v]
        setattr(c, k, v)

@app.post("/auth/send-otp")
def send_demo_otp(body: dict):
    mobile = str(body.get("mobile", "")).strip()

    if not re.fullmatch(r"[6-9]\d{9}", mobile):
        raise HTTPException(422, "Enter a valid 10-digit Indian mobile number")

    otp = f"{secrets.randbelow(1_000_000):06d}"

    DEMO_OTPS[mobile] = {
        "otp": otp,
        "expires_at": datetime.now(timezone.utc) + timedelta(minutes=OTP_EXPIRY_MINUTES),
        "attempts": 0,
    }

    print(f"\n[RESIDUE X DEMO OTP] +91 {mobile}: {otp}\n")

    return {
        "status": "demo_otp_generated",
        "message": "Demo OTP generated. Check the backend terminal.",
        "expires_in_seconds": OTP_EXPIRY_MINUTES * 60,
    }
@app.post("/auth/verify-otp")
def verify_demo_otp(body: dict):
    mobile = str(body.get("mobile", "")).strip()
    entered_otp = str(body.get("otp", "")).strip()

    record = DEMO_OTPS.get(mobile)

    if record is None:
        raise HTTPException(400, "Please request a new OTP")

    if datetime.now(timezone.utc) > record["expires_at"]:
        DEMO_OTPS.pop(mobile, None)
        raise HTTPException(400, "OTP expired. Please request a new one")

    if record["attempts"] >= MAX_OTP_ATTEMPTS:
        DEMO_OTPS.pop(mobile, None)
        raise HTTPException(429, "Too many incorrect attempts. Request a new OTP")

    if not re.fullmatch(r"\d{6}", entered_otp) or entered_otp != record["otp"]:
        record["attempts"] += 1
        raise HTTPException(400, "Incorrect OTP")

    DEMO_OTPS.pop(mobile, None)

    return {
        "status": "verified",
        "message": "Mobile number verified successfully",
    }


@app.post("/farmers")
def create_farmer(data: schemas.FarmerCreate, db: Session = Depends(get_db)):
    existing_farmer = db.query(Farmer).filter(
        Farmer.mobile == data.mobile
    ).first()

    if existing_farmer:
        existing_farmer.name = data.name
        db.commit()
        db.refresh(existing_farmer)
        return {
            "status": "success",
            "message": "Farmer profile updated",
            "farmer": {
                "name": existing_farmer.name,
                "mobile": existing_farmer.mobile
            }
        }

    farmer = Farmer(
        name=data.name,
        mobile=data.mobile,
        created_at=datetime.now(timezone.utc).isoformat()
    )

    db.add(farmer)
    db.commit()
    db.refresh(farmer)

    return {
        "status": "success",
        "message": "Farmer profile created",
        "farmer": {
            "name": farmer.name,
            "mobile": farmer.mobile
        }
    }



@app.get("/health")
def health():
    return {"status": "ok", "disclaimer": DISCLAIMER}


@app.post("/cases", response_model=schemas.CaseOut)
def create_case(body: schemas.CaseCreate, db: Session = Depends(get_db)):
    data = extract_fields(body.text) if body.text else {}
    if body.fields:
        data.update(body.fields.model_dump(exclude_unset=True, exclude_none=True))
    c = FarmerCase(raw_text=body.text or "", language=body.language, machinery=[], preferences=[], pool_farms=[])
    apply_fields(c, data)
    db.add(c)
    db.commit()
    db.refresh(c)
    return case_out(c)


@app.get("/cases/{case_id}", response_model=schemas.CaseOut)
def read_case(case_id: int, db: Session = Depends(get_db)):
    return case_out(get_case(db, case_id))


@app.patch("/cases/{case_id}", response_model=schemas.CaseOut)
def correct_case(case_id: int, body: schemas.CaseFields, db: Session = Depends(get_db)):
    c = get_case(db, case_id)
    apply_fields(c, body.model_dump(exclude_unset=True, exclude_none=True))
    c.confirmed = False  # any correction needs a fresh confirmation
    db.commit()
    return case_out(c)


@app.post("/cases/{case_id}/confirm", response_model=schemas.CaseOut)
def confirm_case(case_id: int, db: Session = Depends(get_db)):
    c = get_case(db, case_id)
    if missing_fields(case_fields(c)) and (c.quantity_tonnes is None or c.village is None):
        raise HTTPException(422, "Quantity and village are required before confirming")
    c.confirmed = True
    db.commit()
    return case_out(c)


def load_quotes(db: Session) -> list:
    out = []
    for q in db.query(Quote).all():
        p = q.provider
        out.append(QuoteRec(provider_id=p.id, provider_type=p.type, name=p.name, village=p.village,
                            lat=p.latitude, lon=p.longitude, service=q.service, price=q.price, unit=q.unit,
                            min_quantity=q.min_quantity, min_quantity_unit=q.min_quantity_unit,
                            radius_km=q.radius_km, included_services=q.included_services or "",
                            source_tag=q.source_tag, quote_date=q.quote_date, basis_note=q.basis_note or ""))
    return out


@app.get("/cases/{case_id}/options")
def options(case_id: int, db: Session = Depends(get_db)):
    c = get_case(db, case_id)
    case = CaseIn(crop=c.crop or "paddy",
              quantity_tonnes=c.quantity_tonnes, village=c.village,
              deadline_days=c.deadline_days,
              machinery=c.machinery or [],
              residue_condition=c.residue_condition,
              pool_farms=c.pool_farms or [])
    return {"case_id": c.id, "confirmed": c.confirmed, "readback": readback(case_fields(c)),
            "options": evaluate_all(case, load_quotes(db), load_params()), "disclaimer": DISCLAIMER}


@app.get("/providers")
def providers(type: str | None = None, db: Session = Depends(get_db)):
    q = db.query(Provider)
    if type:
        q = q.filter(Provider.type == type)
    return [{"id": p.id, "type": p.type, "name": p.name, "village": p.village,
             "latitude": p.latitude, "longitude": p.longitude, "source_tag": p.source_tag,
             "quotes": [{"service": x.service, "price": x.price, "unit": x.unit, "quote_date": x.quote_date,
                         "min_quantity": x.min_quantity, "min_quantity_unit": x.min_quantity_unit,
                         "radius_km": x.radius_km, "included_services": x.included_services,
                         "quote_required": x.price is None, "source_tag": x.source_tag,
                         "basis_note": x.basis_note} for x in p.quotes]}
            for p in q.all()]


@app.post("/import/providers")
def import_providers(body: schemas.ImportBody, db: Session = Depends(get_db)):
    try:
        n = import_providers_csv(db, body.csv_text) if body.csv_text else import_default(db)
    except ValueError as e:
        raise HTTPException(422, str(e))
    return {"imported": n}


@app.post("/cases/{case_id}/enquiry/draft")
def enquiry_draft(case_id: int, body: schemas.EnquiryDraftBody, db: Session = Depends(get_db)):
    c = get_case(db, case_id)
    drafts = []
    for pid in body.provider_ids:
        p = db.get(Provider, pid)
        if p is None:
            raise HTTPException(404, f"Provider {pid} not found")
        drafts.append({
            "provider_id": p.id, "provider_name": p.name, "source_tag": p.source_tag,
            "draft": (f"Hello {p.name}. A farmer in {c.village} has about {c.quantity_tonnes:g} tonnes of "
                      f"{(c.crop or 'paddy').replace('_', ' ')} residue and needs it handled within {c.deadline_days} days. "
                      f"Please share your price, minimum lot and earliest pickup date.")
            if c.quantity_tonnes is not None and c.deadline_days is not None else
            f"Hello {p.name}. Please share your price, minimum lot and earliest date.",
            "sent": False})
    return {"drafts": drafts, "note": "Drafts only. Nothing is sent until the farmer approves."}


@app.post("/cases/{case_id}/enquiry/approve")
def enquiry_approve(case_id: int, body: schemas.EnquiryApproveBody, db: Session = Depends(get_db)):
    get_case(db, case_id)
    if not body.approved:
        raise HTTPException(400, "Farmer approval is required")
    return {"status": "recorded", "sent": False, "provider_ids": body.provider_ids,
            "note": "Prototype: providers are simulated, so no real message is sent."}