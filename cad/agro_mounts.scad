// SPDX-License-Identifier: MIT
// Parametric 3D-printable mounts for Open Agroecology Modules
// MATERIAL WARNING: Print ONLY in UV-resistant PETG or ASA (never PLA in direct sun/compost heat!)

$fn = 48;

// 1. Ventilated SHT40 Radiation Shield Plate (print 5 plates + stack on M4 threaded rods)
module sht40_radiation_plate(outer_d = 74, inner_d = 26, thickness = 2.4) {
  difference() {
    union() {
      cylinder(h = thickness, d = outer_d);
      translate([0, 0, thickness])
        cylinder(h = 5, d1 = outer_d - 6, d2 = outer_d - 14);
    }
    translate([0, 0, -1]) cylinder(h = thickness + 8, d = inner_d);
    for (a = [0 : 120 : 240]) {
      rotate([0, 0, a]) translate([outer_d/2 - 7, 0, -1])
        cylinder(h = thickness + 8, d = 4.4);
    }
  }
}

// 2. Artificial Leaf-Wetness Pad Angled Canopy Clip (Module 2 Nursery)
module leaf_pad_clip(board_w = 40, board_len = 54, wall = 2.6) {
  difference() {
    cube([board_w + wall*2, board_len + wall*2, 10]);
    translate([wall, wall, 3]) cube([board_w, board_len, 10]);
    // Drainage slot so mist never pools permanently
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
    // Cable exit bore through top center
    translate([0, 0, 20]) cylinder(h = 20, d = 6.2);
  }
}

// Layout preview of all 3 parts side-by-side
sht40_radiation_plate();
translate([95, -28, 0]) leaf_pad_clip();
translate([195, 0, 0]) compost_probe_handle();
