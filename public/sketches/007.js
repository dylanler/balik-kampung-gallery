(function () {
  // Scene 007: Crisp Thosai & Brass Filter Coffee (Thosai Daun Pisang & Kopi Bru)
  // Style: Sepia Copperplate Burin Still-Life (Ref 074) — High-Chiaroscuro Engraving Edition

  const PL = 62, PT = 62, PR = 1138, PB = 1138;
  const TABLE_Y = 534;

  const PAPER_BG = "#EAE2D4";
  const INK_DEEP = "#150F13";
  const INK_MAIN = "#22191C";
  const INK_MID = "#392D32";
  const INK_SOFT = "#5B4D54";
  const INK_GHOST = "#807177";
  const BEVEL_DARK = "#8B7D78";
  const BEVEL_LIGHT = "#F8F3EA";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    brush.add("burinHair", {
      type: "default", weight: 1.05, scatter: 0.03, sharpness: 0.96, grain: 1.0,
      opacity: 205, spacing: 0.55, pressure: [0.22, 0.95, 0.22], noise: 0.03,
    });
    brush.add("burinFine", {
      type: "default", weight: 1.55, scatter: 0.04, sharpness: 0.94, grain: 1.0,
      opacity: 222, spacing: 0.52, pressure: [0.18, 1.0, 0.18], noise: 0.04,
    });
    brush.add("burinHatch", {
      type: "default", weight: 2.0, scatter: 0.04, sharpness: 0.92, grain: 1.0,
      opacity: 235, spacing: 0.55, pressure: [0.28, 1.08, 0.28], noise: 0.04,
    });
    brush.add("burinSwell", {
      type: "default", weight: 2.85, scatter: 0.05, sharpness: 0.92, grain: 1.0,
      opacity: 245, spacing: 0.48, pressure: [0.12, 1.22, 0.12], noise: 0.04,
    });
    brush.add("burinBold", {
      type: "default", weight: 3.7, scatter: 0.06, sharpness: 0.9, grain: 1.0,
      opacity: 252, spacing: 0.48, pressure: [0.15, 1.18, 0.15], noise: 0.04,
    });
    brush.add("burinFlick", {
      type: "default", weight: 2.1, scatter: 0.03, sharpness: 0.95, grain: 1.0,
      opacity: 235, spacing: 0.44, pressure: [0.1, 1.15, 0.06], noise: 0.02,
    });
    brush.add("plateBevel", {
      type: "default", weight: 3.2, scatter: 0.14, sharpness: 0.65, grain: 1.2,
      opacity: 150, spacing: 0.55, pressure: [0.85, 1.0, 0.85], noise: 0.1,
    });
  }

  function resetBrush() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noField();
  }

  function poly(pts, curv = 0, closed = true) {
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(closed ? CLOSE : false);
  }

  function paperMask(pts, curv = 0.2, col = PAPER_BG) {
    resetBrush();
    brush.wash(col, 255);
    poly(pts, curv, true);
    brush.noWash();
  }

  function hatchPoly(pts, br, col, dist, ang, w = 1, curv = 0.15) {
    resetBrush();
    brush.hatchStyle(br, col, w);
    brush.hatch(dist, ang, { rand: 0.04, continuous: false, gradient: 0.08 });
    poly(pts, curv, true);
    brush.noHatch();
  }

  function strokePoly(pts, br, col, w = 1, curv = 0.15, closed = true) {
    resetBrush();
    brush.set(br, col, w);
    poly(pts, curv, closed);
  }

  function ellipsePts(cx, cy, rx, ry, rot = 0, n = 36) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (360 / n) * i;
      const u = rx * cos(a), v = ry * sin(a);
      pts.push([cx + u * cos(rot) - v * sin(rot), cy + u * sin(rot) + v * cos(rot)]);
    }
    return pts;
  }

  function drawEngravedRoomAndTable() {
    background(PAPER_BG);

    resetBrush();
    brush.wash("#E3D8C6", 230);
    brush.rect(PL, PT, PR - PL, PB - PT);
    brush.noWash();

    // Rich Rembrandt-like copperplate engraved wall shading behind the gleaming brass tumbler!
    resetBrush();
    brush.set("burinFine", INK_MID, 0.95);
    for (let y = PT + 8; y < TABLE_Y; y += 6.5) {
      brush.line(PL + 6, y, PR - 6, y);
    }
    // Deep dramatic cross-hatched sepia wall shadow on center-right so the brass filter coffee BLAZES!
    const deepWall = [[440, PT + 4], [PR - 4, PT + 4], [PR - 4, TABLE_Y], [540, TABLE_Y]];
    hatchPoly(deepWall, "burinHatch", INK_MAIN, 8.5, 46, 0.95, 0);
    const deepestWall = [[695, PT + 4], [PR - 4, PT + 4], [PR - 4, TABLE_Y], [755, TABLE_Y]];
    hatchPoly(deepestWall, "burinHatch", INK_DEEP, 8.0, -44, 1.0, 0);
    hatchPoly([[820, PT + 4], [PR - 4, PT + 4], [PR - 4, TABLE_Y], [860, TABLE_Y]], "burinFine", INK_DEEP, 7.5, 88, 0.95, 0);

    // Sunlit Brickfields shophouse arched doorway streaming morning light from left!
    const arch = [];
    for (let a = 180; a <= 360; a += 12) {
      arch.push([248 + cos(a) * 124, 236 + sin(a) * 116]);
    }
    arch.push([372, TABLE_Y], [124, TABLE_Y]);
    paperMask(arch, 0.05, BEVEL_LIGHT);
    resetBrush();
    brush.set("burinHair", INK_GHOST, 0.78);
    for (let y = 166; y < TABLE_Y - 10; y += 16) {
      brush.line(136, y, 360, y);
    }
    // Inner architectural recess shadow on left arch jamb
    hatchPoly([[124, 225], [148, 225], [148, TABLE_Y], [124, TABLE_Y]], "burinFine", INK_MID, 6, 45, 0.85, 0);
    strokePoly(arch, "burinSwell", INK_DEEP, 1.0, 0.05);

    // Traditional brass oil lamp (kuthuvilakku) on wooden wall shelf glowing warmly against dark wall!
    const shelf = [[466, 310], [612, 310], [606, 326], [472, 326]];
    paperMask(shelf, 0, PAPER_BG);
    hatchPoly(shelf, "burinFine", INK_DEEP, 5.5, 35, 0.95, 0);
    strokePoly(shelf, "burinSwell", INK_DEEP, 0.95, 0);
    // Luminous pure-paper oil lamp flame halo!
    paperMask(ellipsePts(539, 184, 34, 44), 0.3, BEVEL_LIGHT);
    const lamp = [
      [539, 198], [550, 220], [560, 240], [578, 244], [562, 254],
      [548, 256], [547, 290], [566, 308], [512, 308], [531, 290],
      [530, 256], [516, 254], [500, 244], [518, 240], [528, 220],
    ];
    paperMask(lamp, 0.1, BEVEL_LIGHT);
    hatchPoly([[539, 198], [562, 254], [566, 308], [539, 308]], "burinFine", INK_MAIN, 5.5, 45, 0.9, 0);
    strokePoly(lamp, "burinSwell", INK_DEEP, 0.95, 0.1);
    strokePoly(ellipsePts(539, 184, 7, 14), "burinHair", INK_MID, 0.8);

    // Stainless tabletop below TABLE_Y with dramatic diagonal morning glare & deep foreground shadow
    resetBrush();
    brush.set("burinBold", INK_DEEP, 1.05);
    brush.line(PL + 4, TABLE_Y, PR - 4, TABLE_Y);
    brush.set("burinFine", INK_SOFT, 0.85);
    for (let y = TABLE_Y + 7; y < PB - 8; y += 8.5) {
      brush.line(PL + 8, y, PR - 8, y);
    }
    // Deep foreground table rim chiaroscuro anchoring the composition
    hatchPoly([[PL + 4, 960], [PR - 4, 960], [PR - 4, PB - 4], [PL + 4, PB - 4]], "burinHatch", INK_MAIN, 8.5, 16, 0.95, 0);
    hatchPoly([[PL + 4, 1020], [PR - 4, 1020], [PR - 4, PB - 4], [PL + 4, PB - 4]], "burinHatch", INK_DEEP, 9, -22, 0.95, 0);
  }

  function drawThreeKatoriChutneyBowls() {
    // Three gleaming stainless steel katori bowls (NO stray horizontal closing line across top!)
    const bowls = [
      { cx: 306, cy: 594, type: "sambar" },
      { cx: 468, cy: 556, type: "coconut" },
      { cx: 634, cy: 582, type: "tomato" },
    ];
    for (const b of bowls) {
      const rx = 68, ry = 30;
      const bodyCurve = [
        [b.cx - rx, b.cy], [b.cx - rx * 0.92, b.cy + 28], [b.cx - rx * 0.72, b.cy + 48],
        [b.cx - rx * 0.36, b.cy + 58], [b.cx + rx * 0.36, b.cy + 58],
        [b.cx + rx * 0.72, b.cy + 48], [b.cx + rx * 0.92, b.cy + 28], [b.cx + rx, b.cy],
      ];
      const rim = ellipsePts(b.cx, b.cy, rx, ry, 0, 32);
      const inner = ellipsePts(b.cx, b.cy + 3, rx - 8, ry - 6, 0, 28);

      hatchPoly(ellipsePts(b.cx + 12, b.cy + 52, rx * 0.92, 22), "burinHatch", INK_DEEP, 5.5, 15, 1.0);
      paperMask(bodyCurve, 0.2, BEVEL_LIGHT);
      hatchPoly(
        [[b.cx + 8, b.cy + 14], [b.cx + rx, b.cy], [b.cx + rx * 0.72, b.cy + 48], [b.cx + 8, b.cy + 58]],
        "burinHatch", INK_DEEP, 5.8, 84, 1.0, 0.1
      );
      hatchPoly(
        [[b.cx - rx, b.cy], [b.cx - rx * 0.65, b.cy + 12], [b.cx - rx * 0.52, b.cy + 54], [b.cx - rx * 0.78, b.cy + 46]],
        "burinFine", INK_MAIN, 5.8, 88, 0.9, 0.1
      );
      // Open U-curve outline for lower steel bowl (never crosses top!)
      strokePoly(bodyCurve, "burinSwell", INK_DEEP, 0.95, 0.2, false);

      paperMask(rim, 0.1, BEVEL_LIGHT);
      if (b.type === "sambar") {
        hatchPoly(inner, "burinHatch", INK_DEEP, 5.2, 4, 0.95, 0.1);
        hatchPoly(ellipsePts(b.cx + 12, b.cy + 4, 26, 10), "burinFine", INK_DEEP, 4.5, 45, 0.9);
      } else if (b.type === "coconut") {
        paperMask(inner, 0.1, BEVEL_LIGHT);
        resetBrush();
        brush.set("burinFlick", INK_DEEP, 1.05);
        for (const [mx, my] of [[-24, 2], [-6, -5], [14, 4], [28, -2], [2, 10], [-14, 9], [20, 9]]) {
          brush.circle(b.cx + mx, b.cy + my, 2.3);
        }
        brush.set("burinFine", INK_MAIN, 0.85);
        brush.spline([[b.cx - 18, b.cy + 1], [b.cx + 4, b.cy - 3], [b.cx + 22, b.cy + 3]], 0.5);
      } else {
        hatchPoly(inner, "burinFine", INK_MAIN, 5.5, -26, 0.95, 0.1);
        hatchPoly(inner, "burinHair", INK_MID, 6.8, 32, 0.85, 0.1);
      }
      strokePoly(rim, "burinSwell", INK_DEEP, 0.98, 0.1, true);
      strokePoly(inner, "burinFine", INK_MID, 0.8, 0.1, true);
    }
  }

  function drawCurvedBananaLeafAndCrispThosai() {
    // Smooth 44-point organic curved tropical banana leaf with natural edge undulation!
    const leaf = [];
    for (let i = 0; i < 44; i++) {
      const a = (360 / 44) * i;
      const wave = 1 + 0.032 * sin(a * 4 + 25) + 0.018 * cos(a * 7);
      const u = 342 * cos(a) * wave;
      const v = 228 * sin(a) * wave;
      const rot = -7;
      leaf.push([
        444 + u * cos(rot) - v * sin(rot),
        840 + u * sin(rot) + v * cos(rot),
      ]);
    }

    // Rich dark cast shadow anchoring banana leaf on steel table
    hatchPoly(leaf.map(([x, y]) => [x + 14, y + 18]), "burinHatch", INK_DEEP, 5.8, 22, 1.05, 0.25);

    paperMask(leaf, 0.25, "#E4D9C6");
    // Engraved parallel banana-leaf veins (upper half lighter, lower half richer dark chiaroscuro!)
    hatchPoly(leaf, "burinFine", INK_MID, 8.2, -26, 0.92, 0.25);
    const leafLower = leaf.filter((p) => p[1] >= 810);
    leafLower.unshift([104, 882]);
    leafLower.push([784, 798]);
    hatchPoly(leafLower, "burinHatch", INK_MAIN, 8.8, 30, 0.95, 0.2);

    // Sculpted central banana-leaf midrib with white paper catchlight
    resetBrush();
    brush.set("burinBold", INK_DEEP, 1.05);
    brush.spline([[106, 882], [320, 848], [555, 822], [780, 798]], 0.35);
    brush.set("burinSwell", BEVEL_LIGHT, 1.15);
    brush.spline([[112, 875], [320, 841], [555, 815], [774, 791]], 0.35);
    strokePoly(leaf, "burinBold", INK_DEEP, 1.05, 0.25, true);

    // ===== HERO: CONICAL LACY CRISP PAPER THOSAI WITH DRAMATIC CHIAROSCURO =====
    const thosaiShadow = [
      [152, 812], [588, 706], [724, 838], [648, 982], [234, 922],
    ];
    hatchPoly(thosaiShadow, "burinHatch", INK_DEEP, 5.2, 38, 1.05, 0.3);

    // Smooth curved conical thosai profile
    const thosai = [
      [134, 782], [218, 738], [325, 702], [448, 678], [568, 674], [642, 694],
      [696, 756], [704, 848], [656, 938], [575, 960], [456, 944], [324, 898], [202, 836],
    ];
    paperMask(thosai, 0.28, BEVEL_LIGHT);

    // Dramatic conical form shading wrapping cleanly around the crisp curved crust!
    const midShade = [
      [148, 790], [348, 772], [568, 784], [698, 846],
      [656, 938], [575, 960], [456, 944], [324, 898], [202, 836],
    ];
    hatchPoly(midShade, "burinFine", INK_MID, 8.2, 16, 0.92, 0.25);
    const coreShade = [
      [208, 832], [440, 858], [678, 886], [656, 938], [575, 960], [456, 944], [324, 898],
    ];
    hatchPoly(coreShade, "burinHatch", INK_DEEP, 7.2, -34, 1.0, 0.25);

    // Deep pitch-dark velvety interior hollow of the rolled crispy thosai cone!
    const coneMouth = ellipsePts(636, 818, 62, 126, 12, 36);
    paperMask(coneMouth, 0.2, "#D2C3AE");
    hatchPoly(coneMouth, "burinHatch", INK_DEEP, 5.2, 58, 1.08, 0.2);
    hatchPoly(ellipsePts(646, 822, 46, 98, 12, 28), "burinHatch", INK_DEEP, 5.2, -32, 1.05, 0.2);
    // Spiraling thin crispy inner fold catching bright morning sun!
    const spiralLip = [
      [614, 704], [654, 744], [664, 814], [634, 878], [588, 870], [622, 804], [612, 746],
    ];
    paperMask(spiralLip, 0.3, BEVEL_LIGHT);
    strokePoly(spiralLip, "burinSwell", INK_DEEP, 0.98, 0.3, true);

    // Concentric engraved swelling burin ridges & toasted caramel lace grain along the cone!
    resetBrush();
    for (let r = 0; r < 11; r++) {
      const t = (r + 1) / 12;
      const xTop = lerp(172, 582, t), yTop = lerp(758, 682, t);
      const xMid = lerp(188, 550, t), yMid = lerp(792, 802, t);
      const xBot = lerp(214, 560, t), yBot = lerp(838, 942, t);
      brush.set("burinFine", r % 2 ? INK_MAIN : INK_SOFT, 0.85);
      brush.spline([[xTop, yTop], [xMid, yMid], [xBot, yBot]], 0.55);
    }

    // Subtle delicate fermented thosai lace pores (tiny crisp stipple flicks, never clunky rings!)
    brush.set("burinFlick", INK_MID, 0.8);
    for (let i = 0; i < 95; i++) {
      const u = random(0.14, 0.82);
      const bx = lerp(155, 608, u);
      const spread = lerp(22, 102, u);
      const by = lerp(786, 812, u) + random(-spread * 0.72, spread * 0.72);
      const r = random(2.0, 4.8);
      brush.line(bx - r, by, bx + r, by + random(-1.5, 1.5));
    }

    strokePoly(thosai, "burinBold", INK_DEEP, 1.08, 0.28, true);
    strokePoly(coneMouth, "burinSwell", INK_DEEP, 1.0, 0.2, true);
  }

  function drawHammeredBrassDavaraAndCoffee() {
    // Gleaming hammered-brass South Indian davara & tumbler crowned with billowing froth!
    const dx = 928, dy = 832;

    // Dramatic dark shadow cast across steel tabletop
    hatchPoly(ellipsePts(dx + 24, dy + 62, 174, 48, 4), "burinHatch", INK_DEEP, 5.2, 12, 1.08);

    // Wide curved brass Davara saucer bowl (OPEN U-curve bottom, NO stray line across rim!)
    const davaraCurve = [
      [dx - 148, dy - 18], [dx - 140, dy + 22], [dx - 122, dy + 54], [dx - 88, dy + 72],
      [dx + 88, dy + 72], [dx + 122, dy + 54], [dx + 140, dy + 22], [dx + 148, dy - 18],
    ];
    const davaraRim = ellipsePts(dx, dy - 18, 148, 38, 0, 36);

    paperMask(davaraCurve, 0.2, BEVEL_LIGHT);
    hatchPoly(
      [[dx + 18, dy - 8], [dx + 146, dy - 18], [dx + 122, dy + 54], [dx + 88, dy + 72], [dx + 16, dy + 72]],
      "burinHatch", INK_DEEP, 5.8, 84, 1.02, 0.1
    );
    hatchPoly(
      [[dx + 58, dy - 12], [dx + 146, dy - 18], [dx + 122, dy + 54], [dx + 88, dy + 72], [dx + 55, dy + 72]],
      "burinHatch", INK_DEEP, 6.2, 15, 1.0, 0.1
    );
    hatchPoly(
      [[dx - 148, dy - 18], [dx - 102, dy - 4], [dx - 88, dy + 70], [dx - 126, dy + 50]],
      "burinFine", INK_MAIN, 5.8, 86, 0.92, 0.1
    );
    strokePoly(davaraCurve, "burinBold", INK_DEEP, 1.02, 0.2, false);

    paperMask(davaraRim, 0.1, BEVEL_LIGHT);
    hatchPoly(ellipsePts(dx, dy - 14, 134, 28), "burinFine", INK_DEEP, 5.8, 6, 0.95);
    strokePoly(davaraRim, "burinSwell", INK_DEEP, 0.98, 0.1, true);

    // Tall flared-rim brass filter-coffee Tumbler nestled inside the davara!
    const topY = 528, botY = 824;
    const tumblerCurve = [
      [dx - 108, topY], [dx - 94, topY + 26], [dx - 84, botY],
      [dx + 84, botY], [dx + 94, topY + 26], [dx + 108, topY],
    ];
    paperMask(tumblerCurve, 0.04, BEVEL_LIGHT);

    // High-contrast vertical metallic reflections (blazing pure white strip on left-center!)
    hatchPoly(
      [[dx - 96, topY + 18], [dx - 64, topY + 22], [dx - 58, botY], [dx - 84, botY]],
      "burinHatch", INK_DEEP, 5.6, 88, 1.0, 0
    );
    hatchPoly(
      [[dx - 10, topY + 20], [dx + 94, topY + 18], [dx + 84, botY], [dx - 8, botY]],
      "burinFine", INK_MAIN, 6.8, 88, 0.95, 0
    );
    hatchPoly(
      [[dx + 22, topY + 22], [dx + 84, topY + 22], [dx + 74, botY], [dx + 22, botY]],
      "burinHatch", INK_DEEP, 5.6, 22, 1.05, 0
    );

    // Subtle hammered-brass facets
    resetBrush();
    brush.set("burinFlick", INK_MID, 0.78);
    for (let row = 0; row < 10; row++) {
      const y = topY + 42 + row * 26;
      for (let col = -3; col <= 3; col++) {
        const hx = dx + col * 24 + (row % 2) * 11;
        if (Math.abs(hx - (dx - 38)) < 18) continue;
        brush.arc(hx, y, 7.2, 200, 340);
      }
    }

    // Rolled horizontal brass bands
    brush.set("burinSwell", INK_DEEP, 0.98);
    brush.spline([[dx - 94, topY + 28], [dx, topY + 42], [dx + 94, topY + 28]], 0.4);
    brush.spline([[dx - 88, topY + 56], [dx, topY + 68], [dx + 88, topY + 56]], 0.4);
    strokePoly(tumblerCurve, "burinBold", INK_DEEP, 1.05, 0.04, false);

    // Mouth & billowing pure-paper frothy South Indian filter coffee crown!
    const mouth = ellipsePts(dx, topY, 108, 28, 0, 36);
    paperMask(mouth, 0.1, BEVEL_LIGHT);
    strokePoly(mouth, "burinSwell", INK_DEEP, 1.0, 0.1, true);

    const foam = [
      [dx - 94, topY - 2], [dx - 70, topY - 36], [dx - 24, topY - 48],
      [dx + 28, topY - 46], [dx + 76, topY - 32], [dx + 94, topY - 2],
      [dx + 58, topY + 14], [dx, topY + 19], [dx - 58, topY + 14],
    ];
    paperMask(foam, 0.35, BEVEL_LIGHT);
    hatchPoly(
      [[dx + 22, topY - 42], [dx + 76, topY - 28], [dx + 92, topY - 2], [dx + 52, topY + 14], [dx + 20, topY + 10]],
      "burinHair", INK_MID, 6.2, 42, 0.85, 0.25
    );
    resetBrush();
    brush.set("burinHair", INK_MID, 0.82);
    for (const [fx, fy, r] of [
      [-52, -12, 8], [-24, -22, 11], [6, -16, 9], [38, -20, 10],
      [-10, -4, 7], [22, -4, 8], [-38, 2, 6], [54, -8, 7],
    ]) {
      brush.circle(dx + fx, topY + fy, r);
    }
    strokePoly(foam, "burinFine", INK_DEEP, 0.9, 0.35, true);

    // Graceful bright rising filter-coffee steam trails standing out cleanly against the dark crosshatched wall!
    brush.set("burinSwell", BEVEL_LIGHT, 1.35);
    brush.spline([[dx - 32, topY - 56], [dx - 56, topY - 135], [dx - 16, topY - 220], [dx - 44, topY - 305]], 0.78);
    brush.spline([[dx + 16, topY - 58], [dx + 44, topY - 144], [dx + 4, topY - 238], [dx + 34, topY - 322]], 0.78);
    brush.set("burinHair", INK_MID, 0.75);
    brush.spline([[dx - 28, topY - 56], [dx - 52, topY - 135], [dx - 12, topY - 220], [dx - 40, topY - 305]], 0.78);
    brush.spline([[dx + 20, topY - 58], [dx + 48, topY - 144], [dx + 8, topY - 238], [dx + 38, topY - 322]], 0.78);
  }

  function drawPlateBevelFrame() {
    resetBrush();
    brush.wash(PAPER_BG, 255);
    brush.rect(0, 0, 1200, PT);
    brush.rect(0, PB, 1200, 1200 - PB);
    brush.rect(0, 0, PL, 1200);
    brush.rect(PR, 0, 1200 - PR, 1200);
    brush.noWash();

    brush.set("burinSwell", INK_DEEP, 0.98);
    brush.rect(PL + 10, PT + 10, PR - PL - 20, PB - PT - 20);
    brush.set("burinHair", INK_MID, 0.75);
    brush.rect(PL + 17, PT + 17, PR - PL - 34, PB - PT - 34);

    brush.set("plateBevel", BEVEL_DARK, 1.0);
    brush.line(PL, PT, PR, PT);
    brush.line(PL, PT, PL, PB);
    brush.set("plateBevel", BEVEL_LIGHT, 1.08);
    brush.line(PR, PT, PR, PB);
    brush.line(PL, PB, PR, PB);
    brush.set("burinHair", "#A6988E", 0.72);
    brush.rect(PL - 3, PT - 3, PR - PL + 6, PB - PT + 6);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(707);
    noiseSeed(707);

    drawEngravedRoomAndTable();
    drawThreeKatoriChutneyBowls();
    drawCurvedBananaLeafAndCrispThosai();
    drawHammeredBrassDavaraAndCoffee();
    drawPlateBevelFrame();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
