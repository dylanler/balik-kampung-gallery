(function () {
  // Scene 002: Pulling Teh Tarik at Dawn (Teh Tarik Subuh di Warung)
  // Style: Molten Pulled-Sugar Translucent Glaze (Ref 096) — Velvety Dawn Masterpiece

  const BG_NIGHT = "#1A1224";
  const STEEL_DARK = "#243244";
  const STEEL_MID = "#6A8298";
  const STEEL_LIGHT = "#B4CAD8";
  const TEH_DEEP = "#7A3814";
  const TEH_AMBER = "#D88C42";
  const TEH_GOLD = "#F5BE68";
  const FOAM = "#F9E5BE";
  const GLINT = "#FFF8E4";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    brush.add("sugarFilament", {
      type: "default",
      weight: 2.1,
      scatter: 0.1,
      sharpness: 0.96,
      grain: 0.75,
      opacity: 235,
      spacing: 0.32,
      pressure: [0.18, 1.15, 0.14],
      noise: 0.06,
    });
  }

  function resetBrush() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noField();
  }

  function poly(pts, curv = 0) {
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
  }

  function washPoly(pts, col, alpha = 255, curv = 0) {
    resetBrush();
    brush.wash(col, alpha);
    poly(pts, curv);
    brush.noWash();
  }

  function glazePoly(pts, col, alpha = 105, bleed = 0.14, curv = 0.25) {
    resetBrush();
    brush.fill(col, alpha);
    brush.fillBleed(bleed, "out");
    brush.fillTexture(0.28, 0.52);
    poly(pts, curv);
    brush.noFill();
  }

  function ellipsePts(cx, cy, rx, ry, rot = 0, n = 32) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (360 / n) * i;
      const x = rx * cos(a), y = ry * sin(a);
      pts.push([cx + x * cos(rot) - y * sin(rot), cy + x * sin(rot) + y * cos(rot)]);
    }
    return pts;
  }

  function lerpHex(hexA, hexB, t) {
    const a = parseInt(hexA.slice(1), 16), b = parseInt(hexB.slice(1), 16);
    const r = Math.round(lerp((a >> 16) & 255, (b >> 16) & 255, t));
    const g = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, t));
    const bl = Math.round(lerp(a & 255, b & 255, t));
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1);
  }

  function drawVelvetyDawnWarung() {
    background(BG_NIGHT);

    // 32-step silky continuous subuh dawn sky gradient (deep plum -> slate indigo -> rose -> peach gold!)
    const stops = [
      [0.0, "#1A1224"], [0.22, "#221D36"], [0.44, "#2C3B54"],
      [0.64, "#54566E"], [0.80, "#9E6E6B"], [0.92, "#DB9A6E"], [1.0, "#F5CB8C"],
    ];
    const sampleSky = (t) => {
      for (let i = 0; i < stops.length - 1; i++) {
        if (t <= stops[i + 1][0]) {
          const u = (t - stops[i][0]) / (stops[i + 1][0] - stops[i][0]);
          return lerpHex(stops[i][1], stops[i + 1][1], u);
        }
      }
      return stops[stops.length - 1][1];
    };
    resetBrush();
    const yStart = 120, yEnd = 755, steps = 36;
    const bandH = (yEnd - yStart) / steps + 3;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      brush.wash(sampleSky(t), 255);
      brush.rect(0, yStart + i * ((yEnd - yStart) / steps), 1200, bandH);
    }
    brush.noWash();

    // Feather-smooth backlit dawn glow behind the uncle & teh tarik pour (10 ultra-soft layers!)
    for (let i = 0; i < 10; i++) {
      const f = 1 - i / 10;
      washPoly(ellipsePts(610, 625, 480 * f + 60, 230 * f + 40), "#F6C27D", 10);
    }

    // Soft misty silhouettes of distant kampung roofs & graceful coconut palms
    washPoly(
      [[0, 676], [210, 656], [285, 682], [470, 676], [590, 692], [845, 672], [1045, 658], [1200, 670], [1200, 770], [0, 770]],
      "#232A3E",
      220
    );
    resetBrush();
    const drawPalm = (px, py, s) => {
      brush.set("pen", "#1F2638", 1.5 * s);
      brush.spline([[px, 750], [px - 14 * s, py + 115 * s], [px, py]], 0.5);
      for (const ang of [-162, -130, -92, -45, -14, 20]) {
        const ex = px + cos(ang) * 124 * s, ey = py + sin(ang) * 80 * s + 38 * s;
        brush.set("pen", "#252F45", 0.95 * s);
        brush.spline([[px, py], [lerp(px, ex, 0.55), lerp(py, ey, 0.32) - 18 * s], [ex, ey]], 0.65);
      }
    };
    drawPalm(985, 332, 1.05);
    drawPalm(1118, 410, 0.84);
    drawPalm(112, 380, 0.94);

    // Corrugated zinc warung awning along top edge with warm underside bounce
    washPoly([[0, 0], [1200, 0], [1200, 138], [0, 198]], "#151220", 255);
    washPoly([[0, 188], [1200, 130], [1200, 148], [0, 206]], "#3E2E30", 215);
    resetBrush();
    for (let x = 22; x < 1200; x += 44) {
      brush.set("HB", "#303A52", 0.5);
      brush.line(x, 0, x - 18, lerp(196, 136, x / 1200));
    }

    // Feather-smooth glowing tungsten warung bulb (12 soft concentric layers — zero harsh rings!)
    for (let i = 0; i < 12; i++) {
      const r = lerp(175, 24, i / 11);
      washPoly(ellipsePts(885, 224, r, r), "#F4A94E", 13);
    }
    washPoly(ellipsePts(885, 222, 16, 20), "#FFF5D6", 252);
    resetBrush();
    brush.set("pen", "#100E18", 0.75);
    brush.line(885, 130, 885, 202);

    // Traditional hanging cloth tea sock (kain penapis) on right
    brush.set("pen", "#526278", 0.65);
    brush.line(1062, 142, 1062, 248);
    washPoly([[1030, 250], [1094, 250], [1082, 368], [1062, 412], [1042, 368]], "#5A4336", 225, 0.3);
    washPoly([[1034, 250], [1052, 250], [1052, 388], [1042, 368]], "#7D5D48", 160, 0.25);
    resetBrush();
    brush.set("sugarFilament", "#C99A6E", 0.55);
    brush.line(1028, 250, 1096, 250);

    // ===== WARM BACKLIT WARUNG UNCLE WITH NATURAL CURVED ARMS HOLDING BOTH MUG HANDLES! =====
    const torso = [
      [482, 765], [492, 578], [526, 526], [568, 508], [658, 510], [708, 534], [736, 588], [754, 765],
    ];
    washPoly(torso, "#20273B", 242, 0.3);
    // Pagoda cotton singlet neckline
    washPoly([[562, 510], [614, 574], [666, 512], [644, 502], [582, 502]], "#3A4962", 215, 0.3);
    // Uncle's silhouetted head tilted warmly watching the amber pour
    washPoly(ellipsePts(614, 434, 50, 60, -8, 28), "#262D42", 248);

    // Left arm curving organically up into the upper mug handle grip (214, 184)!
    const upperArm = [
      [510, 534], [435, 456], [358, 376], [282, 294], [218, 224],
      [196, 244], [262, 336], [344, 434], [436, 524], [504, 604],
    ];
    washPoly(upperArm, "#22293D", 242, 0.35);

    // Right arm curving seamlessly down to the lower mug handle grip (982, 872)!
    const lowerArm = [
      [712, 548], [802, 636], [898, 738], [974, 838], [998, 868],
      [968, 896], [888, 796], [786, 696], [696, 616],
    ];
    washPoly(lowerArm, "#20273B", 242, 0.35);

    // Golden-amber spun-sugar rim-light catching uncle's cheek, singlet shoulder & arms!
    resetBrush();
    brush.set("sugarFilament", "#F2B062", 0.85);
    brush.spline([[570, 398], [558, 438], [572, 480]], 0.55);
    brush.spline([[502, 536], [428, 456], [350, 372], [278, 294]], 0.5);
    brush.spline([[716, 558], [806, 646], [896, 742], [966, 834]], 0.5);

    // Stainless warung counter + feather-soft warm amber counter glow
    washPoly([[0, 748], [1200, 748], [1200, 1200], [0, 1200]], "#141824", 255);
    washPoly([[0, 748], [1200, 748], [1200, 818], [0, 818]], "#2A384C", 245);
    for (let i = 0; i < 8; i++) {
      const f = 1 - i / 8;
      washPoly(ellipsePts(825, 814, 310 * f + 50, 68 * f + 14), "#D98A3E", 13);
    }

    // Stacked pyramid of classic Malaysian sweetened condensed milk tins on left counter
    const drawTin = (tx, ty) => {
      washPoly([[tx, ty], [tx + 68, ty], [tx + 68, ty + 84], [tx, ty + 84]], "#384A5E", 250);
      washPoly([[tx + 4, ty + 18], [tx + 64, ty + 18], [tx + 64, ty + 64], [tx + 4, ty + 64]], "#6B4338", 235);
      washPoly([[tx + 8, ty + 28], [tx + 60, ty + 28], [tx + 60, ty + 48], [tx + 8, ty + 48]], "#CFA066", 215);
      resetBrush();
      brush.set("pen", "#9EB6C8", 0.48);
      brush.line(tx, ty + 2, tx + 68, ty + 2);
      brush.set("sugarFilament", "#F7CE8E", 0.52);
      brush.line(tx + 57, ty + 6, tx + 57, ty + 78);
    };
    drawTin(68, 684);
    drawTin(140, 684);
    drawTin(212, 684);
    drawTin(104, 600);
    drawTin(176, 600);
    drawTin(140, 516);
  }

  function drawSteelMug(cx, cy, w, h, tiltDeg, handleSide = -1) {
    const pt = (u, v) => [
      cx + u * cos(tiltDeg) - v * sin(tiltDeg),
      cy + u * sin(tiltDeg) + v * cos(tiltDeg),
    ];

    const body = [
      pt(-w * 0.52, -h * 0.5), pt(w * 0.52, -h * 0.5),
      pt(w * 0.44, h * 0.48), pt(-w * 0.44, h * 0.48),
    ];
    const darkSide = [
      pt(-w * 0.51, -h * 0.48), pt(-w * 0.22, -h * 0.48),
      pt(-w * 0.2, h * 0.46), pt(-w * 0.43, h * 0.46),
    ];
    const litBand = [
      pt(-w * 0.16, -h * 0.48), pt(w * 0.14, -h * 0.48),
      pt(w * 0.1, h * 0.46), pt(-w * 0.14, h * 0.46),
    ];
    const amberSide = [
      pt(w * 0.18, -h * 0.46), pt(w * 0.48, -h * 0.46),
      pt(w * 0.41, h * 0.45), pt(w * 0.14, h * 0.45),
    ];

    // Curved steel mug handle + uncle's hand wrapped smoothly around it!
    resetBrush();
    const hs = handleSide;
    const hPts = [
      pt(hs * w * 0.49, -h * 0.3), pt(hs * w * 0.86, -h * 0.24),
      pt(hs * w * 0.84, h * 0.22), pt(hs * w * 0.45, h * 0.28),
    ];
    brush.set("pen", STEEL_DARK, 3.0);
    brush.spline(hPts, 0.7);
    brush.set("sugarFilament", STEEL_LIGHT, 0.95);
    brush.spline(hPts.map(([x, y]) => [x, y - 3]), 0.7);

    // Uncle's warm silhouetted hand/fingers closing around the handle
    const grip = pt(hs * w * 0.76, 4);
    washPoly(ellipsePts(grip[0], grip[1], 24, 34, tiltDeg, 18), "#2E2428", 248);
    resetBrush();
    brush.set("sugarFilament", "#E6A868", 0.58);
    brush.spline([pt(hs * w * 0.68, -20), pt(hs * w * 0.64, 2), pt(hs * w * 0.68, 22)], 0.5);

    washPoly(body, STEEL_MID, 255, 0.04);
    washPoly(darkSide, STEEL_DARK, 245);
    washPoly(litBand, STEEL_LIGHT, 240);
    washPoly(amberSide, "#A8744A", 145);

    resetBrush();
    brush.set("pen", "#1B2635", 0.82);
    for (const f of [-0.36, 0.34]) {
      const a = pt(-w * 0.48, h * f), b = pt(w * 0.48, h * f);
      brush.line(a[0], a[1], b[0], b[1]);
    }

    const rc = pt(0, -h * 0.5);
    const mouth = ellipsePts(rc[0], rc[1], w * 0.53, w * 0.17, tiltDeg, 32);
    washPoly(mouth, "#261610", 252);
    washPoly(ellipsePts(rc[0], rc[1] + 2, w * 0.44, w * 0.12, tiltDeg, 26), TEH_AMBER, 195);

    resetBrush();
    brush.set("sugarFilament", GLINT, 1.35);
    const hl1 = pt(-w * 0.06, -h * 0.44), hl2 = pt(-w * 0.04, h * 0.42);
    brush.line(hl1[0], hl1[1], hl2[0], hl2[1]);
    brush.set("sugarFilament", "#FFE0AE", 1.0);
    brush.spline(mouth.slice(0, 16), 0.5);
    brush.set("pen", "#141824", 1.0);
    poly(body, 0.04);
  }

  function drawMoltenTehTarikStream() {
    // Seamless fluid caramel teh tarik ribbon originating right inside the upper mug's lower lip (428, 302)!
    const spine = [
      [414, 294], [472, 336], [550, 404], [628, 496],
      [700, 606], [764, 718], [814, 816],
    ];
    const widths = [26, 36, 32, 26, 28, 36, 48];

    const leftEdge = [], rightEdge = [], coreL = [], coreR = [];
    for (let i = 0; i < spine.length; i++) {
      const p = spine[i];
      const prev = spine[Math.max(0, i - 1)], next = spine[Math.min(spine.length - 1, i + 1)];
      const dx = next[0] - prev[0], dy = next[1] - prev[1];
      const d = Math.hypot(dx, dy) || 1;
      const nx = -dy / d, ny = dx / d;
      const w = widths[i];
      leftEdge.push([p[0] + nx * w, p[1] + ny * w]);
      rightEdge.push([p[0] - nx * w, p[1] - ny * w]);
      coreL.push([p[0] + nx * w * 0.42, p[1] + ny * w * 0.42]);
      coreR.push([p[0] - nx * w * 0.42, p[1] - ny * w * 0.42]);
    }
    const outerRibbon = leftEdge.concat(rightEdge.slice().reverse());
    const innerCore = coreL.concat(coreR.slice().reverse());

    // Soft glowing backlit amber aura hugging the pouring stream
    for (const [exp, a] of [[46, 16], [28, 26], [14, 42]]) {
      const hL = leftEdge.map(([x, y]) => [x - exp, y - exp * 0.6]);
      const hR = rightEdge.map(([x, y]) => [x + exp, y + exp * 0.6]);
      washPoly(hL.concat(hR.reverse()), "#E89844", a, 0.55);
    }

    glazePoly(outerRibbon, TEH_DEEP, 185, 0.14, 0.55);
    glazePoly(outerRibbon, TEH_AMBER, 200, 0.16, 0.55);
    washPoly(innerCore, TEH_GOLD, 228, 0.55);
    glazePoly(innerCore, "#FFEAB8", 155, 0.12, 0.55);

    // 36 glossy spun-sugar filament highlights racing down the liquid ribbon!
    resetBrush();
    for (let k = 0; k < 36; k++) {
      const offset = lerp(-0.88, 0.88, k / 35);
      const pts = [];
      for (let i = 0; i < spine.length; i++) {
        const p = spine[i];
        const prev = spine[Math.max(0, i - 1)], next = spine[Math.min(spine.length - 1, i + 1)];
        const dx = next[0] - prev[0], dy = next[1] - prev[1];
        const d = Math.hypot(dx, dy) || 1;
        const nx = -dy / d, ny = dx / d;
        const twist = sin(i * 64 + k * 27) * 4.5;
        const w = widths[i] * offset + twist;
        pts.push([p[0] + nx * w, p[1] + ny * w]);
      }
      const col =
        Math.abs(offset) < 0.25 ? GLINT :
        Math.abs(offset) < 0.58 ? "#FFDCA2" : "#9E4C1E";
      brush.set("sugarFilament", col, Math.abs(offset) < 0.25 ? 1.15 : 0.68);
      brush.spline(pts, 0.65);
    }

    // Thick velvety caramelized teh tarik foam pillow overflowing the lower mug!
    const foamMass = [
      [716, 822], [730, 780], [768, 764], [814, 754],
      [868, 764], [904, 788], [914, 826], [872, 852], [812, 858], [750, 848],
    ];
    washPoly(foamMass, "#D9A462", 215, 0.45);
    glazePoly(foamMass, FOAM, 215, 0.14, 0.45);
    for (const [fx, fy, rx, ry] of [
      [766, 804, 38, 24], [818, 786, 48, 30], [866, 806, 40, 24],
      [798, 824, 44, 22], [848, 828, 38, 20],
    ]) {
      washPoly(ellipsePts(fx, fy, rx, ry, -12, 22), FOAM, 195);
      washPoly(ellipsePts(fx - 5, fy - 6, rx * 0.55, ry * 0.42, -12, 16), GLINT, 175);
    }

    resetBrush();
    brush.set("sugarFilament", "#FFF7E2", 0.5);
    for (let i = 0; i < 20; i++) {
      brush.circle(744 + random(0, 148), 772 + random(0, 68), random(3, 8.5));
    }
    for (const [dx, dy, r] of [
      [512, 344, 7], [588, 396, 6], [658, 452, 8], [608, 566, 6],
      [742, 598, 9], [724, 738, 10], [906, 734, 8], [934, 774, 7],
      [755, 706, 6], [872, 702, 7], [462, 424, 5.5],
    ]) {
      washPoly(ellipsePts(dx, dy, r * 1.3, r * 1.15), TEH_GOLD, 225);
      washPoly(ellipsePts(dx - r * 0.25, dy - r * 0.25, r * 0.48, r * 0.42), GLINT, 245);
    }

    // Graceful backlit rising dawn steam ribbons
    resetBrush();
    const steamPaths = [
      [[485, 336], [468, 276], [496, 218], [478, 158]],
      [[582, 426], [562, 352], [594, 282], [574, 208]],
      [[668, 528], [692, 450], [658, 374], [684, 298]],
      [[756, 648], [784, 570], [750, 490], [778, 410]],
      [[868, 744], [898, 666], [862, 590], [892, 512]],
      [[782, 736], [758, 666], [790, 596], [766, 524]],
    ];
    for (const sp of steamPaths) {
      brush.set("sugarFilament", "#FFF0D0", 0.58);
      brush.spline(sp, 0.8);
      brush.set("HB", "#FFBFA6", 0.42);
      brush.spline(sp.map(([x, y]) => [x + 12, y - 6]), 0.8);
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(202);
    noiseSeed(202);

    drawVelvetyDawnWarung();
    drawSteelMug(832, 916, 218, 244, -16, 1);
    drawSteelMug(308, 304, 206, 234, 52, -1);
    // Draw molten teh tarik stream AFTER both mugs so it emerges seamlessly right over the upper rim lip!
    drawMoltenTehTarikStream();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
