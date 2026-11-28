"""Hand-checked tests for the three personas. Numbers in comments are worked out by hand."""
import copy

import pytest

from app.economics import CaseIn, evaluate_all
from tests.conftest import independent_road_km


def by_path(options):
    return {o["pathway"]: o for o in options}


# ---------------------------------------------------------------- Persona A
def test_persona_a_small_farmer(quotes, params):
    # 5 t, Sunam, 7 days, no baler.
    # In-situ: only P01 is eligible (P02 too far, P03 minimum 3 acres > 2 acres).
    # acres = 5/3 = 1.667 (fewest), 5/2.5 = 2, 5/2 = 2.5 (most); price 2000 INR/acre.
    # cost = 3333 / 4000 / 5000, so net = -5000 (low), -4000 (base), -3333 (high).
    opts = by_path(evaluate_all(CaseIn(5, "Sunam", 7, ["none"]), quotes, params))
    n = opts["in_situ"]["net_outcome"]
    assert opts["in_situ"]["status"] == "ok"
    assert (n["low"], n["base"], n["high"]) == (-5000, -4000, -3333)
    assert opts["in_situ"]["quotes_used"] == ["P01"]
    assert opts["in_situ"]["confidence"] == "low"  # a single quote

    # Buyers need 10 t and 20 t, so selling is unavailable and says why.
    assert opts["sell"]["status"] == "unavailable"
    assert any("minimum lot" in r for r in opts["sell"]["reasons"])
    # Processing needs 10 days (> 7) and 15/25 t.
    assert opts["process"]["status"] == "unavailable"
    assert any("deadline" in r for r in opts["process"]["reasons"])
    # Pooling: 14 days > 7 and tells her how much more she would need (10 t - 5 t = 5 t).
    assert opts["pool"]["status"] == "unavailable"
    assert any("at least 5 t more" in r for r in opts["pool"]["reasons"])


# ---------------------------------------------------------------- Persona B
def test_persona_b_medium_farmer(quotes, params):
    # 25 t, Dhuri, 30 days. acres = 8.333 / 10 / 12.5.
    opts = by_path(evaluate_all(CaseIn(25, "Dhuri", 30, ["baler_access"]), quotes, params))

    # In-situ: P02 (2500) and P03 (2250) eligible; P01 is too far.
    # low net = -(2500 x 12.5) = -31250; base = -(median 2375 x 10) = -23750; high = -(2250 x 8.333) = -18750.
    n = opts["in_situ"]["net_outcome"]
    assert (n["low"], n["base"], n["high"]) == (-31250, -23750, -18750)
    assert opts["in_situ"]["confidence"] == "medium"  # two quotes

    # Process: only P07 (1900/t, same village, so no transport). P08 has no price.
    # value = 1900 x 25 = 47500. Baling 1500/acre: 12.5 / 15000 / 18750.
    # net = 47500 - 18750 = 28750 (low); 47500 - 15000 = 32500 (base); 47500 - 12500 = 35000 (high).
    n = opts["process"]["net_outcome"]
    assert (n["low"], n["base"], n["high"]) == (28750, 32500, 35000)
    assert "P08" in opts["process"]["quotes_missing"]

    # Sell: P05 (1700/t) in Sangrur; P06 is outside its 35 km radius from Dhuri.
    # Cross-check with an independently written distance formula.
    d = independent_road_km((30.368, 75.868), (30.245, 75.842))
    transport = d * 25 * 12  # P09 is the only priced transporter in reach (12 INR/t-km)
    value = 1700 * 25
    n = opts["sell"]["net_outcome"]
    assert n["low"] == pytest.approx(value - 1500 * 12.5 - transport, abs=2)
    assert n["base"] == pytest.approx(value - 1500 * 10 - transport, abs=2)
    assert n["high"] == pytest.approx(value - 1500 * (25 / 3) - transport, abs=2)

    assert opts["pool"]["status"] == "needs_input"


def test_wet_straw_blocks_low_moisture_processor(quotes, params):
    case = CaseIn(25, "Dhuri", 30, ["baler_access"], residue_condition="wet")
    opts = by_path(evaluate_all(case, quotes, params))
    # P07 refuses wet straw, P08 has no price, so the answer is "quote required" and not a number.
    assert opts["process"]["status"] == "quote_required"


# ---------------------------------------------------------------- Persona C
def test_persona_c_pooled_lot(quotes, params):
    # Coordinator's own 6 t at Sangrur plus five neighbours = 30 t.
    neighbours = [{"village": "Sunam", "quantity_tonnes": 4}, {"village": "Sunam", "quantity_tonnes": 3},
                  {"village": "Dhuri", "quantity_tonnes": 8}, {"village": "Dhuri", "quantity_tonnes": 5},
                  {"village": "Bhawanigarh", "quantity_tonnes": 4}]
    case = CaseIn(6, "Sangrur", 14, [], pool_farms=neighbours)
    opts = by_path(evaluate_all(case, quotes, params))

    # Single lots of 6 t miss every buyer minimum, but the pooled lot of 30 t clears them.
    assert opts["sell"]["status"] == "unavailable"
    pool = opts["pool"]
    assert pool["status"] == "ok"
    assert pool["pooled_quantity_tonnes"] == 30
    assert pool["farms"] == 6
    assert len(pool["per_farm"]) == 6

    # Per-farm nets must add up to the pooled net (within rounding of 6 farms).
    for k in ("low", "base", "high"):
        assert sum(f["net_outcome"][k] for f in pool["per_farm"]) == pytest.approx(pool["net_outcome"][k], abs=6)
    # Farms far from the hub pay more to collect.
    assert all(f["collection_cost"]["base"] >= 0 for f in pool["per_farm"])


# ---------------------------------------------------------------- rules
def test_prices_come_from_quotes_not_code(quotes, params):
    changed = copy.deepcopy(quotes)
    next(q for q in changed if q.provider_id == "P01").price = 3000
    opts = by_path(evaluate_all(CaseIn(5, "Sunam", 7), changed, params))
    assert opts["in_situ"]["net_outcome"]["base"] == -6000  # 3000 x 2 acres


def test_missing_baling_price_gives_quote_required(quotes, params):
    changed = copy.deepcopy(quotes)
    next(q for q in changed if q.provider_id == "P04").price = None
    opts = by_path(evaluate_all(CaseIn(25, "Dhuri", 30), changed, params))
    assert opts["sell"]["status"] == "quote_required"
    assert opts["sell"]["net_outcome"] is None
    assert "P04" in opts["sell"]["quotes_missing"]


def test_missing_inputs_ask_instead_of_guessing(quotes, params):
    opts = evaluate_all(CaseIn(None, "Sunam", 7), quotes, params)
    assert all(o["status"] == "needs_input" for o in opts)
    opts = evaluate_all(CaseIn(5, "Nowhereville", 7), quotes, params)
    assert all(o["status"] == "needs_input" for o in opts)


def test_every_option_carries_a_source_tag(quotes, params):
    for o in evaluate_all(CaseIn(25, "Dhuri", 30), quotes, params):
        assert o["source_tag"] in ("Real", "Simulated")