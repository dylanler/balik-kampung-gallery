(function () {
  // Scene 091: Afternoon Nap Under the Green KDK Fan
  // Style: Minimalist Wide-Margin Celadon Woodcut (ref 091.js)
  const PAPER = "#f2eddf";
  const CEIL = "#cdd9d2";
  const CEIL_DEEP = "#b6c7bf";
  const WALL_SHADE = "#b9cac3";
  const KDK_GREEN = "#569684";
  const KDK_DEEP = "#3d665b";
  const KDK_PALE = "#89b5a7";
  const SUN_OCHRE = "#e4be70";
  const SUN_SOFT = "#edd59d";
  const MAT_TAN = "#c4a477";
  const MAT_DARK = "#a18054";
  const BOLSTER = "#b57a6e";
  const BOLSTER_LIGHT = "#ddb0a3";
  const LEAF_SAGE = "#83a698";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function contour(anchors, tightness = 0.14) {
    const out = [];
    const n = anchors.length;
    for (let i = 0; i < n; i++) {
      const a = anchors[(i - 1 + n) % n];
      const b = anchors[i];
      const c = anchors[(i + 1) % n];
      const d = anchors[(i + 2) % n];
      const p = [b[0] + (c[0] - a[0]) * tightness, b[1] + (c[1] - a[1]) * tightness];
      const q = [c[0] - (d[0] - b[0]) * tightness, c[1] - (d[1] - b[1]) * tightness];
      const steps = 8;
      for (let j = 0; j < steps; j++) {
        const t = j / steps, s = 1 - t;
        out.push([
          s * s * s * b[0] + 3 * s * s * t * p[0] + 3 * s * t * t * q[0] + t * t * t * c[0],
          s * s * s * b[1] + 3 * s * s * t * p[1] + 3 * s * t * t * q[1] + t * t * t * c[1]
        ]);
      }
    }
    return out;
  }

  function shape(points, col, opacity = 255) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, opacity);
    brush.beginShape(0);
    for (let i = 0; i < points.length; i++) brush.vertex(points[i][0], points[i][1]);
    brush.endShape(CLOSE);
    brush.noWash();
  }

  function inside(x, y, poly) {
    let yes = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i], b = poly[j];
      if ((a[1] > y) !== (b[1] > y) && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) {
        yes = !yes;
      }
    }
    return yes;
  }

  function cut(points, col = PAPER, weight = 0.16) {
    if (points.length < 2) return;
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.set("HB", col, weight);
    brush.spline(points, 0.42);
  }

  function printed(anchors, ink, grain, spacing = 10, tension = 0.12, opacity = 255, nicks = true) {
    const poly = tension > 0 ? contour(anchors, tension) : anchors;
    shape(poly, ink, opacity);

    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (let i = 0; i < poly.length; i++) {
      const px = poly[i][0], py = poly[i][1];
      if (px < x0) x0 = px;
      if (px > x1) x1 = px;
      if (py < y0) y0 = px < x0 ? py : y0;
      if (py < y0) y0 = py;
      if (py > y1) y1 = py;
    }
    const phase = random(1000);
    const xStep = max(9, floor((x1 - x0) / 50));

    // Wandering horizontal woodgrain grooves
    if (grain && spacing > 0) {
      for (let y = y0 + 4; y < y1; y += random(spacing * 0.8, spacing * 1.28)) {
        let run = [];
        for (let x = x0; x <= x1; x += xStep) {
          const yy = y + 1.8 * sin(x * 0.7 + y * 1.5) + 3.4 * (noise(x * 0.008, y * 0.015, phase) - 0.5);
          if (inside(x, yy, poly)) {
            run.push([x, yy]);
          } else {
            if (run.length > 2) cut(run, grain, random(0.09, 0.16));
            run = [];
          }
        }
        if (run.length > 2) cut(run, grain, random(0.09, 0.16));
      }
    }

    // Subtle uninked woodblock skips
    const area = (x1 - x0) * (y1 - y0);
    const count = min(115, floor(area / 3200));
    for (let i = 0; i < count; i++) {
      const x = random(x0, x1), y = random(y0, y1);
      if (!inside(x, y, poly)) continue;
      const w = random(4, 22), h = random(0.9, 2.8);
      shape([
        [x - w, y], [x - w * 0.3, y - h], [x + w, y - h * 0.25],
        [x + w * 0.55, y + h], [x - w * 0.45, y + h * 0.55]
      ], PAPER, random(28, 78));
    }

    // Broken hand-carved perimeter nicks
    if (nicks && poly.length > 6) {
      const stepN = max(2, floor(poly.length / 26));
      for (let i = 0; i < poly.length; i += floor(random(stepN, stepN * 2 + 1))) {
        const p = poly[i], q = poly[(i + 1) % poly.length];
        cut([[p[0] - 0.4, p[1]], [q[0], q[1]]], PAPER, random(0.14, 0.26));
      }
    }
    return poly;
  }

  function ellipseAnchors(cx, cy, rx, ry, n = 22, rot = 0) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 360;
      const lx = cos(a) * rx, ly = sin(a) * ry;
      pts.push([cx + lx * cos(rot) - ly * sin(rot), cy + lx * sin(rot) + ly * cos(rot)]);
    }
    return pts;
  }

  function drawBlade(cx, cy, angleDeg, len, maxW, col, grainCol, opacity = 255, nicks = true) {
    const ca = cos(angleDeg), sa = sin(angleDeg);
    const nx = -sa, ny = ca;
    const pt = (r, w) => [cx + ca * r + nx * w, cy + sa * r + ny * w];

    const bladeAnchors = [
      pt(36, -13), pt(len * 0.22, -16), pt(len * 0.35, -maxW * 0.72),
      pt(len * 0.68, -maxW * 0.94), pt(len * 0.94, -maxW * 0.96), pt(len, -maxW * 0.52),
      pt(len, maxW * 0.52), pt(len * 0.94, maxW * 0.96), pt(len * 0.68, maxW * 0.94),
      pt(len * 0.35, maxW * 0.72), pt(len * 0.22, 16), pt(36, 13)
    ];
    printed(bladeAnchors, col, grainCol, 7.5, 0.08, opacity, nicks);

    if (opacity > 180) {
      cut([pt(52, -7), pt(len * 0.55, -14), pt(len * 0.88, -15)], "#b2d1c6", 0.19);
      cut([pt(52, 7), pt(len * 0.55, 14), pt(len * 0.88, 15)], "#33574e", 0.16);
      shape(ellipseAnchors(pt(66, -6)[0], pt(66, -6)[1], 4.2, 4.2, 8), PAPER, 195);
      shape(ellipseAnchors(pt(66, 6)[0], pt(66, 6)[1], 4.2, 4.2, 8), PAPER, 195);
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(9104);
    noiseSeed(9104);
    background(PAPER);

    // Full restful warm-cream sheet preserving wide calm margins (112px inset)
    shape([[0, 0], [1200, 0], [1200, 1200], [0, 1200]], PAPER);

    const M = 114;
    const blockAnchors = [
      [M + 4, M + 6], [320, M - 3], [600, M + 2], [885, M - 3], [1200 - M - 4, M + 6],
      [1200 - M + 3, 350], [1200 - M - 3, 620], [1200 - M + 3, 870], [1200 - M - 5, 1200 - M - 4],
      [880, 1200 - M + 3], [605, 1200 - M - 3], [325, 1200 - M + 4], [M + 5, 1200 - M - 4],
      [M - 3, 865], [M + 3, 600], [M - 3, 345]
    ];
    // Unified cool celadon shaded tropical room block
    printed(blockAnchors, CEIL, "#e2eae2", 13, 0.04, 255, true);

    // Clip interior atmospheric room details cleanly inside woodcut block
    brush.clip([M + 2, M + 2, 1200 - M - 2, 1200 - M - 2]);

    // Upper & left shaded plaster room walls framing the recessed ceiling plane
    printed([
      [M, M], [1200 - M, M], [1200 - M, 232], [952, 212], [248, 214], [M, 256]
    ], CEIL_DEEP, "#d0dcd5", 12, 0.02, 225, false);

    printed([
      [M, M], [250, 214], [234, 866], [M, 938]
    ], WALL_SHADE, "#d2ded7", 12, 0.02, 230, false);

    // Recessed pale plaster ceiling center panel (deliberately calm & airy!)
    shape([[252, 216], [950, 214], [956, 862], [236, 864]], "#d7e2db", 215);

    // Spare unprinted cream paper cornice molding cuts
    const cornices = [
      [[248, 214], [600, 209], [952, 213]],
      [[256, 229], [600, 225], [944, 228]],
      [[248, 214], [241, 540], [234, 864]],
      [[952, 213], [955, 540], [958, 862]]
    ];
    for (const c of cornices) cut(c, PAPER, 0.36);

    // Vintage framed batik print hanging gently on the shaded left wall
    printed([[144, 324], [216, 304], [214, 496], [142, 526]], "#7e9288", "#b9c8c0", 8, 0.02, 235, true);
    printed([[154, 342], [206, 326], [204, 478], [152, 500]], "#d9be90", "#efe5ce", 7.5, 0.02, 240, false);
    shape([[178, 384], [196, 412], [178, 444], [160, 414]], "#569684", 190);
    cut([[178, 384], [196, 412], [178, 444], [160, 414], [178, 384]], PAPER, 0.18);

    // Tilted wooden window louvers on the right wall edge
    for (let i = 0; i < 10; i++) {
      const ly = 242 + i * 54;
      printed([[982, ly], [1084, ly - 18], [1084, ly + 10], [982, ly + 24]], "#809489", "#b5c6bc", 8, 0.02, 235, true);
      shape([[980, ly + 25], [1084, ly + 11], [1084, ly + 23], [980, ly + 37]], SUN_OCHRE, 215);
    }

    // Warm golden slatted afternoon sunbeams drifting hypnotically diagonally across ceiling & room
    const beams = [
      [[982, 270], [1084, 252], [472, 594], [386, 578]],
      [[982, 328], [1084, 310], [534, 678], [442, 660]],
      [[982, 386], [1084, 368], [596, 762], [500, 742]],
      [[982, 444], [1084, 426], [662, 846], [562, 824]],
      [[982, 502], [1084, 484], [732, 926], [628, 904]],
      [[982, 560], [1084, 542], [804, 996], [698, 974]]
    ];
    for (let i = 0; i < beams.length; i++) {
      printed(beams[i], i % 2 === 0 ? SUN_SOFT : SUN_OCHRE, "#f4e8c9", 15, 0.03, 112, false);
    }

    // Soft dappled tropical leaf shadows swaying on the upper ceiling plaster
    const shadowFronds = [
      [340, 286, -28, 138], [412, 252, -12, 122], [302, 362, -46, 126],
      [796, 260, 24, 116], [848, 324, 38, 108]
    ];
    for (const [fx, fy, ang, fl] of shadowFronds) {
      const ca = cos(ang), sa = sin(ang);
      shape(contour([
        [fx, fy],
        [fx + ca * fl * 0.42 - sa * 24, fy + sa * fl * 0.42 + ca * 24],
        [fx + ca * fl, fy + sa * fl],
        [fx + ca * fl * 0.44 + sa * 22, fy + sa * fl * 0.44 - ca * 22]
      ], 0.18), LEAF_SAGE, 68);
      cut([[fx, fy], [fx + ca * fl * 0.9, fy + sa * fl * 0.9]], PAPER, 0.14);
    }

    // =========================================================================
    // HERO: VINTAGE SEAFOAM-GREEN THREE-BLADE KDK CEILING FAN
    // =========================================================================
    const fx = 595, fy = 524;

    // Soft layered concentric motion-blur aura of whirring blades
    shape(ellipseAnchors(fx, fy, 336, 330, 36), "#bdcfc7", 92);
    shape(ellipseAnchors(fx, fy, 272, 267, 36), "#d4e0d9", 88);

    // Spare carved circular breeze arcs
    const ringSpecs = [
      [330, 8, 96, PAPER, 0.34], [330, 132, 224, PAPER, 0.30], [330, 252, 344, PAPER, 0.32],
      [294, 36, 148, "#8fb0a3", 0.24], [294, 174, 278, "#8fb0a3", 0.24],
      [242, -18, 82, PAPER, 0.28], [242, 108, 202, PAPER, 0.26], [242, 234, 318, PAPER, 0.28],
      [176, 18, 128, PAPER, 0.22], [176, 192, 298, PAPER, 0.22]
    ];
    for (const [rad, a0, a1, col, wt] of ringSpecs) {
      const arcPts = [];
      for (let a = a0; a <= a1; a += 10) arcPts.push([fx + cos(a) * rad, fy + sin(a) * rad * 0.97]);
      cut(arcPts, col, wt);
    }

    // Trailing whirring motion ghost blades (speed 4!)
    const bladeAngles = [-34, 86, 206];
    for (const a of bladeAngles) {
      drawBlade(fx, fy, a - 32, 310, 42, "#aec8be", null, 72, false);
      drawBlade(fx, fy, a - 16, 314, 44, KDK_PALE, "#c5dad1", 122, false);
    }

    // Soft ceiling cast shadow beneath blades
    for (const a of bladeAngles) {
      drawBlade(fx - 12, fy + 16, a, 314, 43, "#92a99f", null, 88, false);
    }

    // Primary crisp carved seafoam-green metal KDK blades
    for (const a of bladeAngles) {
      drawBlade(fx, fy, a, 318, 45, KDK_GREEN, "#8bc0b0", 250, true);
    }

    // Motor housing concentric rings with classic unprinted cream woodcut separations
    printed(ellipseAnchors(fx, fy, 89, 87, 28), KDK_DEEP, "#7da398", 6, 0.14, 255, true);
    shape(ellipseAnchors(fx, fy, 75, 73, 24), PAPER, 242);
    printed(ellipseAnchors(fx, fy, 68, 66, 24), KDK_GREEN, "#8fc0b1", 5.5, 0.14, 255, true);

    // Classic vented radial cooling slits around KDK hub
    for (let i = 0; i < 18; i++) {
      const a = i * 20 + 5;
      cut([[fx + cos(a) * 44, fy + sin(a) * 43], [fx + cos(a) * 57, fy + sin(a) * 56]], "#2e4f46", 0.25);
    }

    // Warm brass central medallion
    shape(ellipseAnchors(fx, fy, 36, 35, 20), PAPER, 240);
    printed(ellipseAnchors(fx, fy, 31, 30, 18), "#d7af62", "#f0e1b6", 4.5, 0.14, 255, true);
    printed(ellipseAnchors(fx, fy, 18, 17.5, 14), "#a67b38", "#dfc486", 4, 0.14, 255, false);
    cut([[fx - 10, fy - 7], [fx - 3, fy - 12], [fx + 7, fy - 10]], PAPER, 0.28);

    // =========================================================================
    // FOREGROUND FLOOR-LEVEL EDGE: COOL TERRAZZO, MENGKUANG MAT & BOLSTER
    // =========================================================================
    printed([[M, 868], [1200 - M, 872], [1200 - M, 1200 - M], [M, 1200 - M]], "#c6d0c9", "#dde3da", 11, 0.02, 248, false);
    for (let i = 0; i < 110; i++) {
      const tx = random(M + 20, 1200 - M - 20), ty = random(880, 1200 - M - 16);
      const r = random(2.2, 5.4);
      shape(ellipseAnchors(tx, ty, r, r * 0.72, 6), random(["#84968c", "#a89b82", PAPER, "#63786f"]), 185);
    }

    // Woven pandanus mengkuang mat with crisp diagonal diamond weave cuts
    printed([[382, 1088], [456, 916], [1088, 898], [1088, 1088]], MAT_TAN, "#e2d0ad", 9, 0.03, 255, true);
    printed([[444, 942], [456, 916], [1088, 898], [1088, 926]], MAT_DARK, "#d5bc90", 6, 0.02, 238, false);
    for (let x = 445; x < 1075; x += 34) {
      cut([[x, 928], [x - 58, 1086]], "#ebdcb8", 0.19);
      cut([[x - 17, 930], [x + 54, 1086]], "#9e7c50", 0.17);
    }

    // Cozy Malaysian floral bolster cushion resting in lower-left foreground
    printed([
      [114, 940], [205, 902], [352, 906], [434, 944],
      [452, 1006], [428, 1076], [330, 1094], [160, 1092], [114, 1044]
    ], BOLSTER, "#dbb3a4", 7.5, 0.14, 255, true);
    const blossoms = [[198, 974], [308, 956], [382, 1014], [258, 1038], [154, 1034]];
    for (const [bx, by] of blossoms) {
      for (let p = 0; p < 5; p++) {
        const a = p * 72 + 12;
        shape(ellipseAnchors(bx + cos(a) * 12, by + sin(a) * 10, 7.5, 5.5, 8, a), BOLSTER_LIGHT, 225);
      }
      shape(ellipseAnchors(bx, by, 5, 5, 8), PAPER, 238);
    }
    printed([[428, 956], [468, 950], [478, 1002], [466, 1056], [426, 1050]], "#966155", "#cfa092", 6, 0.12, 252, true);
    cut([[432, 964], [430, 1004], [434, 1042]], PAPER, 0.28);

    brush.noClip();

    // Subtle woodblock registration mark & crisp carved vermilion chop in lower-right margin
    cut([[1054, 1102], [1082, 1102]], "#9c8f7a", 0.22);
    cut([[1082, 1082], [1082, 1102]], "#9c8f7a", 0.22);

    const sx = 1042, sy = 1114;
    shape([[sx, sy], [sx + 36, sy], [sx + 36, sy + 36], [sx, sy + 36]], "#b55242", 232);
    // Crisp carved paper seal glyphs drawn as clean narrow paper rectangles (never fuzzy!)
    shape([[sx + 7, sy + 7], [sx + 29, sy + 7], [sx + 29, sy + 10.5], [sx + 7, sy + 10.5]], PAPER, 240);
    shape([[sx + 16.5, sy + 7], [sx + 19.5, sy + 7], [sx + 19.5, sy + 29], [sx + 16.5, sy + 29]], PAPER, 240);
    shape([[sx + 9, sy + 18], [sx + 27, sy + 18], [sx + 27, sy + 21], [sx + 9, sy + 21]], PAPER, 240);
    shape([[sx + 10, sy + 26], [sx + 26, sy + 26], [sx + 26, sy + 29], [sx + 10, sy + 29]], PAPER, 240);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
