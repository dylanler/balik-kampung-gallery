(function () {
  // Scene 065: Lok-Lok Skewer Van at Midnight
  // Style: Cross-Processed Found-Roll 35mm Night (inspired by BrushArena 080)

  const GRAIN_COLORS = ["#ff2ec4", "#c7e65a", "#2ec4c4", "#e07b39", "#fef3c0"];

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function poly(pts, curv = 0) {
    brush.beginShape(curv);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(true);
  }

  function haloBloom(x, y, r, colHex, coreHex = "#fff3d6") {
    brush.noStroke();
    brush.fillBleed(0.5, "out");
    brush.fill(colHex, 30);
    brush.circle(x, y, r * 1.45);
    brush.fill(colHex, 65);
    brush.circle(x, y, r * 0.9);
    brush.fill(colHex, 138);
    brush.circle(x, y, r * 0.44);
    brush.fill(coreHex, 232);
    brush.circle(x, y, r * 0.18);
    brush.noFill();
  }

  function drawSkewersAndBoilingStage() {
    // Warm halogen-illuminated interior showcase of the open-back lok-lok van!
    brush.noStroke();
    brush.wash("#143438", 255);
    brush.rect(282, 430, 636, 336);
    // Warm overhead halogen falloff illuminating the skewers cleanly!
    brush.fill("#c7e65a", 125);
    brush.fillBleed(0.35, "out");
    brush.rect(294, 434, 612, 165);
    brush.fill("#fef3c0", 145);
    brush.rect(340, 436, 520, 102);
    brush.noFill();
    brush.noWash();

    // Two crisp tiered icy stainless racks brimming with colorful lok-lok bamboo skewers!
    const rackRows = [
      { y: 548, h: 52, n: 24 },
      { y: 632, h: 54, n: 26 }
    ];
    const tipColors = ["#ff2ec4", "#f7c442", "#2ec4c4", "#c7e65a", "#e64638"];
    const foodKinds = ["fishball", "tofu", "sausage", "broccoli", "quail", "crabstick"];

    for (let r = 0; r < rackRows.length; r++) {
      const rack = rackRows[r];
      // Stainless ice trough backing
      brush.noStroke();
      brush.wash("#0d2830", 242);
      brush.rect(300, rack.y, 600, rack.h);
      brush.wash("#2ec4c4", 135);
      brush.rect(300, rack.y, 600, 7);
      // Crushed ice highlights glinting in trough
      brush.wash("#fef3c0", 155);
      for (let ic = 0; ic < 16; ic++) {
        brush.rect(314 + ic * 36 + random(-4, 4), rack.y + 8 + random(0, 10), random(14, 24), 5);
      }
      brush.noWash();

      // Upright color-coded bamboo skewers with unmistakably readable lok-lok snacks!
      for (let i = 0; i < rack.n; i++) {
        const sx = 318 + i * ((564) / (rack.n - 1)) + random(-2, 2);
        const baseY = rack.y + 18;
        const topY = baseY - random(62, 82);
        const tilt = random(-6, 6);
        const tipCol = tipColors[(i + r * 2) % tipColors.length];
        const kind = foodKinds[(i + r * 3) % foodKinds.length];

        // Bamboo skewer stick
        brush.noFill();
        brush.set("rotring", "#f4e6b8", 0.62);
        brush.line(sx, baseY + 14, sx + tilt, topY);

        // Color-coded painted price tip at very top of stick!
        brush.set("2B", tipCol, 1.55);
        brush.line(sx + tilt * 0.82, topY + 13, sx + tilt, topY - 4);

        brush.noStroke();
        if (kind === "fishball") {
          brush.wash("#fff9e2", 252);
          brush.circle(sx + tilt * 0.35, baseY - 14, 7.5, 0.15);
          brush.circle(sx + tilt * 0.55, baseY - 30, 7.2, 0.15);
          brush.circle(sx + tilt * 0.72, baseY - 45, 6.8, 0.15);
        } else if (kind === "tofu") {
          brush.wash("#e07b39", 252);
          brush.rect(sx - 7, baseY - 48, 15, 16);
          brush.wash("#f7c442", 252);
          brush.rect(sx - 6, baseY - 28, 14, 16);
        } else if (kind === "sausage") {
          brush.wash("#e63e38", 252);
          brush.rect(sx - 5, baseY - 52, 11, 38);
          brush.wash("#ff85a8", 190);
          brush.rect(sx - 3, baseY - 48, 4, 30);
        } else if (kind === "broccoli") {
          brush.wash("#238c4c", 252);
          brush.circle(sx + tilt * 0.45, baseY - 36, 10, 0.35);
          brush.wash("#c7e65a", 225);
          brush.circle(sx + tilt * 0.5 - 2, baseY - 41, 5.5, 0.3);
        } else if (kind === "crabstick") {
          brush.wash("#fef3c0", 250);
          brush.rect(sx - 5, baseY - 48, 11, 34);
          brush.wash("#ff2ec4", 220);
          brush.rect(sx - 5, baseY - 48, 11, 9);
          brush.rect(sx - 5, baseY - 26, 11, 8);
        } else {
          brush.wash("#f5ebd2", 250);
          brush.circle(sx + tilt * 0.35, baseY - 14, 6.5, 0.15);
          brush.circle(sx + tilt * 0.56, baseY - 29, 6.5, 0.15);
          brush.circle(sx + tilt * 0.74, baseY - 44, 6.2, 0.15);
        }
        brush.noWash();
      }
    }

    // Fold-out stainless rear counter ledge (y=708..786)
    brush.noStroke();
    brush.wash("#143942", 255);
    brush.rect(254, 708, 702, 76);
    brush.wash("#2ec4c4", 175);
    brush.rect(254, 708, 702, 10);
    brush.noWash();

    // Partitioned bubbling stainless boiling pots at left-center counter!
    brush.noStroke();
    brush.wash("#08171e", 255);
    brush.rect(334, 692, 276, 62);
    // Glowing bubbling clear-broth & spicy tom-yam compartments!
    brush.wash("#c7e65a", 195);
    brush.rect(344, 696, 124, 22);
    brush.wash("#e07b39", 215);
    brush.rect(476, 696, 124, 22);
    // Boiling bubbles + gleaming steel rim
    brush.wash("#fef3c0", 230);
    for (let b = 0; b < 9; b++) {
      brush.circle(356 + b * 28, 706 + random(-4, 4), random(3, 5.5), 0.2);
    }
    brush.noWash();
    brush.set("HB", "#fef3c0", 1.1);
    brush.line(334, 692, 610, 692);

    // Glowing jars of crimson sweet-chili & chunky peanut satay sauce on right counter!
    const jars = [
      { x: 648, glow: "#ff2ec4", fill: "#db2048" },
      { x: 706, glow: "#e07b39", fill: "#b8591e" },
      { x: 764, glow: "#ff2ec4", fill: "#e6354a" },
      { x: 822, glow: "#f7c442", fill: "#cc8620" }
    ];
    for (const j of jars) {
      brush.noStroke();
      brush.wash(j.fill, 245);
      brush.rect(j.x, 678, 44, 58);
      brush.wash(j.glow, 175);
      brush.rect(j.x + 6, 682, 12, 46);
      brush.noWash();
      brush.set("rotring", "#fef3c0", 0.72);
      brush.line(j.x + 22, 682, j.x + 36, 646);
    }
    haloBloom(718, 708, 78, "#ff2ec4", "#fef3c0");

    // TRANSLUCENT RISING STEAM WISPS CURLING NATURALLY UP ABOVE THE BOILING POTS!
    // (Light & airy — NEVER burying the colorful skewers behind opaque blobs!)
    brush.noStroke();
    brush.fillBleed(0.55, "out");
    brush.fill("#c7e65a", 46);
    brush.circle(465, 645, 118, 0.35);
    brush.fill("#fef3c0", 52);
    brush.circle(445, 595, 92, 0.35);
    brush.fill("#c7e65a", 42);
    brush.circle(515, 520, 122, 0.35);
    brush.fill("#fef3c0", 38);
    brush.circle(475, 455, 108, 0.35);
    brush.noFill();

    // Soft curling steam tendrils rising from pot up past the open halogen hatch
    for (let s = 0; s < 7; s++) {
      const sx = 372 + s * 36;
      brush.set("spray", s % 2 === 0 ? "#fef3c0" : "#c7e65a", 0.78);
      brush.spline(
        [
          [sx, 695],
          [sx + random(-24, 24), 605],
          [sx + random(-32, 32), 515],
          [sx + random(-38, 38), 425],
          [sx + random(-45, 45), 345]
        ],
        0.65
      );
    }
  }

  function drawCandidFriend(x, y, s, facing, dipX, dipY, hasCap = false) {
    // Organic, relaxed, candid 35mm silhouette of a midnight supper friend in t-shirt, shorts & slippers!
    brush.noStroke();
    brush.wash("#050d12", 255);

    // Slightly bent casual legs & rubber slippers
    poly(
      [
        [x - 28 * s, y + 128 * s], [x - 5 * s, y + 128 * s],
        [x - 10 * s, y + 195 * s], [x - 18 * s, y + 265 * s],
        [x - 34 * s, y + 265 * s], [x - 28 * s, y + 192 * s]
      ],
      0.15
    );
    poly(
      [
        [x + 6 * s, y + 128 * s], [x + 29 * s, y + 128 * s],
        [x + 36 * s, y + 194 * s], [x + 32 * s, y + 264 * s],
        [x + 14 * s, y + 264 * s], [x + 14 * s, y + 194 * s]
      ],
      0.15
    );
    // Flip-flop soles
    brush.rect(x - 42 * s, y + 262 * s, 36 * s, 10 * s);
    brush.rect(x + 10 * s, y + 262 * s, 36 * s, 10 * s);

    // Relaxed curved t-shirt back, rounded shoulders & loose shorts!
    poly(
      [
        [x - 16 * s, y - 16 * s], [x + 16 * s, y - 16 * s],
        [x + 48 * s, y + 2 * s], [x + 54 * s, y + 58 * s],
        [x + 42 * s, y + 138 * s], [x - 42 * s, y + 140 * s],
        [x - 52 * s, y + 60 * s], [x - 46 * s, y + 2 * s]
      ],
      0.32
    );

    // Natural tilted head & neck (+ optional backward baseball cap!)
    brush.rect(x - 12 * s, y - 30 * s, 24 * s, 22 * s);
    brush.circle(x + facing * 5 * s, y - 48 * s, 30 * s, 0.12);
    if (hasCap) {
      poly([[x - 28 * s, y - 62 * s], [x + 28 * s, y - 64 * s], [x - facing * 42 * s, y - 54 * s], [x - facing * 24 * s, y - 48 * s]], 0.15);
    }

    // Bent reaching elbow & forearm dipping a skewer into the pot!
    const elbowX = x + facing * 56 * s;
    const elbowY = y + 36 * s;
    poly(
      [
        [x + facing * 34 * s, y + 2 * s],
        [elbowX + facing * 10 * s, elbowY - 12 * s],
        [dipX + facing * 4, dipY - 8],
        [dipX - facing * 4, dipY + 12],
        [elbowX - facing * 6 * s, elbowY + 16 * s],
        [x + facing * 24 * s, y + 44 * s]
      ],
      0.22
    );

    // Opposite hand holding a small paper/plastic lok-lok plate!
    const plateX = x - facing * 46 * s;
    const plateY = y + 54 * s;
    poly(
      [
        [x - facing * 36 * s, y + 12 * s],
        [plateX - facing * 10 * s, plateY],
        [plateX + facing * 8 * s, plateY + 12 * s],
        [x - facing * 24 * s, y + 48 * s]
      ],
      0.2
    );
    brush.wash("#c7e65a", 185);
    brush.rect(plateX - 24 * s, plateY - 6 * s, 48 * s, 8 * s);
    brush.noWash();

    // Long bamboo skewer dipping into the steaming boiling pot!
    brush.set("rotring", "#fef3c0", 0.72);
    brush.line(dipX, dipY, dipX + facing * 56, dipY - 34);

    // Vivid cross-processed halogen & cyan photographic rim-light along head & shoulder!
    brush.set("2B", facing > 0 ? "#c7e65a" : "#2ec4c4", 1.15);
    brush.spline(
      [
        [x + facing * 22 * s, y - 68 * s],
        [x + facing * 34 * s, y - 44 * s],
        [x + facing * 32 * s, y - 16 * s],
        [x + facing * 46 * s, y + 8 * s]
      ],
      0.45
    );
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(6580);
    noiseSeed(6580);
    background("#0a141a");

    // 1. CROSS-PROCESSED MIDNIGHT SKY GRADIENT
    const skyTop = color("#09161e");
    const skyMid = color("#12343d");
    const skyLow = color("#5e7834");
    const bands = 42;
    brush.noStroke();
    for (let i = 0; i < bands; i++) {
      const t = i / (bands - 1);
      const c = t < 0.62 ? lerpColor(skyTop, skyMid, t / 0.62) : lerpColor(skyMid, skyLow, (t - 0.62) / 0.38);
      brush.wash(c, 255);
      brush.rect(0, (700 / bands) * i, 1200, 700 / bands + 3);
    }
    brush.noWash();

    // 2. CASUAL 4.2-DEGREE FOUND-35MM SNAPSHOT TILT
    push();
    translate(600, 620);
    rotate(-4.2);
    translate(-600, -620);

    // Shuttered Malaysian corner shophouses along midnight street
    for (let i = 0; i < 8; i++) {
      const bx = i * 170 - 55;
      const roofY = 235 + noise(i * 11) * 95;
      brush.set("HB", "#2ec4c4", 0.85);
      brush.fill("#0b1a20", 232);
      brush.fillBleed(0.05, "out");
      brush.rect(bx, roofY, 158, 720 - roofY);
      brush.noFill();
      brush.set("rotring", "#1e5864", 0.5);
      for (let w = 0; w < 3; w++) brush.rect(bx + 22 + w * 42, roofY + 38, 26, 48);
    }

    // Overhead Malaysian utility wires & pole
    brush.set("rotring", "#04100e", 1.0);
    brush.noFill();
    brush.spline([[-60, 175], [380, 220], [820, 195], [1280, 238]], 0.35);
    brush.spline([[-60, 130], [420, 178], [860, 152], [1280, 192]], 0.35);
    brush.line(125, 110, 125, 920);
    brush.line(1095, 115, 1095, 920);

    // Cropped tropical palm fronds on far left
    brush.set("2B", "#051418", 2.8);
    brush.spline([[-15, 860], [28, 660], [18, 450], [58, 340]], 0.4);
    for (let a = 0; a < 6; a++) {
      brush.set("2B", "#051418", 1.9);
      brush.flowLine(58, 340, random(130, 210), -140 + a * 38);
    }

    // Distant streetlamp blazing with hot magenta halo
    brush.set("rotring", "#04100e", 1.8);
    brush.line(125, 365, 185, 355);
    haloBloom(188, 358, 125, "#ff2ec4", "#fef3c0");

    // Damp midnight tarmac street & wet cyan/magenta reflections
    brush.noStroke();
    brush.wash("#071217", 255);
    brush.rect(-80, 885, 1360, 380);
    brush.noWash();
    brush.fill("#2ec4c4", 58);
    brush.fillBleed(0.45, "out");
    brush.rect(180, 945, 840, 120);
    brush.fill("#ff2ec4", 72);
    brush.rect(195, 965, 165, 95);
    brush.rect(860, 960, 175, 105);
    brush.noFill();

    // 3. HERO OPEN-BACK RETRO MALAYSIAN LOK-LOK VAN
    brush.noStroke();
    brush.wash("#03080b", 255);
    brush.rect(250, 858, 708, 78);
    brush.rect(275, 885, 78, 94);
    brush.rect(855, 885, 78, 94);

    // Boxy van rear metal body with retro accent stripes
    brush.wash("#122a33", 255);
    poly([[254, 362], [954, 362], [966, 515], [966, 882], [242, 882], [244, 515]]);
    brush.wash("#c7e65a", 215);
    brush.rect(244, 780, 44, 24);
    brush.rect(920, 780, 46, 24);
    brush.wash("#e64638", 220);
    brush.rect(244, 806, 44, 16);
    brush.rect(920, 806, 46, 16);

    // Propped-open rear hatchback canopy + strut rods
    brush.wash("#0c2028", 255);
    poly([[260, 364], [948, 364], [1020, 250], [188, 250]]);
    brush.wash("#1f4e59", 225);
    poly([[278, 356], [930, 356], [986, 268], [222, 268]]);
    brush.noWash();
    brush.set("2B", "#2ec4c4", 1.15);
    brush.line(276, 498, 222, 278);
    brush.line(932, 498, 986, 278);

    // Glowing illuminated roof sign board (geometric graphic blocks, no text)
    brush.noStroke();
    brush.wash("#fef3c0", 238);
    brush.rect(355, 204, 496, 48);
    brush.wash("#ff2ec4", 205);
    brush.rect(372, 214, 462, 12);
    brush.wash("#c7e65a", 220);
    for (let k = 0; k < 7; k++) brush.rect(384 + k * 64, 232, 44, 12);
    brush.noWash();
    haloBloom(604, 228, 150, "#c7e65a", "#fef3c0");

    // Blazing bare halogen fluorescent tube directly under open hatch
    brush.noStroke();
    brush.fill("#c7e65a", 95);
    brush.fillBleed(0.5, "out");
    brush.rect(325, 342, 558, 92);
    brush.fill("#fef3c0", 250);
    brush.rect(375, 366, 458, 22);
    brush.noFill();

    // Draw crystal-clear rainbow skewers, bubbling boiling pots, chili jars & airy steam!
    drawSkewersAndBoilingStage();

    // Lower chrome rear bumper & Malaysian license plate (geometric dots, no text)
    brush.noStroke();
    brush.wash("#22424d", 255);
    brush.rect(238, 842, 734, 34);
    brush.wash("#050c10", 255);
    brush.rect(528, 798, 154, 34);
    brush.wash("#fef3c0", 225);
    for (let k = 0; k < 6; k++) brush.rect(542 + k * 21, 808, 12, 14);
    brush.noWash();

    // Twin hot cross-processed magenta van taillights!
    brush.noStroke();
    brush.wash("#ff2ec4", 255);
    brush.rect(254, 788, 34, 48);
    brush.rect(920, 788, 34, 48);
    brush.noWash();
    haloBloom(270, 812, 120, "#ff2ec4", "#fff3d6");
    haloBloom(938, 812, 120, "#ff2ec4", "#fff3d6");

    // 4. CANDID MIDNIGHT LEPAK FRIENDS IN SLIPPERS DIPPING SKEWERS!
    drawCandidFriend(196, 822, 1.02, 1, 348, 742, true);
    drawCandidFriend(348, 875, 1.08, 1, 456, 748, false);
    drawCandidFriend(865, 868, 1.05, -1, 748, 745, true);
    drawCandidFriend(1018, 828, 1.01, -1, 876, 740, false);

    pop();

    // 5. HEAVY CROSS-PROCESSED 35MM SPRAY GRAIN & CRUSHED BLACK VIGNETTE
    for (let i = 0; i < 820; i++) {
      const x = random(1200);
      const y = random(1200);
      const base = color(random(GRAIN_COLORS));
      const c = color(red(base), green(base), blue(base), random(18, 62));
      brush.set("spray", c, random(0.45, 1.35));
      brush.noFill();
      brush.line(x, y, x + random(-1.6, 1.6), y + random(-1.6, 1.6));
    }

    brush.noStroke();
    brush.fill("#000000", 155);
    brush.fillBleed(0.6, "out");
    brush.circle(0, 0, 520);
    brush.circle(1200, 0, 520);
    brush.circle(0, 1200, 520);
    brush.circle(1200, 1200, 520);
    brush.fill("#000000", 72);
    brush.circle(0, 0, 760);
    brush.circle(1200, 0, 760);
    brush.circle(0, 1200, 760);
    brush.circle(1200, 1200, 760);
    brush.fill("#000000", 58);
    brush.rect(0, 0, 1200, 54);
    brush.rect(0, 1146, 1200, 54);
    brush.noFill();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
