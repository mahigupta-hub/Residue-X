from typing import Optional

from sqlalchemy import JSON, Boolean, Float, ForeignKey, Integer, String
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    pass


class Provider(Base):
    __tablename__ = "provider"
    id: Mapped[str] = mapped_column(String, primary_key=True)
    type: Mapped[str] = mapped_column(String)  # CHC | Buyer | Processor | Transporter
    name: Mapped[str] = mapped_column(String)
    village: Mapped[str] = mapped_column(String)
    latitude: Mapped[float] = mapped_column(Float)
    longitude: Mapped[float] = mapped_column(Float)
    source_tag: Mapped[str] = mapped_column(String)  # Real | Simulated
    quotes: Mapped[list["Quote"]] = relationship(back_populates="provider", cascade="all, delete-orphan")


class Quote(Base):
    __tablename__ = "quote"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    provider_id: Mapped[str] = mapped_column(ForeignKey("provider.id"))
    service: Mapped[str] = mapped_column(String)
    price: Mapped[Optional[float]] = mapped_column(Float, nullable=True)  # None = quote required
    unit: Mapped[str] = mapped_column(String)
    quote_date: Mapped[str] = mapped_column(String)
    min_quantity: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    min_quantity_unit: Mapped[Optional[str]] = mapped_column(String, nullable=True)
    radius_km: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    included_services: Mapped[str] = mapped_column(String, default="")
    source_tag: Mapped[str] = mapped_column(String)
    basis_note: Mapped[str] = mapped_column(String, default="")
    provider: Mapped[Provider] = relationship(back_populates="quotes")


class FarmerCase(Base):
    __tablename__ = "farmer_case"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    raw_text: Mapped[str] = mapped_column(String, default="")
    language: Mapped[str] = mapped_column(String, default="en")
    crop: Mapped[Optional[str]] = mapped_column(String, nullable=True)
    quantity_tonnes: Mapped[Optional[float]] = mapped_column(Float, nullable=True)
    village: Mapped[Optional[str]] = mapped_column(String, nullable=True)
    deadline_days: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)
    machinery: Mapped[list] = mapped_column(JSON, default=list)
    residue_condition: Mapped[Optional[str]] = mapped_column(String, nullable=True)
    preferences: Mapped[list] = mapped_column(JSON, default=list)
    pool_farms: Mapped[list] = mapped_column(JSON, default=list)
    confirmed: Mapped[bool] = mapped_column(Boolean, default=False)


class Farmer(Base):
    __tablename__ = "farmer"

    mobile: Mapped[str] = mapped_column(String(10), primary_key=True)
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    created_at: Mapped[Optional[str]] = mapped_column(String, nullable=True)
