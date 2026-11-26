(function () {
  // 049 — Steaming Tarmac Petrichor After Rain (Wap Jalan Tar Selepas Hujan Panas)
  // Style: Tyndall Sunbreak Rays & Rising Petrichor Mist (Ref 088.js)

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    // Ref 088.js signature custom spray brush for suspended post-rain mist & sunbeams!
    brush.add("suspended-mist", {
      type: "spray",
      weight: 52,
      scatter: 1.5,
      opacity: 5,
      spacing: 0.45,
      pressure: [0.15, 0.8, 0.15],
      noise: 0.4
    });
  }

  function resetState() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noMass();
    brush.noField();
  }

  function cloud(x, y, rx, ry) {
    brush.noStroke();
    brush.beginShape(0.65);
    for (let a = 0; a < 360; a += 30) {
      const irr = random(0.86, 1.14);
      brush.vertex(x + cos(a) * rx * irr, y + sin(a) * ry * irr);
    }
    brush.endShape(CLOSE);
  }

  function veil(y, h, col, alpha) {
    resetState();
    brush.fill(col, alpha);
    brush.fillBleed(0.76, "out");
    brush.fillTexture(0.24, 0.03);
    cloud(590, y, 860, h);
    brush.noFill();
  }

  // Graceful painterly Malaysian Coconut Palm dissolving progressively into mist (Ref 088.js!)
  function drawCoconutPalm(baseX, baseY, height, lean, thickness, darkCol, paleCol, weight, opacity) {
    const topX = baseX + lean;
    const topY = baseY - height;
    const trunkX = (t) => baseX + lean * t + sin(t * 180) * (lean * 0.25);
    const trunkY = (t) => lerp(baseY, topY, t);

    resetState();
    brush.fill(darkCol, opacity);
    brush.fillBleed(0.24, "out");
    brush.fillTexture(0.42, 0.08);
    brush.beginShape(0.18);
    brush.vertex(trunkX(0) - thickness * 0.62, baseY);
    brush.vertex(trunkX(0.45) - thickness * 0.38, trunkY(0.45));
    brush.vertex(trunkX(1.0) - thickness * 0.18, topY);
    brush.vertex(trunkX(1.0) + thickness * 0.18, topY);
    brush.vertex(trunkX(0.45) + thickness * 0.36, trunkY(0.45));
    brush.vertex(trunkX(0) + thickness * 0.62, baseY);
    brush.endShape(CLOSE);
    brush.noFill();

    brush.fill(paleCol, Math.round(opacity * 0.32));
    brush.fillBleed(0.55, "out");
    cloud(topX, topY + height * 0.04, height * 0.28, height * 0.15);
    brush.noFill();

    const nFronds = 9;
    const frondSpan = height * 0.42;
    for (let f = 0; f < nFronds; f++) {
      const ang = map(f, 0, nFronds - 1, -182, 18) + random(-7, 7);
      const len = frondSpan * random(0.74, 1.15);
      const midX = topX + cos(ang) * len * 0.50;
      const midY = topY + sin(ang) * len * 0.42 - len * 0.18;
      const tipX = topX + cos(ang) * len;
      const tipY = topY + sin(ang) * len * 0.48 + len * 0.34;

      brush.set("2B", darkCol, weight * 0.92);
      brush.spline([[topX, topY, 0.85], [midX, midY, 0.52], [tipX, tipY, 0.12]], 0.55);

      brush.set("HB", darkCol, weight * 0.62);
      for (let t = 0.14; t <= 0.94; t += 0.085) {
        const lx = (1 - t) * (1 - t) * topX + 2 * (1 - t) * t * midX + t * t * tipX;
        const ly = (1 - t) * (1 - t) * topY + 2 * (1 - t) * t * midY + t * t * tipY;
        const droop = sin(t * 180) * (len * 0.34);
        brush.line(lx, ly, lx + cos(ang) * droop * 0.25 + random(-5, 5), ly + droop);
      }
      brush.set("2H", paleCol, weight * 0.52);
      for (let t = 0.2; t <= 0.9; t += 0.12) {
        const lx = (1 - t) * (1 - t) * topX + 2 * (1 - t) * t * midX + t * t * tipX;
        const ly = (1 - t) * (1 - t) * topY + 2 * (1 - t) * t * midY + t * t * tipY;
        brush.line(lx, ly, lx + random(-8, 8), ly + sin(t * 180) * (len * 0.24));
      }
    }

    brush.set("2B", darkCol, weight * 0.82);
    brush.spline([[trunkX(0.05), trunkY(0.05), 0.35], [trunkX(0.45), trunkY(0.45), 0.72], [trunkX(0.95), trunkY(0.95), 0.18]], 0.35);
    brush.set("HB", darkCol, weight * 0.6);
    for (let i = 1; i < 9; i++) {
      const t = i / 10;
      brush.line(trunkX(t) - thickness * 0.32, trunkY(t), trunkX(t) + thickness * 0.32, trunkY(t) + random(-2, 2));
    }
  }

  // RADIANT DIAGONAL GOLDEN-PRIMROSE CREPUSCULAR TYNDALL SUNBEAMS!
  function drawTyndallSunbeams(strength) {
    const shafts = [
      [965, -90, 95, 1185, 44, 150],
      [1150, -60, 395, 1250, 58, 180],
      [1295, 55, 705, 1255, 40, 128],
      [815, -100, -30, 975, 32, 114]
    ];
    for (let i = 0; i < shafts.length; i++) {
      const [sx, sy, ex, ey, upper, lower] = shafts[i];
      resetState();
      // Nested translucent golden-primrose sunbeam washes so crepuscular rays shine unmistakably!
      for (let pass = 0; pass < 3; pass++) {
        const spread = 1.62 - pass * 0.38;
        const alpha = (18 + pass * 14) * strength;
        brush.wash(pass === 2 ? "#FFF9DC" : (i < 2 ? "#F7DC7C" : "#F5F2DC"), alpha);
        brush.beginShape(0);
        brush.vertex(sx - upper * spread, sy);
        brush.vertex(sx + upper * spread, sy);
        brush.vertex(ex + lower * spread, ey);
        brush.vertex(ex - lower * spread, ey);
        brush.endShape(CLOSE);
      }
      brush.noWash();

      brush.set("suspended-mist", i < 2 ? "#F7D874" : "#FAF8E8", 1.65 * strength);
      for (let j = 0; j < 6; j++) {
        const off = random(-upper, upper);
        brush.spline([
          [sx + off, sy, 0.18],
          [lerp(sx, ex, 0.42) + off, lerp(sy, ey, 0.42), 0.90],
          [lerp(sx, ex, 0.78) + off, lerp(sy, ey, 0.78), 0.68],
          [ex + off * 1.8, ey, 0.10]
        ], 0.3);
      }
    }
  }

  // Unmistakable serene Malaysian kampung cyclist coasting into the golden sunbreak!
  function drawKampungCyclist(cx, cy, s) {
    resetState();
    // Soft wet mirror reflection directly beneath both wheels on the dark rain-slicked tarmac!
    brush.wash("#141B24", 125);
    brush.beginShape(0.3);
    brush.vertex(cx - 28 * s, cy + 28 * s); brush.vertex(cx + 28 * s, cy + 28 * s);
    brush.vertex(cx + 22 * s, cy + 72 * s); brush.vertex(cx - 22 * s, cy + 72 * s);
    brush.endShape(CLOSE);
    brush.noWash();

    // Rear & front bicycle wheels (classic 3/4 rear-diagonal kampung bicycle view!)
    const rW = [cx - 20 * s, cy + 16 * s];
    const fW = [cx + 22 * s, cy + 8 * s];
    brush.set("2B", "#1E2630", 1.75 * s);
    brush.circle(rW[0], rW[1], 19 * s, 0.08);
    brush.circle(fW[0], fW[1], 18 * s, 0.08);

    // Subtle wheel spokes catching golden afternoon sunbreak!
    brush.set("2H", "#DCE5ED", 0.62 * s);
    for (let a = 0; a < 180; a += 45) {
      brush.line(rW[0] - cos(a) * 16 * s, rW[1] - sin(a) * 16 * s, rW[0] + cos(a) * 16 * s, rW[1] + sin(a) * 16 * s);
      brush.line(fW[0] - cos(a) * 15 * s, fW[1] - sin(a) * 15 * s, fW[0] + cos(a) * 15 * s, fW[1] + sin(a) * 15 * s);
    }

    // Bicycle frame, rear rack, handlebars & wicker front basket!
    brush.set("2B", "#1C242E", 1.55 * s);
    brush.line(rW[0], rW[1], cx - 6 * s, cy - 10 * s); // seat stay
    brush.line(rW[0], rW[1], cx - 2 * s, cy + 14 * s); // chain stay
    brush.line(cx - 2 * s, cy + 14 * s, cx + 16 * s, cy - 14 * s); // down tube
    brush.line(cx - 6 * s, cy - 10 * s, cx + 16 * s, cy - 14 * s); // top tube
    brush.line(fW[0], fW[1], cx + 15 * s, cy - 26 * s); // fork to handlebars
    brush.line(cx + 6 * s, cy - 26 * s, cx + 25 * s, cy - 28 * s); // sweeping kampung handlebars
    // Tiny woven rattan handlebar basket!
    brush.wash("#7D5A36", 225);
    brush.rect(cx + 21 * s, cy - 25 * s, 14 * s, 12 * s, "corner");

    // Rider silhouette (relaxed upright Malaysian cyclist in shirt & cap/hat coasting home!)
    brush.wash("#222C36", 248);
    // Head + brimmed kampung sun cap
    brush.circle(cx - 2 * s, cy - 50 * s, 10.5 * s, 0.2);
    brush.beginShape(0);
    brush.vertex(cx - 12 * s, cy - 55 * s); brush.vertex(cx + 14 * s, cy - 56 * s);
    brush.vertex(cx + 10 * s, cy - 50 * s); brush.vertex(cx - 12 * s, cy - 50 * s);
    brush.endShape(CLOSE);
    // Relaxed leaning torso
    brush.beginShape(0.2);
    brush.vertex(cx - 14 * s, cy - 39 * s); brush.vertex(cx + 10 * s, cy - 38 * s);
    brush.vertex(cx + 7 * s, cy - 12 * s); brush.vertex(cx - 15 * s, cy - 10 * s);
    brush.endShape(CLOSE);
    brush.noWash();

    // Arms gripping handlebars + pedaling legs
    brush.set("2B", "#222C36", 1.9 * s);
    brush.line(cx + 4 * s, cy - 35 * s, cx + 14 * s, cy - 26 * s);
    brush.line(cx - 10 * s, cy - 34 * s, cx + 8 * s, cy - 26 * s);
    brush.line(cx - 8 * s, cy - 12 * s, cx - 2 * s, cy + 14 * s);
    brush.line(cx + 2 * s, cy - 12 * s, cx + 10 * s, cy + 6 * s);

    // Warm golden Tyndall rim catchlight kissing right shoulder & hat!
    brush.set("2H", "#FFF2BE", 1.25 * s);
    brush.spline([[cx + 4 * s, cy - 58 * s], [cx + 10 * s, cy - 42 * s], [cx + 9 * s, cy - 16 * s]], 0.45);
  }

  function drawBungaRaya(cx, cy, r, rot) {
    resetState();
    for (let k = 0; k < 5; k++) {
      const a = rot + k * 72;
      const px = cx + cos(a) * r * 0.62, py = cy + sin(a) * r * 0.62;
      const pts = [];
      for (let t = 0; t < 12; t++) {
        const ang = (t / 12) * 360;
        const lx = cos(ang) * r * 0.54, ly = sin(ang) * r * 0.46;
        pts.push([px + lx * cos(a) - ly * sin(a), py + lx * sin(a) + ly * cos(a)]);
      }
      brush.fill(k % 2 === 0 ? "#D9363E" : "#C42932", 232);
      brush.fillBleed(0.14, "out");
      brush.fillTexture(0.45, 0.25);
      brush.beginShape(0.4);
      for (const p of pts) brush.vertex(p[0], p[1]);
      brush.endShape(CLOSE);
      brush.noFill();
      brush.set("2B", "#7A161E", 0.72);
      brush.line(cx, cy, cx + cos(a) * r * 0.92, cy + sin(a) * r * 0.92);
    }
    brush.fill("#6E1019", 230);
    brush.circle(cx, cy, r * 0.22, 0.3);
    brush.noFill();
    const stAng = rot - 32;
    const tipX = cx + cos(stAng) * r * 0.96, tipY = cy + sin(stAng) * r * 0.96;
    brush.set("HB", "#F4C454", 1.45);
    brush.spline([[cx, cy], [lerp(cx, tipX, 0.5) + 4, lerp(cy, tipY, 0.5) - 6], [tipX, tipY]], 0.5);
    brush.fill("#FFE27A", 248);
    for (let i = 0; i < 6; i++) brush.circle(tipX + random(-9, 9), tipY + random(-9, 9), random(2.4, 4.2), 0.2);
    // Dewdrop catchlights
    brush.fill("#FFFFFF", 240);
    brush.circle(cx + cos(rot + 144) * r * 0.58, cy + sin(rot + 144) * r * 0.58, 4.0, 0.15);
    brush.circle(cx + cos(rot + 216) * r * 0.45, cy + sin(rot + 216) * r * 0.45, 3.0, 0.15);
    brush.noFill();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(4952);
    noiseSeed(4952);
    brush.clip([0, 0, width, height]);

    // 1. SEAMLESS PEARLESCENT MIST SKY + DEEP PARTING MONSOON STORM CLOUDS (LEFT) & SUNBREAK (RIGHT)
    resetState();
    brush.wash("#BCC8C9", 255);
    brush.rect(0, 0, 1200, 1200, "corner");
    brush.noWash();

    brush.fillBleed(0.75, "out");
    brush.fillTexture(0.32, 0.08);
    // Retreating cool slate-indigo rainclouds upper-left (high contrast behind golden Tyndall beams!)
    brush.fill("#485D70", 168); cloud(175, 115, 490, 250);
    brush.fill("#3B4E62", 135); cloud(85, 55, 390, 185);
    brush.fill("#617688", 132); cloud(510, 175, 420, 210);
    brush.fill("#8EA2AE", 102); cloud(360, 385, 520, 220);
    // Radiant golden-primrose sunbreak opening in upper-right clouds!
    brush.fill("#F4C454", 155); cloud(1045, 120, 395, 265);
    brush.fill("#FFF2B8", 195); cloud(1110, 84, 270, 195);
    brush.fill("#FFFFFF", 185); cloud(1145, 62, 145, 122);
    brush.noFill();

    // Subtle pastel post-rain rainbow curving gently through the upper-left mist!
    const rbCols = ["#E89A9A", "#F4CE7C", "#9AD6AE", "#96C2E6"];
    for (let i = 0; i < rbCols.length; i++) {
      brush.set("suspended-mist", rbCols[i], 1.25);
      const r = 475 - i * 24;
      const arcPts = [];
      for (let a = 192; a <= 284; a += 12) arcPts.push([465 + cos(a) * r, 590 + sin(a) * r, 0.62]);
      brush.spline(arcPts, 0.6);
    }

    // 2. DISTANT MISTY GREEN KAMPUNG HILLS & NEARLY-ERASED FAR PALMS (Lost Edges!)
    resetState();
    brush.fill("#738C7C", 132);
    brush.fillBleed(0.62, "out");
    brush.fillTexture(0.35, 0.12);
    cloud(215, 665, 390, 145);
    cloud(635, 685, 430, 130);
    cloud(1045, 645, 390, 155);
    brush.noFill();

    for (let i = 0; i < 11; i++) {
      drawCoconutPalm(
        random(40, 1160), random(655, 715), random(185, 275),
        random(-38, 38), random(6, 9),
        "#718879", "#94AA9C", 0.25, 40
      );
    }
    veil(535, 155, "#DDE5DF", 38);
    drawTyndallSunbeams(0.68);

    // 3. LUSH RAIN-SOAKED EMERALD VERGES & CLEAN SWEEPING S-CURVE WET BLACK KAMPUNG ROAD!
    resetState();
    brush.fillBleed(0.52, "out");
    brush.fillTexture(0.50, 0.24);
    brush.fill("#3D6A42", 185); cloud(175, 890, 430, 275);
    brush.fill("#34613B", 195); cloud(1035, 895, 450, 285);
    brush.fill("#4E7B4C", 165); cloud(600, 945, 740, 295);
    brush.fill("#285231", 175); cloud(115, 1110, 380, 195);
    brush.fill("#285231", 175); cloud(1065, 1110, 420, 210);
    brush.noFill();

    // FIXED CLEAN WINDING ORDER (left top->bot, bottom left->right, right bot->top — ZERO diagonal fold!)
    const leftEdge = [[568, 668], [526, 708], [462, 762], [372, 842], [235, 952], [62, 1082], [-45, 1218]];
    const rightEdge = [[624, 668], [634, 708], [654, 762], [708, 842], [798, 952], [918, 1082], [1058, 1218]];
    const roadPoly = leftEdge.concat([[-45, 1225], [1062, 1225]], [...rightEdge].reverse());

    // Deep glossy wet rain-slicked charcoal-black tarmac!
    brush.wash("#222C38", 248);
    brush.beginShape(0.18);
    for (const p of roadPoly) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
    brush.noWash();

    brush.fill("#334254", 150);
    brush.fillBleed(0.18, "out");
    brush.fillTexture(0.55, 0.35);
    brush.beginShape(0.18);
    for (const p of roadPoly) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
    brush.noFill();

    // ELONGATED WET TARMAC MIRROR SHEEN REFLECTING THE GOLDEN SUNBREAK & SILVER SKY!
    // (Clean smooth tapered reflection ribbon along road centerline — NO polka-dot circles!)
    const reflOuter = [
      [580, 675], [614, 675], [636, 785], [692, 935], [758, 1115], [735, 1222],
      [215, 1222], [358, 1065], [468, 910], [545, 780]
    ];
    const reflCore = [
      [588, 680], [608, 680], [620, 795], [642, 955], [645, 1135], [585, 1222],
      [355, 1222], [448, 1065], [518, 915], [566, 785]
    ];
    brush.fill("#F4C454", 112);
    brush.fillBleed(0.45, "out");
    brush.fillTexture(0.3, 0.14);
    brush.beginShape(0.25);
    for (const p of reflOuter) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);

    brush.fill("#FFF6D4", 118);
    brush.fillBleed(0.42, "out");
    brush.beginShape(0.25);
    for (const p of reflCore) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
    brush.noFill();

    // Crisp wet roadside verge highlights & faded dashed kampung tarmac centerline
    brush.set("2H", "#DCE6EE", 1.15);
    for (let i = 0; i < 6; i++) {
      const t0 = i * 0.16 + 0.08, t1 = t0 + 0.072;
      brush.line(lerp(596, 465, t0 * t0), lerp(680, 1175, t0), lerp(596, 465, t1 * t1), lerp(680, 1175, t1));
    }

    // 4. MIDGROUND FEATHERY COCONUT PALMS, WOODEN POWER POLES & UNMISTAKABLE KAMPUNG CYCLIST!
    const midPalms = [
      [82, 885, 455, 54, 13],
      [226, 815, 385, -36, 11],
      [868, 822, 435, -52, 12],
      [1042, 880, 495, -62, 14]
    ];
    for (const [x, y, h, l, th] of midPalms) {
      drawCoconutPalm(x, y, h, l, th, "#27472E", "#4F7852", 0.56, 102);
    }

    // Receding wooden Malaysian power poles & sagging wires along left verge
    const poles = [
      { x: 242, yBot: 948, h: 448 },
      { x: 402, yBot: 808, h: 278 },
      { x: 494, yBot: 730, h: 178 }
    ];
    for (let i = 0; i < poles.length; i++) {
      const p = poles[i];
      brush.set("2B", i === 0 ? "#383028" : "#5A635C", 1.48 - i * 0.35);
      brush.line(p.x, p.yBot, p.x + 4, p.yBot - p.h);
      const cw = 38 - i * 11;
      brush.line(p.x + 4 - cw, p.yBot - p.h + 18, p.x + 4 + cw, p.yBot - p.h + 18);
      if (i > 0) {
        const prev = poles[i - 1];
        brush.set("2H", "#6B7670", 0.65);
        brush.spline([[prev.x - 16, prev.yBot - prev.h + 18], [(prev.x + p.x) * 0.5, (prev.yBot - prev.h + p.yBot - p.h) * 0.5 + 34], [p.x - 10, p.yBot - p.h + 18]], 0.5);
        brush.spline([[prev.x + 20, prev.yBot - prev.h + 18], [(prev.x + p.x) * 0.5 + 14, (prev.yBot - prev.h + p.yBot - p.h) * 0.5 + 38], [p.x + 14, p.yBot - p.h + 18]], 0.5);
      }
    }

    // Crisp, unmistakable kampung cyclist coasting leisurely down the steaming lane!
    drawKampungCyclist(536, 845, 1.38);

    // 5. RADIANT DIAGONAL GOLDEN TYNDALL SUNBEAMS & BILLOWING WHITE PETRICHOR STEAM!
    drawTyndallSunbeams(1.0);

    resetState();
    // Billowing luminous white petrichor steam plumes curling skyward off the sun-warmed black tarmac!
    for (let i = 0; i < 30; i++) {
      const sx = random(155, 765), sy = random(880, 1190), rise = random(175, 345);
      brush.set("suspended-mist", "#FFFFFF", 1.95);
      brush.spline([
        [sx, sy, 0.34],
        [sx + random(-46, 46), sy - rise * 0.35, 0.96],
        [sx + random(-56, 66), sy - rise * 0.72, 0.74],
        [sx + random(-32, 74), sy - rise, 0.16]
      ], 0.75);
    }
    // Delicate translucent sunlit petrichor steam wisps catching direct golden rays
    brush.set("2H", "#FFFDF4", 1.05);
    for (let i = 0; i < 18; i++) {
      const sx = random(200, 725), sy = random(925, 1175), rise = random(115, 240);
      brush.spline([
        [sx, sy], [sx + random(-26, 26), sy - rise * 0.35],
        [sx + random(-34, 34), sy - rise * 0.7], [sx + random(-22, 32), sy - rise]
      ], 0.8);
    }

    // 6. CRISP FOREGROUND VERGE FOLIAGE & THREE DEWY CRIMSON BUNGA RAYA HIBISCUS BLOSSOMS!
    resetState();
    brush.fillBleed(0.22, "out");
    brush.fillTexture(0.55, 0.30);
    for (const lc of [
      [[825, 1210], [905, 1005], [1052, 950], [1220, 995], [1220, 1220]],
      [[958, 1025], [1042, 892], [1158, 855], [1220, 938], [1155, 1075]],
      [[-20, 1075], [128, 1022], [230, 1122], [198, 1220], [-20, 1220]]
    ]) {
      brush.fill("#224D2C", 232);
      brush.beginShape(0.38);
      for (const p of lc) brush.vertex(p[0], p[1]);
      brush.endShape(CLOSE);
      brush.noFill();
    }

    const hLeaves = [
      [865, 1048, -142, 80], [940, 982, -110, 74], [1032, 958, -64, 82],
      [1128, 1020, -34, 80], [910, 1142, -165, 76], [1082, 1122, -18, 74],
      [82, 1105, -45, 84], [166, 1162, -22, 76]
    ];
    for (const [lx, ly, ang, len] of hLeaves) {
      const tx = lx + cos(ang) * len, ty = ly + sin(ang) * len;
      const nx = -sin(ang) * len * 0.36, ny = cos(ang) * len * 0.36;
      const mx = lerp(lx, tx, 0.48), my = lerp(ly, ty, 0.48);
      brush.fill("#3B7A47", 238);
      brush.fillBleed(0.12, "out");
      brush.beginShape(0.35);
      brush.vertex(lx, ly); brush.vertex(mx + nx, my + ny); brush.vertex(tx, ty); brush.vertex(mx - nx, my - ny);
      brush.endShape(CLOSE);
      brush.noFill();
      brush.set("2B", "#1A3B20", 1.02);
      brush.line(lx, ly, tx, ty);
    }

    drawBungaRaya(962, 1038, 72, -18);
    drawBungaRaya(1106, 958, 58, 24);
    drawBungaRaya(1064, 1128, 60, 12);

    // Final tender golden Tyndall shimmer uniting foreground & mist
    drawTyndallSunbeams(0.34);

    brush.noClip();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
