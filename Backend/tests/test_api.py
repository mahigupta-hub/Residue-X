import pytest
from fastapi.testclient import TestClient

from app.main import app


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as c:
        yield c


def test_health_has_disclaimer(client):
    assert "Not a live marketplace" in client.get("/health").json()["disclaimer"]


def test_full_flow_text_to_options(client):
    r = client.post("/cases", json={"text": "I have 5 tonnes of paddy straw in Sunam, no baler, 7 days",
                                    "language": "en"})
    assert r.status_code == 200
    case = r.json()
    assert case["quantity_tonnes"] == 5 and case["village"] == "Sunam"
    assert "Is this correct?" in case["readback"]

    opts = client.get(f"/cases/{case['id']}/options").json()
    assert [o["pathway"] for o in opts["options"]] == ["in_situ", "sell", "process", "pool"]
    assert opts["options"][0]["status"] == "ok"
    assert all(o["source_tag"] in ("Real", "Simulated") for o in opts["options"])

    # correcting a field resets confirmation and changes the answer
    client.post(f"/cases/{case['id']}/confirm")
    fixed = client.patch(f"/cases/{case['id']}", json={"quantity_tonnes": 25, "village": "Dhuri"}).json()
    assert fixed["confirmed"] is False
    opts = client.get(f"/cases/{case['id']}/options").json()
    assert opts["options"][1]["status"] == "ok"


def test_structured_case_with_pool(client):
    r = client.post("/cases", json={"fields": {
        "quantity_tonnes": 6, "village": "Sangrur", "deadline_days": 14,
        "pool_farms": [{"village": "Sunam", "quantity_tonnes": 4}, {"village": "Dhuri", "quantity_tonnes": 8}]}})
    cid = r.json()["id"]
    pool = client.get(f"/cases/{cid}/options").json()["options"][3]
    assert pool["pooled_quantity_tonnes"] == 18


def test_providers_flag_quote_required(client):
    ps = client.get("/providers", params={"type": "Processor"}).json()
    p08 = next(p for p in ps if p["id"] == "P08")
    assert p08["quotes"][0]["quote_required"] is True and p08["source_tag"] == "Simulated"


def test_import_rejects_bad_tag(client):
    bad = ("id,type,name,village,latitude,longitude,service,price,unit,quote_date,min_quantity,"
           "min_quantity_unit,radius_km,included_services,source_tag,basis_note\n"
           "X1,CHC,Fake,Sunam,30.1,75.8,In-situ CRM package,100,INR/acre,2026-12-01,1,acres,10,,Maybe,\n")
    assert client.post("/import/providers", json={"csv_text": bad}).status_code == 422


def test_nothing_is_sent_without_approval(client):
    cid = client.post("/cases", json={"text": "5 tonnes in Sunam 7 days"}).json()["id"]
    drafts = client.post(f"/cases/{cid}/enquiry/draft", json={"provider_ids": ["P01"]}).json()
    assert drafts["drafts"][0]["sent"] is False
    assert client.post(f"/cases/{cid}/enquiry/approve", json={"provider_ids": ["P01"]}).status_code == 400
    ok = client.post(f"/cases/{cid}/enquiry/approve", json={"provider_ids": ["P01"], "approved": True}).json()
    assert ok["sent"] is False