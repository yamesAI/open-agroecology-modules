// SPDX-License-Identifier: MIT
// Parametric 3D-printable mounts for Open Agroecology Modules v1.1.0 (Modules 1-6)
// MATERIAL WARNING: Print ONLY in UV-resistant PETG or ASA (never PLA in sun/compost heat!)

$fn = 48;

// 1. Ventilated SHT40 Radiation Shield Plate (Modules 1 & 2)
module sht40_radiation_plate(outer_d = 74, inner_d = 26, thickness = 2.4) {
  difference() {
    union() {
      cylinder(h = thickness, d = outer_d);
      translate([0, 0, thickness]) cylinder(h = 5, d1 = outer_d - 6, d2 = outer_d - 14);
    }
    translate([0, 0, -1]) cylinder(h = thickness + 8, d = inner_d);
    for (a = [0 : 120 : 240]) rotate([0, 0, a]) translate([outer_d/2 - 7, 0, -1]) cylinder(h = thickness + 8, d = 4.4);
  }
}

// 2. Artificial Leaf-Wetness Pad Clip (Module 2)
module leaf_pad_clip(board_w = 40, board_len = 54, wall = 2.6) {
  difference() {
    cube([board_w + wall*2, board_len + wall*2, 10]);
    translate([wall, wall, 3]) cube([board_w, board_len, 10]);
    translate([board_w/2 - 6, -1, 1]) cube([12, 8, 5]);
  }
}

// 3. 1m Stainless 8mm Compost Probe T-Handle Cap (Module 3A)
module compost_probe_handle(tube_od = 8.4) {
  difference() {
    union() {
      cylinder(h = 34, d = 22);
      translate([0, 0, 26]) rotate([0, 90, 0]) cylinder(h = 110, d = 20, center = true);
    }
    translate([0, 0, -1]) cylinder(h = 26, d = tube_od);
    translate([0, 0, 20]) cylinder(h = 20, d = 6.2);
  }
}

// 4. Open FluxBox 200mm PVC Collar Sensor Lid Flange (Module 4)
module fluxbox_sensor_mount(fan_w = 40.5, wall = 3) {
  difference() {
    cube([fan_w + wall*2, 72, 12]);
    translate([wall, 6, -1]) cube([fan_w, fan_w, 14]); // 40mm 5V mixing fan window
    // SCD41 / BME280 M3 standoffs
    translate([10, 58, -1]) cylinder(h = 14, d = 3.2);
    translate([36, 58, -1]) cylinder(h = 14, d = 3.2);
  }
}

// 5. Non-Contact Insulated Fence Pickup Saddle (Module 5 — keeps >=10mm insulation clearance!)
module fence_noncontact_clip(cable_d = 12) {
  difference() {
    cube([34, 46, 22]);
    translate([17, -1, 12]) rotate([-90, 0, 0]) cylinder(h = 48, d = cable_d);
    translate([11, -1, 12]) cube([12, 48, 12]);
  }
}

// 6. Delta IPM Trap ESP32-S3-CAM Ridge Bracket (Module 6 — 60 deg Coroplast peak)
module ipm_camera_ridge_mount() {
  difference() {
    linear_extrude(height = 48) polygon([[0, 0], [52, 0], [26, 24]]);
    translate([14, -1, 6]) cube([24, 14, 36]);
    translate([26, 2, 24]) rotate([90, 0, 0]) cylinder(h = 10, d = 11); // OV2640 lens bore
  }
}

// Preview layout of all 6 parametric parts
sht40_radiation_plate();
translate([95, -28, 0]) leaf_pad_clip();
translate([195, 0, 0]) compost_probe_handle();
translate([0, 95, 0]) fluxbox_sensor_mount();
translate([95, 95, 0]) fence_noncontact_clip();
translate([175, 95, 0]) ipm_camera_ridge_mount();
