(function () {
  // Scene 008: Kuih-Muih Under a Roadside Umbrella (Gerai Kuih Pagi Bawah Payung)
  // Style: Tenango Satin-Stitch Folk Embroidery (Ref 050) — Jewel-Rich Textile Edition

  const C = {
    cotton: "#EADFBE",
    thread: "#D5C49A",
    pink: "#D62672",
    rose: "#E85E84",
    emerald: "#2A7E46",
    pandan: "#1C5D34",
    gold: "#E8A61C",
    tangerine: "#DE622A",
    cobalt: "#24649C",
    teal: "#168A92",
    violet: "#643B80",
    cream: "#FFF9E8",
    crimson: "#C22434",
  };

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
  }

  // Authentic Ref 050 satin-stitch embroidery: dense joyful parallel marker threads, zero shadows/outlines!
  function satinShape(points, col, angle = 0, spacing = 6.2, curvature = 0.12) {
    resetBrush();
    brush.set("marker", col, 0.42);
    brush.hatchStyle("marker", col, 0.56);
    brush.hatch(spacing, angle, {
      rand: 0.014,
      continuous: true,
      gradient: 0,
    });
    brush.beginShape(curvature);
    for (const p of points) brush.vertex(p[0], p[1]);
    brush.endShape(true);
    brush.noHatch();
    brush.noStroke();
  }

  function ellipsePts(cx, cy, rx, ry, rot = 0, n = 22) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (360 / n) * i;
      const u = rx * cos(a), v = ry * sin(a);
      pts.push([cx + u * cos(rot) - v * sin(rot), cy + u * sin(rot) + v * cos(rot)]);
    }
    return pts;
  }

  function drawUnbleachedLinenGround() {
    resetBrush();
    brush.wash(C.cotton, 255);
    brush.rect(0, 0, 1200, 1200);
    brush.noWash();

    // Handwoven cotton warp & weft threads
    brush.set("2H", C.thread, 0.13);
    for (let y = 16; y < 1200; y += 26) {
      brush.line(12, y + random(-1.5, 1.5), 1188, y + random(-1.5, 1.5));
    }
    for (let x = 20; x < 1200; x += 34) {
      brush.line(x + random(-1.5, 1.5), 12, x + random(-1.5, 1.5), 1188);
    }
  }

  function drawHibiscus(cx, cy, r, col, centerCol, rot = 0) {
    for (let i = 0; i < 5; i++) {
      const a = rot - 90 + i * 72;
      const px = cx + cos(a) * r * 0.56;
      const py = cy + sin(a) * r * 0.56;
      satinShape(ellipsePts(px, py, r * 0.5, r * 0.38, a, 16), col, a + 90, 6.0, 0.18);
    }
    satinShape(ellipsePts(cx, cy, r * 0.25, r * 0.25, 0, 14), centerCol, 45, 5.4, 0.2);
  }

  function drawLeaf(x, y, s, col, rot) {
    push();
    translate(x, y);
    rotate(rot);
    satinShape([
      [-s, 0], [-s * 0.35, -s * 0.48], [s * 0.42, -s * 0.3],
      [s, 0], [s * 0.42, s * 0.3], [-s * 0.35, s * 0.48],
    ], col, 22, 5.8, 0.22);
    pop();
  }

  function drawVineSprig(x, y, dir = 1) {
    push();
    translate(x, y);
    scale(dir, 1);
    resetBrush();
    brush.set("marker", C.pandan, 0.48);
    brush.spline([[0, 120, 0.8], [22, 60, 0.9], [10, 0, 0.8], [26, -65, 0.65], [14, -125, 0.4]], 0.55);
    drawLeaf(18, 86, 26, C.emerald, -38);
    drawLeaf(-4, 42, 24, C.pandan, 34);
    drawLeaf(24, -14, 26, C.emerald, -32);
    drawLeaf(0, -68, 22, C.pandan, 36);
    drawLeaf(22, -112, 20, C.emerald, -28);
    pop();
  }

  function drawKampungSparrow(x, y, dir = 1) {
    push();
    translate(x, y);
    scale(dir, 1);
    satinShape([
      [-68, 4], [-50, -30], [-14, -44], [28, -36], [54, -12],
      [50, 20], [22, 38], [-20, 40], [-54, 26],
    ], C.cobalt, 18, 6.0);
    satinShape([
      [34, -28], [64, -52], [92, -46], [102, -24], [86, -4], [54, -2],
    ], C.cobalt, 18, 6.0);
    satinShape([[96, -34], [128, -24], [98, -12]], C.gold, 0, 5.6, 0.05);
    satinShape([[-54, -16], [-104, -52], [-88, -10], [-110, 18], [-58, 18]], C.tangerine, -25, 5.8);
    satinShape([[-24, -24], [18, -14], [30, 16], [-12, 24], [-38, 4]], C.gold, -32, 5.8);
    pop();
  }

  function drawRainbowRoadsideUmbrella() {
    const ux = 600, apexY = 122, eaveY = 446;
    const panelCols = [C.pink, C.gold, C.cobalt, C.emerald, C.tangerine, C.pink];
    const xBreaks = [118, 278, 439, 600, 761, 922, 1082];

    // Embroidered striped umbrella pole
    satinShape([[586, 446], [614, 446], [616, 566], [584, 566]], C.violet, 0, 5.8, 0.02);
    satinShape([[584, 994], [616, 994], [620, 1146], [580, 1146]], C.violet, 0, 5.8, 0.02);

    for (let i = 0; i < 6; i++) {
      const xL = xBreaks[i], xR = xBreaks[i + 1], xMid = (xL + xR) * 0.5;
      const archL = eaveY - (1 - Math.pow((xL - ux) / 482, 2)) * 28;
      const archR = eaveY - (1 - Math.pow((xR - ux) / 482, 2)) * 28;
      const pts = [
        [ux, apexY],
        [lerp(ux, xL, 0.52), lerp(apexY, archL, 0.42) - 44],
        [xL, archL],
        [lerp(xL, xMid, 0.5), archL + 38],
        [xMid, archL + 48],
        [lerp(xMid, xR, 0.5), archR + 38],
        [xR, archR],
        [lerp(ux, xR, 0.52), lerp(apexY, archR, 0.42) - 44],
      ];
      satinShape(pts, panelCols[i], lerp(-54, 54, i / 5), 6.2, 0.14);
    }

    drawHibiscus(ux, 84, 46, C.gold, C.crimson, 0);
  }

  function drawJewelBoxKuihAltar() {
    // Festive woven embroidered roadside table runner framing all 3 kuih rows
    satinShape([[116, 546], [1084, 546], [1084, 578], [116, 578]], C.cobalt, 0, 5.8, 0.03);
    satinShape([[116, 974], [1084, 974], [1084, 1006], [116, 1006]], C.cobalt, 0, 5.8, 0.03);

    // ===== ROW 1: THREE EMERALD-PANDAN DIAMOND SERI MUKA ON TEAL EMBROIDERED TRAYS =====
    for (const sx of [345, 600, 855]) {
      const sy = 668;
      // Rich turquoise tray backing medallion so the creamy rice base pops crisply!
      satinShape(ellipsePts(sx, sy + 20, 92, 58), C.teal, 0, 6.2);
      // Lower glutinous-rice base with cobalt bunga telang marbling
      satinShape([
        [sx - 72, sy - 10], [sx, sy + 26], [sx + 72, sy - 10],
        [sx + 72, sy + 26], [sx, sy + 60], [sx - 72, sy + 26],
      ], C.cream, 0, 5.6, 0.04);
      satinShape(ellipsePts(sx - 24, sy + 28, 15, 7, 22), C.cobalt, 22, 5.2);
      satinShape(ellipsePts(sx + 24, sy + 28, 15, 7, -22), C.cobalt, -22, 5.2);
      // Lush pandan-emerald diamond custard crown
      satinShape([
        [sx, sy - 62], [sx + 72, sy - 14], [sx, sy + 22], [sx - 72, sy - 14],
      ], C.emerald, 38, 5.8, 0.05);
    }

    // ===== ROW 2 CENTER: TWO VIBRANT 7-LAYER STRIPED KUIH LAPIS =====
    for (const lx of [468, 732]) {
      const ly = 812;
      const w = 156;
      // Clean thin top & bottom violet tray trim bars (no cross-hatch clash behind stripes!)
      satinShape([[lx - w * 0.54, ly - 58], [lx + w * 0.54, ly - 58], [lx + w * 0.54, ly - 50], [lx - w * 0.54, ly - 50]], C.violet, 0, 5.4, 0.02);
      satinShape([[lx - w * 0.54, ly + 50], [lx + w * 0.54, ly + 50], [lx + w * 0.54, ly + 58], [lx - w * 0.54, ly + 58]], C.violet, 0, 5.4, 0.02);
      const layers = [
        [C.crimson, -48], [C.cream, -34], [C.pink, -20], [C.cream, -6],
        [C.rose, 8], [C.cream, 22], [C.crimson, 36],
      ];
      for (const [col, dy] of layers) {
        satinShape([
          [lx - w * 0.48, ly + dy], [lx + w * 0.48, ly + dy],
          [lx + w * 0.48, ly + dy + 13], [lx - w * 0.48, ly + dy + 13],
        ], col, 0, 5.0, 0.02);
      }
    }

    // ===== ROW 2 FLANKS: GOLDEN CRIMPED KARIPAP (CURRY PUFFS!) =====
    const drawKaripap = (kx, ky, dir = 1) => {
      push();
      translate(kx, ky);
      scale(dir, 1);
      const body = [[-76, 26], [76, 26]];
      for (let a = 0; a <= 180; a += 16) body.push([cos(a) * 76, 26 - sin(a) * 70]);
      satinShape(body, C.gold, 14, 5.8, 0.14);
      // Rhythmic tangerine crimped pleats hugging the half-moon arch!
      for (let a = 14; a <= 166; a += 22) {
        satinShape(ellipsePts(cos(a) * 78, 26 - sin(a) * 72, 15, 11, -a), C.tangerine, -a, 5.4);
      }
      pop();
    };
    drawKaripap(228, 818, 1);
    drawKaripap(972, 818, -1);

    // ===== ROW 3: COCONUT-ROLLED ONDE-ONDE & BANANA-LEAF KUIH KOCI PYRAMIDS =====
    for (const ox of [342, 422, 502, 698, 778, 858]) {
      const oy = 924;
      satinShape(ellipsePts(ox, oy, 32, 31), C.emerald, ox < 600 ? 45 : -45, 5.6);
      satinShape(ellipsePts(ox - 8, oy - 7, 10, 5.5, 25), C.cream, 25, 4.8);
      satinShape(ellipsePts(ox + 9, oy + 6, 9, 5, -30), C.cream, -30, 4.8);
    }
    // Center ceremonial Bunga Raya medallion
    drawHibiscus(600, 924, 44, C.pink, C.gold, 18);

    // Flanking triangular folded banana-leaf kuih koci / pulut panggang pyramids!
    for (const [px, dir] of [[192, 1], [1008, -1]]) {
      satinShape([[px, 872], [px + 58 * dir, 956], [px - 58 * dir, 956]], C.pandan, dir * 55, 5.8, 0.08);
      satinShape([[px, 898], [px + 30 * dir, 944], [px - 30 * dir, 944]], C.gold, -dir * 40, 5.6, 0.08);
    }
  }

  function drawFolkFloraAndBirds() {
    drawKampungSparrow(184, 212, 1);
    drawKampungSparrow(1016, 212, -1);

    // Lush curving folk vines framing both left & right margins of the stall!
    drawVineSprig(76, 760, 1);
    drawVineSprig(1124, 760, -1);

    // Symmetrical Bunga Raya hibiscus blooms filling corners with celebratory warmth!
    drawHibiscus(122, 512, 58, C.pink, C.gold, 15);
    drawHibiscus(1078, 512, 58, C.pink, C.gold, -15);
    drawHibiscus(145, 1088, 64, C.tangerine, C.violet, 8);
    drawHibiscus(1055, 1088, 64, C.tangerine, C.violet, -8);
    drawHibiscus(396, 1094, 50, C.rose, C.gold, 22);
    drawHibiscus(804, 1094, 50, C.rose, C.gold, -22);

    // Accent leaves around crown & lower hem
    const leafPairs = [
      [278, 104, 34, C.emerald, -24],
      [94, 354, 38, C.emerald, -36],
      [270, 1096, 38, C.emerald, -18],
      [512, 1092, 36, C.pandan, 24],
    ];
    for (const [lx, ly, s, col, rot] of leafPairs) {
      drawLeaf(lx, ly, s, col, rot);
      drawLeaf(1200 - lx, ly, s, col, 180 - rot);
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(808);
    noiseSeed(808);

    drawUnbleachedLinenGround();
    drawRainbowRoadsideUmbrella();
    drawJewelBoxKuihAltar();
    drawFolkFloraAndBirds();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
