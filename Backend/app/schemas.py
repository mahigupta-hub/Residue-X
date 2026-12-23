from typing import Optional

from pydantic import BaseModel, Field


class PoolFarm(BaseModel):
    village: str
    quantity_tonnes: float = Field(gt=0)


class CaseFields(BaseModel):
    crop: Optional[str] = None
    quantity_tonnes: Optional[float] = Field(default=None, gt=0)
    village: Optional[str] = None
    deadline_days: Optional[int] = Field(default=None, ge=0)
    machinery: Optional[list[str]] = None
    residue_condition: Optional[str] = None
    preferences: Optional[list[str]] = None
    pool_farms: Optional[list[PoolFarm]] = None


class CaseCreate(BaseModel):
    text: Optional[str] = None  # typed text or a speech transcript
    language: str = "en"        # en | hi | pa
    fields: Optional[CaseFields] = None  # structured override (UI corrections, tests)


class CaseOut(BaseModel):
    id: int
    language: str
    crop: Optional[str]
    quantity_tonnes: Optional[float]
    village: Optional[str]
    deadline_days: Optional[int]
    machinery: list[str]
    residue_condition: Optional[str]
    preferences: list[str]
    pool_farms: list[PoolFarm]
    confirmed: bool
    readback: str
    missing_fields: list[str]


class ImportBody(BaseModel):
    csv_text: Optional[str] = None  # omit to reload data/providers.csv


class EnquiryDraftBody(BaseModel):
    provider_ids: list[str]


class EnquiryApproveBody(BaseModel):
    provider_ids: list[str]
    approved: bool = False


class FarmerCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    mobile: str = Field(pattern=r"^[6-9]\d{9}$")
