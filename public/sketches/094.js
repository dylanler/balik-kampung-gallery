(function () {
  // Scene 094: Pounding Sambal Belacan in the Lesung Batu
  // Style: High-Contrast Chiaroscuro Studio Portrait (ref 012.js)
  const BG_BLACK = "#070709";
  const SAMBAL_RED = "#d93228";
  const SAMBAL_GLOW = "#ff5233";
  const SAMBAL_DEEP = "#8a1612";
  const LIME_GREEN = "#4d9442";
  const LIME_NEON = "#9be346";
  const LIME_PULP = "#dff77e";
  const CHILI_STEM = "#5bb344";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    // Sleek zero-scatter studio rim-light brush for crisp glossy chiaroscuro highlights!
    brush.add("rimGloss", {
      type: "marker",
      weight: 3.4,
      scatter: 0,
      opacity: 248,
      spacing: 0.22,
      pressure: [0.22, 1.15, 0.22],
      markerTip: false,
      noise: 0
    });
    brush.add("rimFine", {
      type: "marker",
      weight: 1.5,
      scatter: 0,
      opacity: 235,
      spacing: 0.25,
      pressure: [0.35, 1.0, 0.35],
      markerTip: false,
      noise: 0
    });
  }

  function ellipsePts(cx, cy, rx, ry, rot = 0, n = 28) {
    const pts = [];
    const cr = cos(rot), sr = sin(rot);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 360;
      const lx = cos(a) * rx, ly = sin(a) * ry;
      pts.push([cx + lx * cr - ly * sr, cy + lx * sr + ly * cr]);
    }
    return pts;
  }

  function drawPoly(pts, curve = 0.25) {
    brush.beginShape(curve);
    for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
    brush.endShape(CLOSE);
  }

  function washShape(pts, col, op = 255, curve = 0.25) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, op);
    drawPoly(pts, curve);
    brush.noWash();
  }

  function fillShape(pts, col, op = 220, bleed = 0.08, curve = 0.25) {
    brush.noStroke();
    brush.noWash();
    brush.noHatch();
    brush.fill(col, op);
    brush.fillBleed(bleed);
    brush.fillTexture(0.42, 0.24);
    drawPoly(pts, curve);
    brush.noFill();
  }

  function drawCiliPadi(x, y, ang, len = 112) {
    push();
    translate(x, y);
    rotate(ang);

    washShape(ellipsePts(0, 12, len * 0.48, 13, 0, 16), "#030305", 225, 0.4);
    const chiliPts = [
      [-len * 0.46, -2], [-len * 0.26, -15], [len * 0.08, -14],
      [len * 0.36, -7], [len * 0.54, 4], [len * 0.32, 11], [0, 11], [-len * 0.32, 9]
    ];
    washShape(chiliPts, SAMBAL_DEEP, 252, 0.45);
    fillShape(chiliPts, SAMBAL_RED, 232, 0.06, 0.45);
    washShape([[-len * 0.3, -11], [len * 0.14, -10], [len * 0.38, -2], [len * 0.08, -1], [-len * 0.24, -2]], SAMBAL_GLOW, 215, 0.4);

    // Sleek crisp white specular flash along glossy red chili skin (zero grainy dots!)
    brush.noFill();
    brush.noWash();
    brush.set("rimFine", "#ffffff", 1.15);
    brush.spline([[-len * 0.26, -9], [0, -10], [len * 0.26, -5]], 0.5);

    // Calyx cap & curved stem
    washShape([[-len * 0.5, -6], [-len * 0.38, -11], [-len * 0.34, 0], [-len * 0.38, 10], [-len * 0.5, 5]], LIME_GREEN, 255, 0.2);
    brush.set("rimFine", CHILI_STEM, 1.8);
    brush.spline([[-len * 0.48, -1], [-len * 0.64, -7], [-len * 0.78, -2]], 0.5);
    brush.set("rimFine", "#e4f8c2", 0.7);
    brush.line(-len * 0.48, -3, -len * 0.64, -8);
    pop();
  }

  function drawLimauKasturi(cx, cy, rx, ry, rot) {
    push();
    translate(cx, cy);
    rotate(rot);

    washShape(ellipsePts(-6, 14, rx * 1.06, ry * 0.96, 0, 22), "#030305", 230, 0.4);
    washShape(ellipsePts(0, 12, rx * 1.02, ry * 0.96, 0, 24), "#1f4720", 255, 0.35);
    washShape(ellipsePts(0, 0, rx, ry, 0, 24), LIME_GREEN, 255, 0.35);
    washShape(ellipsePts(0, 0, rx * 0.87, ry * 0.87, 0, 24), "#eaf5cf", 248, 0.3);
    fillShape(ellipsePts(0, 0, rx * 0.79, ry * 0.79, 0, 24), LIME_NEON, 242, 0.05, 0.3);

    const segs = 7;
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * 360 + 8, a1 = ((i + 1) / segs) * 360 - 8, am = (a0 + a1) * 0.5;
      washShape([
        [cos(am) * rx * 0.14, sin(am) * ry * 0.14],
        [cos(a0) * rx * 0.72, sin(a0) * ry * 0.72],
        [cos(am) * rx * 0.76, sin(am) * ry * 0.76],
        [cos(a1) * rx * 0.72, sin(a1) * ry * 0.72]
      ], i % 2 === 0 ? LIME_PULP : "#c2f25e", 220, 0.15);
    }

    brush.noFill();
    brush.noWash();
    brush.set("rimFine", "#f6fce4", 0.85);
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * 360;
      brush.line(0, 0, cos(a) * rx * 0.84, sin(a) * ry * 0.84);
    }
    // Sleek studio white rim kiss on upper-right rind
    brush.set("rimFine", "#ffffff", 1.55);
    const rim = [];
    for (let a = -75; a <= 15; a += 15) rim.push([cos(a) * rx * 1.01, sin(a) * ry * 1.01]);
    brush.spline(rim, 0.5);
    pop();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(9407);
    noiseSeed(9407);
    background(BG_BLACK);

    // =========================================================================
    // LAYER 1: SEAMLESS VELVET STUDIO CHARCOAL-BLACK WITH FEATHERED KEY HALO
    // =========================================================================
    washShape([[0, 0], [1200, 0], [1200, 1200], [0, 1200]], "#09090d", 255, 0);

    // Smooth multi-layered feathered couture spotlight halo from upper-right (ZERO hard circle seam!)
    for (let k = 8; k >= 1; k--) {
      const r = 140 + k * 56;
      washShape(ellipsePts(735, 395, r, r * 0.92, -16, 30), "#252633", 20, 0.4);
    }

    // Velvety dark studio texture grain
    brush.noFill();
    brush.noWash();
    brush.set("spray", "#1d1d26", 1.8);
    for (let i = 0; i < 160; i++) {
      const x = random(1200), y = random(1200);
      brush.line(x, y, x + random(-5, 5), y + random(-5, 5));
    }

    // Subtle dark polished counter horizon plane
    washShape([[0, 828], [1200, 812], [1200, 1200], [0, 1200]], "#0c0c11", 235, 0);
    brush.set("rimFine", "#262632", 0.9);
    brush.line(0, 828, 1200, 812);

    // =========================================================================
    // LAYER 2: FOLDED CHECKERED KITCHEN TOWEL CUSHIONING THE GRANITE MORTAR
    // =========================================================================
    const towelPts = [
      [182, 898], [430, 832], [878, 842], [1038, 922],
      [988, 1028], [520, 1072], [156, 994]
    ];
    washShape(towelPts, "#181821", 252, 0.2);
    fillShape(towelPts, "#23242e", 175, 0.06, 0.2);

    // Crisp woven charcoal gingham plaid across the folded towel
    brush.noFill();
    brush.noWash();
    for (let i = 0; i < 9; i++) {
      const f = (i + 0.5) / 9;
      brush.set("rimFine", "#313240", 1.15);
      brush.line(lerp(195, 868, f), lerp(900, 845, f), lerp(168, 976, f), lerp(994, 1024, f));
    }
    for (let i = 0; i < 4; i++) {
      const f = (i + 0.5) / 4;
      brush.set("rimFine", "#383948", 0.95);
      brush.line(lerp(182, 160, f), lerp(898, 992, f), lerp(882, 988, f), lerp(846, 1024, f));
    }
    // Sleek studio edge catchlight along folded right edge of kitchen towel
    brush.set("rimFine", "#cfd2da", 1.35);
    brush.spline([[878, 842], [1036, 922], [988, 1024]], 0.25);

    // =========================================================================
    // LAYER 3: HERO GRANITE LESUNG BATU (MORTAR) — POLISHED CHIAROSCURO
    // =========================================================================
    const MX = 565, MY = 636;
    const MRX = 250, MRY = 94;

    // Grounded pitch-black contact shadow
    washShape(ellipsePts(MX - 12, 928, 228, 62, 0, 26), "#030305", 248, 0.35);

    // Stout carved Malaysian granite mortar silhouette
    const mortarBody = [
      [MX - MRX, MY], [MX - MRX * 0.96, MY + 86], [MX - MRX * 0.84, MY + 186],
      [MX - MRX * 0.68, MY + 258], [MX - MRX * 0.72, MY + 286],
      [MX - MRX * 0.35, MY + 306], [MX + MRX * 0.35, MY + 306],
      [MX + MRX * 0.72, MY + 286], [MX + MRX * 0.68, MY + 258],
      [MX + MRX * 0.84, MY + 186], [MX + MRX * 0.96, MY + 86], [MX + MRX, MY]
    ];
    washShape(mortarBody, "#131319", 255, 0.22);

    // Sculpted retouched-graphite stone tonal bands sweeping toward key light on right
    fillShape([
      [MX - 115, MY + 16], [MX + MRX * 0.95, MY + 8], [MX + MRX * 0.82, MY + 186],
      [MX + MRX * 0.64, MY + 285], [MX - 42, MY + 298], [MX - 108, MY + 172]
    ], "#292a33", 235, 0.07, 0.25);
    fillShape([
      [MX + 22, MY + 28], [MX + MRX * 0.93, MY + 12], [MX + MRX * 0.79, MY + 182],
      [MX + MRX * 0.56, MY + 278], [MX + 44, MY + 282], [MX + 10, MY + 152]
    ], "#4c5059", 215, 0.08, 0.25);
    fillShape([
      [MX + 112, MY + 36], [MX + MRX * 0.9, MY + 16], [MX + MRX * 0.75, MY + 174],
      [MX + MRX * 0.53, MY + 266], [MX + 108, MY + 254]
    ], "#848994", 185, 0.08, 0.25);

    // Authentic fine speckled dark-grey granite quartz flecks across stone belly
    brush.noFill();
    brush.noWash();
    for (let i = 0; i < 360; i++) {
      const fy = random(0, 1);
      const hw = MRX * lerp(0.95, 0.68, fy);
      const gx = MX + random(-hw, hw), gy = MY + 18 + fy * 270;
      const lit = constrain((gx - (MX - 55)) / (hw + 55), 0, 1);
      const col = random() < 0.52 ? (lit > 0.52 ? "#dadde4" : "#565a63") : "#0c0c11";
      brush.set("rimFine", col, random(0.45, 0.95));
      brush.line(gx, gy, gx + random(-2.2, 2.2), gy + random(-1.6, 1.6));
    }

    // Thick carved granite top lip & deep interior hollow
    washShape(ellipsePts(MX, MY, MRX, MRY, 0, 36), "#3c4049", 255, 0.25);
    fillShape(ellipsePts(MX + 24, MY - 6, MRX * 0.9, MRY * 0.85, 0, 32), "#6e747e", 175, 0.07, 0.25);
    const IRX = MRX * 0.78, IRY = MRY * 0.72;
    washShape(ellipsePts(MX, MY + 4, IRX, IRY, 0, 32), "#111116", 255, 0.25);
    washShape(ellipsePts(MX - 22, MY + 10, IRX * 0.84, IRY * 0.78, 0, 28), "#22242c", 215, 0.25);

    // =========================================================================
    // LAYER 4: GLISTENING FIERY CRIMSON SAMBAL BELACAN (SURGICAL COLOR POP!)
    // =========================================================================
    washShape(ellipsePts(MX + 4, MY + 20, IRX * 0.84, IRY * 0.66, -3, 28), SAMBAL_DEEP, 255, 0.35);
    fillShape(ellipsePts(MX + 10, MY + 16, IRX * 0.74, IRY * 0.56, -4, 24), SAMBAL_RED, 242, 0.12, 0.35);
    fillShape(ellipsePts(MX + 26, MY + 10, IRX * 0.48, IRY * 0.34, -8, 20), SAMBAL_GLOW, 215, 0.14, 0.35);

    // Chili seeds, coarse pounded texture & wet specular glints
    for (let i = 0; i < 65; i++) {
      const a = random(360), rad = sqrt(random());
      const sx = MX + 6 + cos(a) * IRX * 0.72 * rad;
      const sy = MY + 18 + sin(a) * IRY * 0.52 * rad;
      const r = random();
      if (r < 0.34) {
        washShape(ellipsePts(sx, sy, 3.8, 2.2, random(180), 8), "#f5d77a", 245, 0.2);
      } else if (r < 0.72) {
        brush.set("rimFine", r < 0.52 ? SAMBAL_GLOW : SAMBAL_DEEP, random(1.1, 2.1));
        brush.line(sx, sy, sx + random(-5, 5), sy + random(-3, 3));
      } else {
        brush.set("rimFine", "#ffeae4", 1.1);
        brush.line(sx, sy, sx + 3.5, sy - 1);
      }
    }

    // =========================================================================
    // LAYER 5: ANGLED GRANITE PESTLE (ANAK LESUNG) WITH RAZOR-SLEEK WHITE RIM!
    // =========================================================================
    push();
    translate(MX + 34, MY + 4);
    rotate(-36);

    const pestlePts = [
      [-48, 36], [-54, -18], [-44, -165], [-36, -345], [-46, -425],
      [-26, -462], [0, -472], [28, -462], [46, -425], [36, -345],
      [44, -165], [54, -18], [48, 36], [24, 56], [-24, 56]
    ];
    washShape(pestlePts, "#181820", 255, 0.3);
    fillShape([
      [-12, 42], [46, 32], [50, -25], [40, -170], [34, -345], [42, -425], [14, -465], [-16, -445], [-12, -180]
    ], "#42464f", 232, 0.08, 0.3);
    fillShape([
      [10, 26], [46, 18], [40, -165], [34, -345], [44, -424], [18, -464], [4, -420], [10, -160]
    ], "#878d98", 215, 0.07, 0.3);

    // Subtle speckled granite flecks on pestle
    brush.noFill();
    brush.noWash();
    for (let i = 0; i < 165; i++) {
      const py = random(-452, 22), px = random(-38, 38);
      const col = px > 8 ? random(["#d4d8df", "#14141a"]) : random(["#4a4e57", "#0b0b0f"]);
      brush.set("rimFine", col, random(0.45, 0.85));
      brush.line(px, py, px + random(-1.8, 1.8), py + random(-1.8, 1.8));
    }

    // Fiery sambal belacan clinging to the pounding pestle end
    fillShape([[-46, 22], [-18, 4], [12, 16], [42, 4], [46, 36], [22, 56], [-24, 56]], SAMBAL_RED, 242, 0.12, 0.4);
    washShape([[-12, 34], [24, 24], [32, 44], [0, 50]], SAMBAL_GLOW, 215, 0.4);
    washShape(ellipsePts(10, 34, 3.8, 2.2, 20, 8), "#f5d77a", 248);
    washShape(ellipsePts(-14, 40, 3.2, 2.0, -15, 8), "#f5d77a", 245);

    // RAZOR-SLEEK BLOWN-OUT PURE-WHITE STUDIO KEY-LIGHT RIM (NO GRAINY SALT DOTS!)
    // Soft translucent glow sheath right behind rim
    washShape([[16, -470], [42, -456], [52, -422], [44, -342], [48, -165], [56, -24], [38, -24], [30, -165], [26, -345], [32, -422], [6, -464]], "#ffffff", 48, 0.3);
    brush.noFill();
    brush.noWash();
    const pestleRim = [[8, -470], [30, -458], [46, -424], [37, -345], [44, -168], [52, -22]];
    brush.set("rimGloss", "#ffffff", 1.85);
    brush.spline(pestleRim, 0.4);
    brush.set("rimFine", "#ffffff", 2.0);
    brush.spline([[14, -468], [34, -454], [46, -422], [38, -344]], 0.38);
    brush.set("rimFine", "#d8dce2", 1.0);
    brush.spline([[4, -448], [26, -420], [25, -335], [31, -168], [37, -28]], 0.45);
    pop();

    // RAZOR-SLEEK PURE-WHITE STUDIO KEY-LIGHT SLASHING ACROSS THE RIGHT GRANITE MORTAR RIM!
    const lipRim = [];
    for (let a = -62; a <= 30; a += 6) lipRim.push([MX + cos(a) * (MRX + 1.5), MY + sin(a) * (MRY + 1.5)]);
    // Subtle soft key-light glow cushion along hot mortar shoulder
    washShape(ellipsePts(MX + MRX * 0.78, MY - MRY * 0.25, 65, 34, 24, 18), "#ffffff", 34, 0.4);
    brush.noFill();
    brush.noWash();
    brush.set("rimGloss", "#ffffff", 1.9);
    brush.spline(lipRim, 0.45);
    brush.set("rimFine", "#ffffff", 1.9);
    brush.spline(lipRim.slice(2, 12), 0.4);
    brush.set("rimFine", "#dcdfe6", 1.1);
    brush.spline([
      [MX + MRX - 2, MY + 18], [MX + MRX * 0.94, MY + 92],
      [MX + MRX * 0.83, MY + 188], [MX + MRX * 0.69, MY + 266]
    ], 0.45);

    // =========================================================================
    // LAYER 6: ELECTRIC FOREGROUND STILL-LIFE POPS (CILI PADI & LIMAU KASTURI)
    // =========================================================================
    drawLimauKasturi(838, 962, 62, 46, -14);
    drawLimauKasturi(946, 916, 48, 38, 22);

    drawCiliPadi(278, 956, 16, 118);
    drawCiliPadi(364, 1026, -11, 108);
    drawCiliPadi(716, 1022, -26, 98);

    // Toasted brown belacan block resting on shadowed left corner
    washShape([[215, 868], [268, 856], [284, 886], [232, 902]], "#573b2b", 245, 0.08);
    washShape([[215, 868], [232, 902], [230, 924], [212, 892]], "#2d1d16", 250, 0.08);
    brush.set("rimFine", "#c9a892", 0.85);
    brush.line(216, 868, 268, 856);

    // Sparkling airborne droplets of lime juice & fiery sambal catching the studio spotlight
    const drops = [
      [786, 515, 5.5, LIME_PULP], [824, 560, 4.2, LIME_NEON], [860, 472, 3.8, "#ffffff"],
      [432, 548, 4.8, SAMBAL_GLOW], [408, 594, 3.6, SAMBAL_RED], [742, 456, 4.4, "#ffffff"]
    ];
    for (const [dx, dy, dr, col] of drops) {
      washShape(ellipsePts(dx, dy, dr, dr * 1.25, -20, 10), col, 240, 0.4);
      washShape(ellipsePts(dx + dr * 0.25, dy - dr * 0.25, dr * 0.38, dr * 0.38, 0, 8), "#ffffff", 255);
    }

    // Cold reflection curve across dark counter far below (echoing ref 012.js)
    brush.noFill();
    brush.noWash();
    brush.set("rimFine", "#323240", 1.4);
    brush.spline([[340, 1140], [600, 1122], [860, 1140]], 0.55);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
