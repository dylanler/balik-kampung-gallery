(function () {
  // Scene 077 — Crossing a Sarawak River by Wooden Ferry
  // Style: Wave-Field Intaglio River Engraving (burin wave swells, aquatint plate tone & hatching)

  const PAPER = "#F5F0E0";
  const INK = "#181410";
  const INK_SOFT = "#3A332A";
  const AMBER = "#C96E3C";
  const GOLD = "#F2BD5C";
  const EARTH = "#7A5236";
  const FOREST = "#284F3E";
  const DUSK = "#3A3B5E";

  const WATER_TOP = 418;

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function resetBrush() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noField();
    brush.noClip();
  }

  function washPoly(pts, col, alpha, curv = 0) {
    resetBrush();
    brush.wash(col, alpha);
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
    brush.noWash();
  }

  function hatchPoly(pts, tool, col, weight, spacing, angle, opts = {}) {
    resetBrush();
    brush.hatchStyle(tool, col, weight);
    brush.hatch(spacing, angle, opts);
    brush.beginShape(0);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
    brush.noHatch();
  }

  function strokePoly(pts, col, w, tool = "rotring", closed = true, curv = 0) {
    resetBrush();
    brush.set(tool, col, w);
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(closed ? CLOSE : undefined);
    brush.noStroke();
  }

  function drawPlateToneAndSky() {
    // Seamless soft dusk aquatint sky plate-tone gradient (zero geometric trapezoid seams!)
    const sunX = 590;
    const sunY = 286;
    for (let i = 0; i < 16; i++) {
      const y0 = lerp(36, WATER_TOP, i / 16);
      const y1 = lerp(36, WATER_TOP, (i + 1.06) / 16);
      const t = i / 15;
      washPoly([[36, y0], [1164, y0], [1164, y1], [36, y1]], t < 0.45 ? DUSK : AMBER, t < 0.45 ? lerp(34, 10, t / 0.45) : lerp(12, 48, (t - 0.45) / 0.55));
    }

    // Soft concentric radial dusk sun aquatint bloom (zero sharp edges!)
    resetBrush();
    for (const [r, a] of [[240, 14], [175, 20], [120, 28], [76, 44]]) {
      brush.wash(GOLD, a);
      brush.circle(sunX, sunY, r, 0.08);
    }
    brush.noWash();

    // Soft unwiped corner plate tone
    washPoly([[36, 36], [310, 36], [190, 220], [36, 280]], "#766F62", 30);
    washPoly([[1164, 36], [890, 36], [1010, 220], [1164, 280]], "#766F62", 30);

    // Engraved horizontal sky burin lines thinning softly around the dusk sun
    resetBrush();
    brush.set("pen", "#4A433B", 0.36);
    for (let y = 48; y < 385; y += 9.2) {
      const dy = abs(y - sunY);
      if (dy < 62) {
        const gap = sqrt(max(0, 62 * 62 - dy * dy)) * 1.48;
        brush.line(42, y, sunX - gap, y + random(-0.8, 0.8));
        brush.line(sunX + gap, y, 1158, y + random(-0.8, 0.8));
      } else {
        brush.line(42, y, 1158, y + random(-1, 1));
      }
    }
    brush.set("pen", "#524C54", 0.25);
    for (let y = 44; y < 178; y += 14) brush.line(42, y, 1158, y);
    brush.noStroke();

    // Pale scraped-paper setting dusk sun disc
    washPoly(
      Array.from({ length: 36 }, (_, i) => [sunX + 42 * cos(i * 10), sunY + 42 * sin(i * 10)]),
      "#FBF5E4",
      245
    );
    resetBrush();
    brush.set("pen", AMBER, 0.45);
    brush.circle(sunX, sunY, 44, 0.1);
    brush.noStroke();
  }

  function drawFarShoreNipahAndKampung() {
    // Organic multi-layered Bornean rainforest canopy silhouette along the far Sarawak shore
    const backRidge = [[36, WATER_TOP + 2]];
    for (let x = 36; x <= 1164; x += 18) {
      const n = noise(x * 0.011 + 4.2);
      const canopy = 34 + 38 * n + (x > 160 && x < 420 ? 18 : 0) + (x > 740 && x < 1070 ? 28 : 0) + 12 * sin(x * 0.9);
      backRidge.push([x, WATER_TOP - canopy]);
    }
    backRidge.push([1164, WATER_TOP + 2]);
    washPoly(backRidge, FOREST, 165, 0.22);
    hatchPoly(backRidge, "pen", "#182820", 0.55, 5.2, 68, { rand: 0.16 });
    hatchPoly(backRidge, "pen", INK, 0.44, 7.2, -42, { rand: 0.14 });

    // Towering emergent Sarawak rainforest crowns & sweeping clusters of feathery NIPAH PALMS!
    resetBrush();
    for (let x = 52; x <= 1146; x += random(20, 38)) {
      const baseY = WATER_TOP - 1;
      const fronds = floor(random(6, 10));
      for (let f = 0; f < fronds; f++) {
        const ang = map(f, 0, fronds - 1, -158, -22) + random(-5, 5);
        const len = random(30, 66);
        const mx = x + cos(ang) * len * 0.55;
        const my = baseY + sin(ang) * len * 0.68;
        const ex = x + cos(ang) * len;
        const ey = baseY + sin(ang) * len + 14;
        brush.set("pen", f % 2 === 0 ? "#16241C" : FOREST, random(0.45, 0.85));
        brush.spline([[x, baseY], [mx, my], [ex, ey]], 0.62);
      }
    }

    // Varied authentic stilted Sarawak riverside kampung houses with warm dusk porch lights
    const houses = [
      [148, 0.95], [218, 1.15], [286, 0.85], [344, 0.92],
      [784, 1.05], [858, 1.2], [932, 0.92], [1006, 1.08],
    ];
    for (const [hx, sc] of houses) {
      const hy = WATER_TOP - 8 * sc;
      washPoly([[hx - 18 * sc, hy - 14 * sc], [hx + 18 * sc, hy - 14 * sc], [hx + 18 * sc, hy + 4 * sc], [hx - 18 * sc, hy + 4 * sc]], "#282019", 240);
      washPoly([[hx - 25 * sc, hy - 13 * sc], [hx, hy - 29 * sc], [hx + 25 * sc, hy - 13 * sc]], "#1D1712", 248);
      brush.set("rotring", INK, 0.62);
      brush.line(hx - 14 * sc, hy + 4 * sc, hx - 14 * sc, WATER_TOP + 2);
      brush.line(hx + 14 * sc, hy + 4 * sc, hx + 14 * sc, WATER_TOP + 2);
      resetBrush();
      brush.wash(GOLD, 255);
      brush.circle(hx + random(-5, 5), hy - 5 * sc, 3.2 * sc, 0.1);
      brush.wash(GOLD, 115);
      brush.rect(hx - 2, WATER_TOP + 4, 4, 22);
      brush.noWash();
    }
    brush.set("rotring", INK, 1.15);
    brush.line(36, WATER_TOP, 1164, WATER_TOP);
    brush.noStroke();
  }

  function drawWaveFieldSarawakRiver() {
    washPoly([[36, WATER_TOP], [1164, WATER_TOP], [1164, 960], [36, 960]], EARTH, 44);
    washPoly([[36, WATER_TOP], [1164, WATER_TOP], [1164, 595], [36, 595]], AMBER, 32);

    // Feathered organic shimmering sunset reflection path (zero hard trapezoid walls!)
    resetBrush();
    brush.fill(GOLD, 82);
    brush.fillBleed(0.45, "out");
    brush.fillTexture(0.4, 0.06);
    brush.beginShape(0.35);
    brush.vertex(500, WATER_TOP + 2);
    brush.vertex(680, WATER_TOP + 2);
    brush.vertex(775, 760);
    brush.vertex(415, 760);
    brush.endShape(CLOSE);
    brush.fill("#FAF5E4", 118);
    brush.fillBleed(0.42, "out");
    brush.beginShape(0.35);
    brush.vertex(548, WATER_TOP + 4);
    brush.vertex(632, WATER_TOP + 4);
    brush.vertex(698, 745);
    brush.vertex(488, 745);
    brush.endShape(CLOSE);
    brush.noFill();

    // Signature ref 040.js wave-field engraved Sarawak river swells
    resetBrush();
    brush.field("waves");
    for (let y = WATER_TOP + 7; y < 940; y += random(6.2, 11.0)) {
      const t = constrain((y - WATER_TOP) / (940 - WATER_TOP), 0, 1);
      const col = lerpColor(color("#4A3E33"), color("#120E0A"), t);
      brush.set("pen", col, lerp(0.45, 1.05, t));

      const sunHalfW = lerp(34, 108, t);
      brush.flowLine(38, y, max(80, 588 - sunHalfW - 40), 0);
      brush.flowLine(592 + sunHalfW, y, max(80, 1160 - (592 + sunHalfW)), 0);

      if (random() < 0.68) {
        brush.set("pen", "#5C4330", lerp(0.32, 0.62, t));
        brush.flowLine(590 - sunHalfW * 0.72 + random(-18, 28), y, random(30, 88), 0);
      }
    }
    brush.noField();

    // Scraped-back ivory highlight streaks dancing across the sunset reflection
    brush.set("pen", PAPER, 0.75);
    for (let i = 0; i < 48; i++) {
      const y = random(WATER_TOP + 10, 745);
      const spread = map(y, WATER_TOP, 745, 52, 200);
      const x = 590 + random(-spread, spread);
      brush.line(x, y, x + random(18, 64), y + random(-1.2, 1.2));
    }

    // Foamy white ferry wake fanning out on both flanks
    brush.set("pen", "#FAF6E8", 1.2);
    for (let k = 0; k < 5; k++) {
      brush.spline([[245 - k * 34, 770 + k * 28], [160 - k * 24, 738 + k * 20], [52, 712 + k * 14]], 0.5);
      brush.spline([[995 + k * 26, 795 + k * 24], [1075 + k * 18, 764 + k * 18], [1160, 742 + k * 12]], 0.5);
    }
    brush.noStroke();
  }

  function drawSarawakFerryDeckAndVehicles() {
    // 1. Weathered steel-and-timber vehicular deck
    const deckPoly = [[36, 972], [256, 752], [935, 760], [1164, 960], [1164, 1164], [36, 1164]];
    washPoly(deckPoly, "#E4D8C1", 252);
    washPoly(deckPoly, EARTH, 40);

    brush.set("pen", INK_SOFT, 0.55);
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      brush.line(lerp(258, 932, t), 756, lerp(-40, 1240, t), 1164);
    }
    hatchPoly([[36, 1025], [1164, 1025], [1164, 1164], [36, 1164]], "pen", INK, 0.44, 7.2, 12, { rand: 0.12 });

    // 2. Lowered-ready steel bow loading ramp, twin iron bollards & heavy safety chain!
    const bowRamp = [[254, 754], [892, 762], [872, 734], [274, 728]];
    washPoly(bowRamp, "#9C8F7C", 235);
    hatchPoly(bowRamp, "pen", INK, 0.52, 6, 82, { rand: 0.08 });
    strokePoly(bowRamp, INK, 1.35);

    for (const [bx, by] of [[274, 752], [862, 760]]) {
      washPoly([[bx - 12, by - 48], [bx + 12, by - 48], [bx + 15, by + 6], [bx - 15, by + 6]], "#3B352E", 248);
      strokePoly([[bx - 12, by - 48], [bx + 12, by - 48], [bx + 15, by + 6], [bx - 15, by + 6]], INK, 1.15);
    }
    resetBrush();
    brush.set("rotring", INK, 1.65);
    brush.spline([[282, 718], [440, 750], [585, 762], [728, 752], [854, 726]], 0.5);
    for (let k = 1; k < 22; k++) {
      const t = k / 22;
      const cx = lerp(282, 854, t);
      const cy = lerp(718, 726, t) + 39 * sin(t * 180);
      brush.set("pen", INK, 0.75);
      brush.circle(cx, cy, 3.8, 0.15);
    }

    // 3. Port side steel rail & natural, expressive engraved leaning passengers!
    const portWall = [[36, 976], [262, 754], [262, 712], [36, 902]];
    washPoly(portWall, "#A69882", 245);
    hatchPoly(portWall, "pen", INK, 0.55, 5.5, 45, { rand: 0.1 });
    strokePoly(portWall, INK, 1.35);
    brush.set("rotring", INK, 1.5);
    brush.line(36, 836, 262, 680);
    for (let i = 0; i <= 5; i++) {
      const t = i / 5;
      const sx = lerp(52, 256, t);
      brush.line(sx, lerp(956, 756, t), sx, lerp(826, 682, t));
    }

    // Natural leaning passengers (uncle in shirt leaning elbows on rail + mother in tudung + kid!)
    drawEngravedPassenger(132, 878, 1.06, "uncle");
    drawEngravedPassenger(186, 824, 0.96, "mother");
    drawEngravedPassenger(224, 804, 0.62, "child");

    // 4. Engraved 1990s Sarawak Pickup Truck (packed with kampung luggage & rattan baskets!) + 3 Kapcai Motorbikes!
    drawEngravedPickup(398, 842);
    drawEngravedKapcai(636, 892, 1.08);
    drawEngravedKapcai(716, 878, 0.98);
    drawEngravedKapcai(788, 864, 0.88);

    // 5. Timber-and-iron Sarawak Ferry Wheelhouse Cabin on right edge
    const cabWall = [[922, 616], [1164, 654], [1164, 962], [922, 896]];
    washPoly(cabWall, "#C8B89A", 252);
    hatchPoly(cabWall, "pen", INK_SOFT, 0.48, 6.5, 85, { rand: 0.1 });
    hatchPoly([[922, 770], [1164, 825], [1164, 962], [922, 896]], "pen", INK, 0.62, 4.8, -35, { rand: 0.1 });
    strokePoly(cabWall, INK, 1.45);

    const cabRoof = [[882, 612], [1164, 646], [1164, 608], [912, 580]];
    washPoly(cabRoof, "#59483B", 248);
    hatchPoly(cabRoof, "pen", INK, 0.62, 4.8, 18, { rand: 0.08 });
    strokePoly(cabRoof, INK, 1.5);

    // Warm glowing amber wheelhouse window & helmsman silhouette
    const winPoly = [[952, 648], [1072, 666], [1072, 742], [952, 722]];
    washPoly(winPoly, GOLD, 240);
    washPoly([[962, 656], [1062, 672], [1062, 734], [962, 716]], "#FFF3CA", 185);
    washPoly([[995, 692], [1028, 696], [1034, 732], [988, 726]], "#4A3422", 215);
    resetBrush();
    brush.wash("#3A281A", 225);
    brush.circle(1012, 682, 11, 0.1);
    brush.noWash();
    strokePoly(winPoly, INK, 1.35);
    brush.set("rotring", INK, 0.9);
    brush.line(1012, 656, 1012, 732);

    // Hanging lifebuoy
    washPoly(Array.from({ length: 24 }, (_, i) => [1116 + 24 * cos(i * 15), 768 + 26 * sin(i * 15)]), AMBER, 215);
    washPoly(Array.from({ length: 20 }, (_, i) => [1116 + 11 * cos(i * 18), 768 + 12 * sin(i * 18)]), "#B8A88C", 245);
    resetBrush();
    brush.set("rotring", INK, 0.95);
    brush.circle(1116, 768, 25, 0.08);
    brush.circle(1116, 768, 12, 0.08);

    // Exhaust funnel pipe & curling engraved diesel smoke
    washPoly([[1066, 514], [1084, 514], [1086, 616], [1064, 614]], "#3A3530", 248);
    strokePoly([[1066, 514], [1084, 514], [1086, 616], [1064, 614]], INK, 1.1);
    brush.set("pen", "#6E675C", 0.55);
    brush.spline([[1075, 508], [1052, 476], [1018, 456], [965, 444]], 0.65);
    brush.spline([[1078, 504], [1066, 464], [1038, 438], [992, 422]], 0.65);
    brush.noStroke();
  }

  function drawEngravedPickup(cx, cy) {
    // Ground contact shadow
    hatchPoly([[cx - 122, cy + 88], [cx + 128, cy + 92], [cx + 144, cy + 128], [cx - 134, cy + 120]], "pen", INK, 0.55, 5, 10, { rand: 0.1 });

    // Pickup cab roof + side wing mirrors + glowing golden sunset rear window
    const cab = [[cx - 90, cy - 82], [cx + 90, cy - 80], [cx + 108, cy - 6], [cx - 106, cy - 8]];
    washPoly(cab, "#E0D7C2", 252);
    hatchPoly(cab, "pen", INK_SOFT, 0.42, 7.2, 35, { rand: 0.08 });
    strokePoly(cab, INK, 1.35);
    // Side wing mirrors
    washPoly([[cx - 114, cy - 42], [cx - 96, cy - 42], [cx - 96, cy - 26], [cx - 114, cy - 26]], "#4A433B", 245);
    washPoly([[cx + 96, cy - 42], [cx + 114, cy - 42], [cx + 114, cy - 26], [cx + 96, cy - 26]], "#4A433B", 245);

    const rw = [[cx - 74, cy - 70], [cx + 74, cy - 68], [cx + 84, cy - 18], [cx - 82, cy - 20]];
    washPoly(rw, GOLD, 175);
    hatchPoly(rw, "pen", INK_SOFT, 0.32, 7.5, 60, { rand: 0.1 });
    strokePoly(rw, INK, 0.95);

    // Woven Sarawak rattan baskets & tarpaulin-strapped kampung cargo peeking above tailgate!
    washPoly([[cx - 86, cy - 28], [cx - 28, cy - 32], [cx - 22, cy - 4], [cx - 92, cy - 4]], "#9C6E3E", 245, 0.2);
    hatchPoly([[cx - 86, cy - 28], [cx - 28, cy - 32], [cx - 22, cy - 4], [cx - 92, cy - 4]], "pen", INK, 0.48, 5, 45);
    strokePoly([[cx - 86, cy - 28], [cx - 28, cy - 32], [cx - 22, cy - 4], [cx - 92, cy - 4]], INK, 0.95);
    washPoly([[cx - 18, cy - 22], [cx + 68, cy - 26], [cx + 76, cy - 4], [cx - 22, cy - 4]], "#6B7862", 242, 0.25);
    hatchPoly([[cx - 18, cy - 22], [cx + 68, cy - 26], [cx + 76, cy - 4], [cx - 22, cy - 4]], "pen", INK, 0.45, 5.5, -35);
    strokePoly([[cx - 18, cy - 22], [cx + 68, cy - 26], [cx + 76, cy - 4], [cx - 22, cy - 4]], INK, 0.95);

    // Tailgate with recessed handle, Sarawak plate & glowing amber/crimson lamps
    const bed = [[cx - 110, cy - 6], [cx + 112, cy - 4], [cx + 116, cy + 94], [cx - 114, cy + 90]];
    washPoly(bed, "#C9BFA8", 252);
    hatchPoly(bed, "pen", INK_SOFT, 0.5, 5.8, 45, { rand: 0.1 });
    hatchPoly([[cx - 112, cy + 44], [cx + 114, cy + 46], [cx + 116, cy + 94], [cx - 114, cy + 90]], "pen", INK, 0.55, 4.8, -45, { rand: 0.1 });
    strokePoly(bed, INK, 1.4);

    // Sarawak license plate ("QAA ...") in vector ticks + tailgate clasp
    washPoly([[cx - 28, cy + 52], [cx + 28, cy + 52], [cx + 28, cy + 68], [cx - 28, cy + 68]], "#211D19", 250);
    brush.set("pen", PAPER, 0.65);
    brush.line(cx - 20, cy + 60, cx + 20, cy + 60);
    brush.noStroke();

    washPoly([[cx - 104, cy + 6], [cx - 88, cy + 6], [cx - 88, cy + 50], [cx - 104, cy + 50]], AMBER, 225);
    washPoly([[cx + 90, cy + 8], [cx + 106, cy + 8], [cx + 106, cy + 52], [cx + 90, cy + 52]], AMBER, 225);
    strokePoly([[cx - 104, cy + 6], [cx - 88, cy + 6], [cx - 88, cy + 50], [cx - 104, cy + 50]], INK, 0.85);
    strokePoly([[cx + 90, cy + 8], [cx + 106, cy + 8], [cx + 106, cy + 52], [cx + 90, cy + 52]], INK, 0.85);

    for (const tx of [cx - 84, cx + 86]) {
      const tire = [[tx - 24, cy + 84], [tx + 24, cy + 84], [tx + 22, cy + 128], [tx - 22, cy + 128]];
      washPoly(tire, "#26221E", 252);
      hatchPoly(tire, "pen", INK, 0.65, 4.5, 85);
      strokePoly(tire, INK, 1.1);
    }
    washPoly([[cx - 118, cy + 72], [cx + 120, cy + 74], [cx + 120, cy + 92], [cx - 118, cy + 90]], "#5E584E", 248);
    strokePoly([[cx - 118, cy + 72], [cx + 120, cy + 74], [cx + 120, cy + 92], [cx - 118, cy + 90]], INK, 1.1);
  }

  function drawEngravedKapcai(x, y, sc) {
    // Rich three-quarter engraved Malaysian kapcai (Honda EX5 / Wave) with leg shield, saddle, basket & helmet!
    hatchPoly([[x - 28 * sc, y + 64 * sc], [x + 34 * sc, y + 64 * sc], [x + 42 * sc, y + 84 * sc], [x - 32 * sc, y + 84 * sc]], "pen", INK, 0.45, 5, 10);

    // Classic curved white kapcai leg-shield flaring outward behind handlebars!
    const shield = [
      [x - 28 * sc, y - 24 * sc], [x + 28 * sc, y - 24 * sc],
      [x + 24 * sc, y + 26 * sc], [x - 24 * sc, y + 26 * sc],
    ];
    washPoly(shield, "#EBE4D1", 250, 0.25);
    hatchPoly(shield, "pen", INK_SOFT, 0.35, 7, 50);
    strokePoly(shield, INK, 0.95, "rotring", true, 0.25);

    // Rear wheel & twin chrome exhaust / shock struts
    washPoly([[x - 10 * sc, y + 26 * sc], [x + 10 * sc, y + 26 * sc], [x + 8.5 * sc, y + 78 * sc], [x - 8.5 * sc, y + 78 * sc]], "#201C18", 252);
    brush.set("rotring", INK, 0.9 * sc);
    brush.line(x - 16 * sc, y + 22 * sc, x - 12 * sc, y + 58 * sc);
    brush.line(x + 16 * sc, y + 22 * sc, x + 12 * sc, y + 58 * sc);

    // Molded rear fender & cushioned saddle
    const body = [[x - 18 * sc, y - 16 * sc], [x + 18 * sc, y - 16 * sc], [x + 22 * sc, y + 36 * sc], [x - 22 * sc, y + 36 * sc]];
    washPoly(body, "#5C5145", 250, 0.2);
    hatchPoly(body, "pen", INK, 0.52, 5, -45);
    strokePoly(body, INK, 1.05, "rotring", true, 0.2);

    // Black leather seat + open-face helmet resting on handlebar mirror!
    washPoly([[x - 16 * sc, y - 26 * sc], [x + 16 * sc, y - 26 * sc], [x + 18 * sc, y + 4 * sc], [x - 18 * sc, y + 4 * sc]], "#282420", 252, 0.3);
    strokePoly([[x - 16 * sc, y - 26 * sc], [x + 16 * sc, y - 26 * sc], [x + 18 * sc, y + 4 * sc], [x - 18 * sc, y + 4 * sc]], INK, 0.95, "rotring", true, 0.3);

    // Handlebars, headlamp cowl & wing mirrors
    washPoly([[x - 14 * sc, y - 48 * sc], [x + 14 * sc, y - 48 * sc], [x + 16 * sc, y - 30 * sc], [x - 16 * sc, y - 30 * sc]], "#453F38", 250, 0.2);
    resetBrush();
    brush.set("rotring", INK, 1.3 * sc);
    brush.line(x - 34 * sc, y - 38 * sc, x + 34 * sc, y - 38 * sc);
    brush.line(x - 20 * sc, y - 38 * sc, x - 27 * sc, y - 55 * sc);
    brush.line(x + 20 * sc, y - 38 * sc, x + 27 * sc, y - 55 * sc);
    brush.circle(x - 28 * sc, y - 58 * sc, 5.5 * sc, 0.12);
    brush.circle(x + 28 * sc, y - 58 * sc, 5.5 * sc, 0.12);

    // Rear red tail-lamp & twin amber blinkers
    washPoly([[x - 9 * sc, y + 10 * sc], [x + 9 * sc, y + 10 * sc], [x + 9 * sc, y + 22 * sc], [x - 9 * sc, y + 22 * sc]], AMBER, 245);
    strokePoly([[x - 9 * sc, y + 10 * sc], [x + 9 * sc, y + 10 * sc], [x + 9 * sc, y + 22 * sc], [x - 9 * sc, y + 22 * sc]], INK, 0.72);
    brush.noStroke();
  }

  function drawEngravedPassenger(x, y, sc, kind) {
    // Graceful hand-engraved copperplate human figures leaning comfortably along the port steel rail!
    if (kind === "uncle") {
      // Relaxed Sarawak uncle leaning sideways with elbow on rail
      const torso = [
        [x - 22 * sc, y - 94 * sc], [x + 16 * sc, y - 92 * sc],
        [x + 22 * sc, y - 22 * sc], [x - 16 * sc, y - 18 * sc],
      ];
      washPoly(torso, "#544A3F", 242, 0.22);
      hatchPoly(torso, "pen", INK, 0.52, 5, 52);
      strokePoly(torso, INK, 1.05, "rotring", true, 0.22);
      // Bent arm resting casually on steel handrail
      washPoly([[x - 22 * sc, y - 86 * sc], [x - 42 * sc, y - 62 * sc], [x - 32 * sc, y - 50 * sc], [x - 14 * sc, y - 68 * sc]], "#453D34", 245);
      // Trousers with natural stride
      washPoly([[x - 14 * sc, y - 20 * sc], [x + 2 * sc, y - 20 * sc], [x - 4 * sc, y + 64 * sc], [x - 18 * sc, y + 64 * sc]], "#25201C", 248);
      washPoly([[x + 2 * sc, y - 20 * sc], [x + 18 * sc, y - 20 * sc], [x + 24 * sc, y + 64 * sc], [x + 8 * sc, y + 64 * sc]], "#1D1916", 248);
      resetBrush();
      brush.wash("#2A231D", 252);
      brush.circle(x - 6 * sc, y - 110 * sc, 13.5 * sc, 0.1);
      brush.noWash();
      brush.set("rotring", INK, 0.9);
      brush.circle(x - 6 * sc, y - 110 * sc, 13.5 * sc, 0.1);
    } else if (kind === "mother") {
      // Flowing baju kurung skirt + headscarf (tudung) silhouette
      const dress = [
        [x - 16 * sc, y - 90 * sc], [x + 16 * sc, y - 88 * sc],
        [x + 24 * sc, y + 54 * sc], [x - 22 * sc, y + 54 * sc],
      ];
      washPoly(dress, "#3B3430", 245, 0.18);
      hatchPoly(dress, "pen", INK, 0.54, 4.8, 65);
      strokePoly(dress, INK, 1.0, "rotring", true, 0.18);
      // Flowing tudung shawl draped softly over shoulders
      const shawl = [
        [x - 15 * sc, y - 114 * sc], [x + 12 * sc, y - 114 * sc],
        [x + 22 * sc, y - 68 * sc], [x - 18 * sc, y - 64 * sc],
      ];
      washPoly(shawl, "#7A5236", 235, 0.25);
      hatchPoly(shawl, "pen", INK, 0.45, 5.5, -45);
      strokePoly(shawl, INK, 0.9, "rotring", true, 0.25);
    } else {
      // Small child peering excitedly over the port rail
      const body = [[x - 14 * sc, y - 78 * sc], [x + 14 * sc, y - 78 * sc], [x + 16 * sc, y + 28 * sc], [x - 16 * sc, y + 28 * sc]];
      washPoly(body, "#4A433A", 245, 0.2);
      hatchPoly(body, "pen", INK, 0.5, 5, 50);
      strokePoly(body, INK, 0.95, "rotring", true, 0.2);
      resetBrush();
      brush.wash("#26201A", 252);
      brush.circle(x - 2 * sc, y - 92 * sc, 13 * sc, 0.1);
      brush.noWash();
    }
    brush.noStroke();
  }

  function drawIntaglioPlateMargin() {
    washPoly([[0, 0], [1200, 0], [1200, 36], [0, 36]], PAPER, 255);
    washPoly([[0, 1164], [1200, 1164], [1200, 1200], [0, 1200]], PAPER, 255);
    washPoly([[0, 36], [36, 36], [36, 1164], [0, 1164]], PAPER, 255);
    washPoly([[1164, 36], [1200, 36], [1200, 1164], [1164, 1164]], PAPER, 255);

    resetBrush();
    brush.set("rotring", INK, 1.4);
    brush.rect(36, 36, 1128, 1128);
    brush.set("pen", "#9E9584", 0.55);
    brush.rect(22, 22, 1156, 1156);
    brush.noStroke();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(7740);
    noiseSeed(7740);
    background(PAPER);
    resetBrush();

    drawPlateToneAndSky();
    drawFarShoreNipahAndKampung();
    drawWaveFieldSarawakRiver();
    drawSarawakFerryDeckAndVehicles();
    drawIntaglioPlateMargin();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
