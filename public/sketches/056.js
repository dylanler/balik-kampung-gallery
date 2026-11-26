// Scene 056: Wok Hei Char Kuey Teow Flames (Api Char Kuey Teow Berapi)
// Style: Petrykivka Double-Loaded Flame Lacquer (ref 039)
(function () {
  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    // Rich full-bodied Ukrainian Petrykivka single-stroke comma brushes for glossy lacquer impact
    brush.add("comma", {
      type: "default", weight: 10.5, scatter: 0.008, sharpness: 0.78,
      grain: 0.34, opacity: 244, spacing: 0.14, pressure: [1, 1], rotate: "natural", markerTip: false
    });
    brush.add("commaFine", {
      type: "default", weight: 4.8, scatter: 0.005, sharpness: 0.85,
      grain: 0.24, opacity: 235, spacing: 0.12, pressure: [1, 1], rotate: "natural", markerTip: false
    });
    brush.add("commaThick", {
      type: "default", weight: 17.5, scatter: 0.012, sharpness: 0.72,
      grain: 0.38, opacity: 248, spacing: 0.15, pressure: [1, 1], rotate: "natural", markerTip: false
    });
    brush.add("berry", {
      type: "default", weight: 6.0, scatter: 0.01, sharpness: 0.65,
      grain: 0.28, opacity: 242, spacing: 0.18, pressure: [1, 1], rotate: "random", markerTip: false
    });
  }

  function drawComma(x, y, angle, length, headSize, curveAmt, brushName, col) {
    const pts = [];
    const n = 22;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      let pressure = headSize * Math.pow(1 - t, 1.85);
      if (t < 0.1) pressure = headSize * (0.78 + 0.22 * (t / 0.1));
      const d = length * t;
      const a = angle + curveAmt * t * t;
      pts.push([x + cos(a) * d, y + sin(a) * d, Math.max(pressure, 0.05)]);
    }
    brush.noFill();
    brush.noWash();
    brush.set(brushName, col, 1);
    brush.spline(pts, 0.42);
  }

  function drawFlamePetal(x, y, angle, length, headSize, curveAmt) {
    // Classic Petrykivka double-loaded flame petal: crimson -> blazing orange -> luminous egg-yolk gold -> incandescent tip!
    drawComma(x, y, angle, length, headSize * 1.15, curveAmt, "commaThick", "#C82814");
    drawComma(x + cos(angle) * 5, y + sin(angle) * 5, angle + curveAmt * 0.04, length * 0.9, headSize * 0.88, curveAmt * 0.95, "comma", "#FF6B1A");
    drawComma(x + cos(angle) * 10, y + sin(angle) * 10, angle + curveAmt * 0.07, length * 0.72, headSize * 0.62, curveAmt * 0.88, "comma", "#FFD23F");
    drawComma(x + cos(angle) * 14, y + sin(angle) * 14, angle + curveAmt * 0.09, length * 0.48, headSize * 0.42, curveAmt * 0.82, "commaFine", "#FFF6CC");
  }

  function drawKucher(x, y, angle, length, col) {
    const pts = [];
    const n = 18;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const pressure = 0.75 * Math.pow(1 - t, 1.55) + 0.06;
      const d = length * t;
      const a = angle + 56 * t * t + 18 * sin(t * 180);
      pts.push([x + cos(a) * d, y + sin(a) * d, Math.max(pressure, 0.04)]);
    }
    brush.noFill();
    brush.noWash();
    brush.set("commaFine", col, 1);
    brush.spline(pts, 0.4);
  }

  function drawPrawn(cx, cy, ang, sc) {
    // Plump luminous coral-pink curled tiger prawn painted in lush double-loaded Petrykivka commas!
    push();
    translate(cx, cy);
    rotate(ang);
    const segs = [
      [-18 * sc, -24 * sc, 24, 52 * sc, 1.38, 34],
      [6 * sc, -14 * sc, 60, 48 * sc, 1.32, 34],
      [18 * sc, 6 * sc, 104, 44 * sc, 1.2, 30],
      [10 * sc, 26 * sc, 152, 36 * sc, 1.02, 26],
      [-10 * sc, 34 * sc, 198, 28 * sc, 0.86, 20]
    ];
    for (const [sx, sy, sa, sl, sh, scv] of segs) {
      drawComma(sx, sy, sa, sl, sh, scv, "commaThick", "#D93E32");
      drawComma(sx, sy, sa + 2, sl * 0.9, sh * 0.78, scv * 0.92, "comma", "#FF8470");
      drawComma(sx, sy, sa + 4, sl * 0.68, sh * 0.48, scv * 0.85, "commaFine", "#FFF2E2");
    }
    // Red-orange fan tail & graceful sweeping whisker kucheri
    drawComma(-28 * sc, 28 * sc, 152, 28 * sc, 1.0, 20, "comma", "#F25A48");
    drawComma(-28 * sc, 28 * sc, 202, 28 * sc, 1.0, -20, "comma", "#FFD23F");
    drawKucher(-20 * sc, -24 * sc, -138, 46 * sc, "#FFE4C4");
    drawKucher(-14 * sc, -28 * sc, -106, 38 * sc, "#FF7E38");
    pop();
  }

  function drawNoodleRibbon(x, y, ang, len, bend) {
    // Wide, glowing, glossy flat Char Kuey Teow rice-noodle ribbon tossing mid-air!
    const pts = [];
    const n = 22;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const w = 0.82 + 0.32 * sin(t * 180);
      const px = x + cos(ang) * len * t - sin(ang) * sin(t * 180) * bend * 0.55;
      const py = y + sin(ang) * len * t + cos(ang) * sin(t * 180) * bend * 0.55;
      pts.push([px, py, w]);
    }
    brush.noFill();
    brush.noWash();
    // Savory soy-caramel char glaze under-stroke
    brush.set("commaThick", "#8C4A1C", 0.92);
    brush.spline(pts.map((p) => [p[0] + 3, p[1] + 4, p[2] * 0.92]), 0.45);
    // Warm golden toasted kuey teow ribbon body
    brush.set("comma", "#F2D28B", 1.05);
    brush.spline(pts, 0.45);
    // Glossy sunlit oil highlight along top ribbon ridge
    brush.set("commaFine", "#FFF6DC", 0.9);
    brush.spline(pts.map((p) => [p[0] - 2, p[1] - 3, p[2] * 0.55]), 0.45);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(56390);
    noiseSeed(56390);

    const LACQUER = "#080808";
    const VERMILION = "#FF6B1A";
    const SCARLET = "#D92C16";
    const GOLD = "#FFD23F";
    const CREAM = "#FFF6D8";
    const CHIVE = "#4BB856";
    const CHIVE_LT = "#94EB86";
    const COCKLE = "#C82828";

    background(LACQUER);

    // Warm radiant charcoal furnace aura glowing softly behind the wok and rising flame!
    brush.noStroke();
    brush.fillBleed(0.45, "out");
    brush.fillTexture(0.32, 0.22);
    brush.fill("#5C1808", 95);
    brush.circle(600, 920, 360, 0.22);
    brush.fill("#9C320E", 68);
    brush.circle(600, 620, 320, 0.25);
    brush.fill("#D95C16", 45);
    brush.circle(600, 560, 210, 0.22);
    brush.noFill();

    // 1. BLAZING CHARCOAL HAWKER BURNER FIRE PETALS LICKING BENEATH THE WOK!
    for (let i = 0; i < 19; i++) {
      const t = (i / 18) * 2 - 1;
      const bx = 600 + t * 265;
      const by = 985 + abs(t) * 22;
      const ang = -90 + t * 44 + random(-10, 10);
      const len = random(110, 195) * (1 - abs(t) * 0.22);
      drawFlamePetal(bx, by, ang, len, random(1.15, 1.7), -t * 34);
    }

    // 2. MONUMENTAL CURVED CAST-IRON WOK TILTED DYNAMICALLY IN MID-TOSS!
    push();
    translate(600, 845);
    rotate(-8);

    // Deep glossy blackened iron wok crescent
    brush.noStroke();
    brush.wash("#141215", 255);
    brush.beginShape(0.35);
    brush.vertex(-392, -24);
    brush.vertex(-332, 94);
    brush.vertex(-185, 168);
    brush.vertex(0, 188);
    brush.vertex(185, 168);
    brush.vertex(332, 94);
    brush.vertex(392, -24);
    brush.vertex(305, 22);
    brush.vertex(0, 48);
    brush.vertex(-305, 22);
    brush.endShape(CLOSE);

    // Interior recessed dark steel bowl glowing warmly from wok hei!
    brush.wash("#261B19", 255);
    brush.beginShape(0.35);
    brush.vertex(-382, -22);
    brush.vertex(-198, -64);
    brush.vertex(0, -76);
    brush.vertex(198, -64);
    brush.vertex(382, -22);
    brush.vertex(225, 30);
    brush.vertex(0, 46);
    brush.vertex(-225, 30);
    brush.endShape(CLOSE);
    brush.noWash();

    // Glowing firelit orange-gold steel wok rim painted in Petrykivka stroke!
    const wokRim = [];
    for (let i = 0; i <= 26; i++) {
      const t = i / 26;
      const x = lerp(-386, 386, t);
      const y = -22 + 68 * sin(t * 180);
      wokRim.push([x, y, 0.65 + 0.55 * sin(t * 180)]);
    }
    brush.set("comma", VERMILION, 1.0);
    brush.spline(wokRim, 0.4);
    brush.set("commaFine", GOLD, 0.95);
    brush.spline(wokRim.map((p) => [p[0], p[1] - 4, p[2] * 0.65]), 0.4);

    // Celebratory Petrykivka firelight reflections dancing across the curved wok belly!
    for (let i = 0; i < 11; i++) {
      const t = (i / 10) * 2 - 1;
      const wx = t * 255;
      const wy = 142 - t * t * 76;
      drawComma(wx, wy, 180 * (t < 0 ? 1 : 0) - t * 26, random(78, 128), random(0.95, 1.35), t * 24, "comma", i % 2 ? VERMILION : SCARLET);
      drawComma(wx, wy + 5, 180 * (t < 0 ? 1 : 0) - t * 26, random(48, 84), 0.72, t * 20, "commaFine", GOLD);
    }

    // Long riveted wok handle sweeping left & steel hawker spatula (chuan) dipping right!
    brush.noStroke();
    brush.wash("#221A1A", 255);
    brush.beginShape(0);
    brush.vertex(-384, -32);
    brush.vertex(-575, -112);
    brush.vertex(-560, -76);
    brush.vertex(-372, -2);
    brush.endShape(CLOSE);
    brush.noWash();
    drawComma(-388, -24, -158, 185, 0.85, 6, "commaFine", GOLD);

    brush.noStroke();
    brush.wash("#3E3D46", 255);
    brush.beginShape(0);
    brush.vertex(242, -32);
    brush.vertex(492, -268);
    brush.vertex(514, -246);
    brush.vertex(268, -10);
    brush.endShape(CLOSE);
    brush.noWash();
    drawComma(256, -24, -44, 295, 0.85, 4, "commaFine", CREAM);
    pop();

    // 3. GRAND EXPLOSIVE PETRYKIVKA GARLAND OF WOK-HEI FLAMES!
    // Sweeping wide celebratory flame arch erupting from the wok across the entire upper lacquer night!
    function flameSpine(t) {
      const x = 600 + sin(t * 250 - 35) * 195 * (0.45 + 0.55 * sin(t * 180));
      const y = lerp(825, 130, t);
      return [x, y];
    }

    // Main surging central flame garland (lush billowing double-loaded teardrop petals!)
    for (let i = 0; i < 30; i++) {
      const t = i / 29;
      const [fx, fy] = flameSpine(t);
      const len = lerp(195, 92, pow(t, 0.8));
      const lobes = 5;
      for (let k = 0; k < lobes; k++) {
        const spread = (k / (lobes - 1) - 0.5) * 145;
        const ang = -90 + spread + random(-14, 14);
        const curve = spread * 0.6 + random(-24, 24);
        const head = lerp(1.75, 0.9, t) * random(0.85, 1.18);
        drawFlamePetal(fx + random(-48, 48), fy + random(-28, 28), ang, len * random(0.75, 1.25), head, curve);
      }
      // Blazing incandescent golden-white fire heart strokes bursting inside the wok hei!
      if (i % 2 === 0 && t < 0.86) {
        drawComma(fx + random(-28, 28), fy, -90 + random(-42, 42), len * 0.85, 1.35, random(-38, 38), "comma", GOLD);
        drawComma(fx + random(-18, 18), fy + 6, -90 + random(-25, 25), len * 0.56, 0.95, random(-28, 28), "commaFine", CREAM);
      }
    }

    // Lush curling baroque side flame plumes curving organically INWARD around the tossed noodles!
    for (const side of [-1, 1]) {
      for (let i = 0; i < 12; i++) {
        const t = i / 11;
        // Graceful S-arc billowing outward from wok rim then curling inward toward flame crown!
        const fx = 600 + side * (168 + sin(t * 175) * 205);
        const fy = lerp(775, 235, pow(t, 0.84));
        const ang = -90 + side * cos(t * 175) * 44;
        const len = lerp(155, 82, t);
        drawFlamePetal(fx, fy, ang, len, lerp(1.48, 0.82, t), -side * 52);
        drawFlamePetal(fx - side * 26, fy + 14, ang - side * 22, len * 0.82, lerp(1.25, 0.68, t), -side * 38);
      }
    }

    // 4. LUMINOUS TOSSED FLAT RICE NOODLES (CHAR KUEY TEOW RIBBONS) ARCS MID-AIR!
    const noodleArcs = [
      [335, 688, -32, 195, 46],
      [412, 578, -20, 215, -52],
      [512, 472, 12, 205, 48],
      [624, 535, -16, 195, -44],
      [455, 712, -6, 225, 42],
      [372, 438, 22, 175, -38],
      [672, 668, -28, 195, 46],
      [498, 345, 8, 185, -42],
      [295, 558, -42, 165, 36],
      [755, 562, -142, 170, -38],
      [482, 624, 16, 210, 46],
      [584, 412, -24, 165, 38],
      [428, 285, 14, 150, -34],
      [645, 315, -22, 145, 32]
    ];
    for (const [nx, ny, na, nl, nb] of noodleArcs) {
      drawNoodleRibbon(nx, ny, na, nl, nb);
    }

    // 5. PLUMP CURLED CORAL-PINK PRAWNS DANCING HEROICALLY THROUGH THE WOK-HEI!
    drawPrawn(418, 532, -32, 1.22);
    drawPrawn(712, 462, 38, 1.25);
    drawPrawn(558, 336, -12, 1.12);
    drawPrawn(312, 652, -55, 1.02);
    drawPrawn(786, 636, 62, 1.06);
    drawPrawn(592, 648, 18, 1.15);

    // 6. VIVID EMERALD CHINESE CHIVES (KUCAI), CRISP BEAN SPROUTS & RUBY COCKLES!
    for (let i = 0; i < 38; i++) {
      const cx = random(245, 955);
      const cy = random(245, 755);
      if (dist(cx, cy, 600, 520) > 395) continue;
      const ang = random(360);
      const len = random(54, 108);
      const curve = random(-42, 42);
      drawComma(cx, cy, ang, len, random(0.85, 1.25), curve, "comma", CHIVE);
      drawComma(cx, cy, ang + 3, len * 0.78, 0.58, curve * 0.9, "commaFine", CHIVE_LT);
    }

    // Crisp ivory bean sprouts (taugeh) with glowing golden berry heads
    for (let i = 0; i < 36; i++) {
      const bx = random(275, 925);
      const by = random(265, 755);
      if (dist(bx, by, 600, 525) > 365) continue;
      drawComma(bx, by, random(360), random(34, 62), 0.78, random(-52, 52), "commaFine", CREAM);
      brush.noStroke();
      brush.wash(GOLD, 250);
      brush.circle(bx, by, 5.5, 0.14);
      brush.noWash();
    }

    // Plump ruby blood cockles (kerang) + scrambled golden egg blossoms
    for (const [kx, ky] of [[478, 602], [642, 578], [524, 452], [712, 554], [405, 658], [608, 718], [462, 392], [652, 384]]) {
      brush.noStroke();
      brush.wash(COCKLE, 250); brush.circle(kx, ky, 15, 0.22);
      brush.wash("#FF806E", 230); brush.circle(kx - 2, ky - 2, 8.5, 0.18);
      brush.noWash();
      drawComma(kx - 6, ky - 5, random(-40, 40), 22, 0.7, 30, "commaFine", CREAM);
    }

    // 7. CELEBRATORY GOLDEN 'KUCHERI' SPARK CURLS & FLOATING EMBERS AGAINST GLOSSY BLACK!
    for (let i = 0; i < 58; i++) {
      const sx = random(110, 1090);
      const sy = random(65, 780);
      const col = random([GOLD, CREAM, VERMILION, "#FF9E44"]);
      drawKucher(sx, sy, random(-145, -35), random(26, 58), col);
    }

    brush.noStroke();
    for (let i = 0; i < 72; i++) {
      const ex = random(110, 1090);
      const ey = random(55, 750);
      brush.wash(random([GOLD, CREAM, VERMILION]), random(200, 255));
      brush.circle(ex, ey, random(2.8, 6.8), 0.12);
    }
    brush.noWash();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
