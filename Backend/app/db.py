import os

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

# SQLite by default so it runs anywhere. For PostgreSQL set, e.g.:
# DATABASE_URL=postgresql+psycopg2://residuex:residuex@localhost:5432/residuex
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./residuex.db")
_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
engine = create_engine(DATABASE_URL, connect_args=_args)
SessionLocal = sessionmaker(bind=engine, autoflush=False)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()