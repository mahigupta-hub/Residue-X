import csv
import math
import os
import tempfile

import pytest

# Use a throw-away database file for API tests (must be set before the app is imported).
_tmp = tempfile.NamedTemporaryFile(suffix=".db", delete=False)
_tmp.close()
os.environ["DATABASE_URL"] = f"sqlite:///{_tmp.name}"

from app.economics import QuoteRec, load_params  # noqa: E402
from app.importer import DEFAULT_CSV  # noqa: E402


def _f(v):
    return float(v) if v.strip() else None


def load_quotes():
    out = []
    with open(DEFAULT_CSV, encoding="utf-8") as fh:
        for r in csv.DictReader(fh):
            out.append(QuoteRec(r["id"], r["type"], r["name"], r["village"], float(r["latitude"]),
                                float(r["longitude"]), r["service"], _f(r["price"]), r["unit"],
                                _f(r["min_quantity"]), r["min_quantity_unit"] or None, _f(r["radius_km"]),
                                r["included_services"], r["source_tag"]))
    return out


@pytest.fixture
def params():
    return load_params()


@pytest.fixture
def quotes():
    return load_quotes()


def independent_road_km(a, b, factor=1.3):
    """Second, separately written distance formula used only to cross-check the engine."""
    lat1, lon1, lat2, lon2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    x = (lon2 - lon1) * math.cos((lat1 + lat2) / 2)
    y = lat2 - lat1
    return 6371.0088 * math.hypot(x, y) * factor


def pytest_sessionfinish(session, exitstatus):
    try:
        os.unlink(_tmp.name)
    except OSError:
        pass