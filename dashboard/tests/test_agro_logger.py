# SPDX-License-Identifier: MIT
from agro_logger import parse_aem_line, summarize_sdg_impact


def test_parse_valid_and_invalid_aem_lines():
    good = "$AEM,1,12000,DRYER,13.30,31.2,48.0,39.8,34.5,2.45,14.80,75,0,90,0"
    frame = parse_aem_line(good)
    assert frame is not None
    assert frame.mode == "DRYER"
    assert frame.damper_deg == 90
    assert parse_aem_line("# comment") is None
    assert parse_aem_line("$AEM,1,bad") is None


def test_summarize_all_7_modes_always_unverified():
    lines = [
        "$AEM,1,1000,DRYER,13.10,24.0,85.0,25.0,82.0,0.10,16.00,0,0,0,8",
        "$AEM,1,2000,NURSERY,13.00,30.0,58.0,30.0,58.0,1.78,19.00,100,1,0,0",
        "$AEM,1,3000,COMPOST,12.90,61.0,0.0,22.0,50.0,74.50,25.00,65,0,0,0",
        "$AEM,1,4000,BIOCHAR,13.00,560.0,0.0,24.0,45.0,45.00,20.00,0,0,0,0",
        "$AEM,1,5000,SOIL_FLUX,13.10,23.5,58.0,101.3,60.0,4.82,115.00,30,1,0,0",
        "$AEM,1,6000,SILVOPASTURE,13.00,24.0,72.0,24.0,50.0,1.10,35.00,0,1,0,32",
        "$AEM,1,7000,IPM_TRAP,13.10,25.0,60.0,25.0,60.0,7.00,180.00,80,1,0,64",
    ]
    frames = [f for l in lines if (f := parse_aem_line(l)) is not None]
    summary = summarize_sdg_impact(frames)

    assert summary["schema"] == "sdg-impact-v1"
    assert summary["verified"] is False
    assert summary["frames_parsed"] == 7
    assert summary["metrics"]["soil_flux_max_umol_m2_s"] == 4.82
    assert summary["metrics"]["soil_infiltration_max_mm_hr"] == 115.0
    assert summary["metrics"]["silvopasture_fence_short_alerts"] == 1
    assert summary["metrics"]["ipm_bio_threshold_alerts"] == 1
