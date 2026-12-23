from app.intake import missing_fields, readback, rule_extract


def test_english_intake():
    f = rule_extract("I have 5 tonnes of paddy straw in Sunam, no baler, need to clear in 7 days")
    assert f["crop"] == "paddy"
    assert f["quantity_tonnes"] == 5
    assert f["village"] == "Sunam"
    assert f["deadline_days"] == 7
    assert f["machinery"] == ["none"]


def test_quintals_and_hindi():
    f = rule_extract("मेरे पास धुरी में 250 क्विंटल धान की पराली है, 20 दिन")
    assert f["quantity_tonnes"] == 25
    assert f["village"] == "Dhuri"
    assert f["deadline_days"] == 20


def test_unknown_stays_null_and_is_read_back_as_not_told():
    f = rule_extract("I have some straw")
    assert f["quantity_tonnes"] is None and f["village"] is None and f["deadline_days"] is None
    assert set(missing_fields(f)) == {"quantity_tonnes", "village", "deadline_days"}
    assert "not told yet" in readback(f)