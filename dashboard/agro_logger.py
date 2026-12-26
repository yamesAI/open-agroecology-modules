#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Offline $AEM,1 CSV telemetry parser & sdg-impact-v1 exporter for all 6 Open Agroecology Modules (v1.1.0)."""

from __future__ import annotations

import argparse
import json
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable, Optional


@dataclass
class AemFrame:
    uptime_ms: int
    mode: str
    batt_v: float
    t1_c: float
    rh1_pct: float
    t2_c: float
    rh2_pct: float
    metric_a: float
    metric_b: float
    ch1_pct: int
    ch2_on: bool
    damper_deg: int
    fault_mask: int


def parse_aem_line(line: str) -> Optional[AemFrame]:
    s = line.strip()
    if not s.startswith("$AEM,1,"):
        return None
    parts = s.split(",")
    if len(parts) != 15:
        return None
    try:
        return AemFrame(
            uptime_ms=int(parts[2]),
            mode=parts[3],
            batt_v=float(parts[4]),
            t1_c=float(parts[5]),
            rh1_pct=float(parts[6]),
            t2_c=float(parts[7]),
            rh2_pct=float(parts[8]),
            metric_a=float(parts[9]),
            metric_b=float(parts[10]),
            ch1_pct=int(parts[11]),
            ch2_on=parts[12] == "1",
            damper_deg=int(parts[13]),
            fault_mask=int(parts[14]),
        )
    except ValueError:
        return None


def summarize_sdg_impact(frames: Iterable[AemFrame]) -> dict:
    items = list(frames)
    modes = sorted({f.mode for f in items})
    max_pfrp_hours = max((f.metric_a for f in items if f.mode == "COMPOST"), default=0.0)
    max_biochar_kg = max((f.metric_b for f in items if f.mode == "BIOCHAR"), default=0.0)
    peak_vpd = max((f.metric_a for f in items if f.mode == "NURSERY"), default=0.0)
    dew_locks = sum(1 for f in items if f.mode == "DRYER" and (f.fault_mask & 8))
    max_soil_flux = max((f.metric_a for f in items if f.mode == "SOIL_FLUX"), default=0.0)
    max_infiltration = max((f.metric_b for f in items if f.mode == "SOIL_FLUX"), default=0.0)
    fence_alerts = sum(1 for f in items if f.mode == "SILVOPASTURE" and (f.fault_mask & 32))
    ipm_threshold_hits = sum(1 for f in items if f.mode == "IPM_TRAP" and (f.fault_mask & 64))
    fault_frames = sum(1 for f in items if f.fault_mask != 0)

    return {
        "schema": "sdg-impact-v1",
        "kit": "open-agroecology-modules",
        "version": "1.1.0",
        "verified": False,
        "frames_parsed": len(items),
        "modes_observed": modes,
        "fault_frames": fault_frames,
        "metrics": {
            "dryer_dew_lock_frames": dew_locks,
            "nursery_peak_vpd_kpa": round(peak_vpd, 2),
            "compost_max_pfrp_hours": round(max_pfrp_hours, 2),
            "compost_pfrp_72h_met": max_pfrp_hours >= 72.0,
            "biochar_modeled_char_kg": round(max_biochar_kg, 2),
            "biochar_modeled_co2e_kg": round(max_biochar_kg * 1.98, 2),
            "soil_flux_max_umol_m2_s": round(max_soil_flux, 2),
            "soil_infiltration_max_mm_hr": round(max_infiltration, 1),
            "silvopasture_fence_short_alerts": fence_alerts,
            "ipm_bio_threshold_alerts": ipm_threshold_hits,
        },
        "disclaimer": "Modeled telemetry summary only (verified: false). Not a certified carbon credit or food-safety audit.",
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Parse $AEM,1 log file into sdg-impact-v1 JSON.")
    parser.add_argument("input", type=Path, help="Path to captured $AEM,1 text log")
    parser.add_argument("--out", type=Path, help="Optional JSON output file")
    args = parser.parse_args(argv)

    frames = [p for line in args.input.read_text(encoding="utf-8").splitlines() if (p := parse_aem_line(line)) is not None]
    text = json.dumps(summarize_sdg_impact(frames), indent=2)
    if args.out:
        args.out.write_text(text + "\n", encoding="utf-8")
    else:
        print(text)
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
