# SPDX-License-Identifier: MIT
from agro_logger import parse_aem_line, summarize_sdg_impact


def test_parse_valid_and_invalid_aem_lines():
    good = "$AEM,1,12000,DRYER,13.30,31.2,48.0,39.8,34.5,2.45,14.80,75,0,90,0"
    frame = parse_aem_line(good)
    assert frame is not None
    assert frame.mode == "DRYER"
    assert frame.batt_v == 13.30
    assert frame.damper_deg == 90
    assert parse_aem_line("# comment") is None
    assert parse_aem_line("$AEM,1,bad") is None


def test_summarize_sdg_impact_always_unverified():
    lines = [
        "$AEM,1,1000,DRYER,13.10,24.0,85.0,25.0,82.0,0.10,16.00,0,0,0,8",
        "$AEM,1,2000,NURSERY,13.00,30.0,58.0,30.0,58.0,1.78,19.00,100,1,0,0",
        "$AEM,1,3000,COMPOST,12.90,61.0,0.0,22.0,50.0,74.50,25.00,65,0,0,0",
        "$AEM,1,4000,BIOCHAR,13.00,560.0,0.0,24.0,45.0,45.00,20.00,0,0,0,0",
    ]
    frames = [parse_aem_line(l) for l in lines]
    summary = summarize_sdg_impact([f for f in frames if f is not None])

    assert summary["schema"] == "sdg-impact-v1"
    assert summary["verified"] is False
    assert summary["frames_parsed"] == 4
    assert summary["metrics"]["dryer_dew_lock_frames"] == 1
    assert summary["metrics"]["compost_pfrp_72h_met"] is True
    assert summary["metrics"]["biochar_modeled_co2e_kg"] == 39.6
