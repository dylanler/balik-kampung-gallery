(function () {
  // Scene 010: Sunday Morning Tamu in Sabah (Tamu Pagi di Sabah)
  // Style: Monumental Harvest Fresco Mural (Ref 005) — Crisp Rivera Fresco Edition

  const CH = "#2A2320";
  const WALL = "#E3CFA6";
  const SKY_BLUE = "#4E6B8A";
  const SKY_MID = "#7F99B2";
  const SKY_GOLD = "#F2E2BE";
  const MTN_DARK = "#364C68";
  const MTN_MID = "#5E7998";
  const MTN_SUN = "#EBB986";
  const TARP_BLUE = "#3B6088";
  const TARP_ORANGE = "#D98E32";
  const SIRUNG = "#E8BC58";
  const TARAP = "#3E7A48";
  const TARAP_L = "#69A360";
  const TARAP_D = "#214928";
  const BAMBANGAN = "#925630";
  const BAMBANGAN_L = "#C27E4C";
  const RICE_RED = "#B8493A";
  const RICE_DARK = "#73251D";
  const RATTAN = "#CC9B56";
  const RATTAN_D = "#8C602E";
  const SKIN = "#AB7248";
  const SKIN_D = "#6E4326";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    // Crisp Rivera fresco charcoal brush calibrated cleanly for 1200x1200!
    brush.add("frescoCharcoal", {
      type: "default",
      weight: 4.8,
      scatter: 0.45,
      sharpness: 0.72,
      grain: 2.2,
      opacity: 238,
      spacing: 0.42,
      pressure: [0.65, 1.12, 0.65],
      noise: 0.25,
    });
  }

  function resetBrush() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noField();
  }

  function shapePts(pts, curv = 0) {
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
  }

  function solid(pts, col, alpha = 255, curv = 0) {
    resetBrush();
    brush.wash(col, alpha);
    shapePts(pts, curv);
    brush.noWash();
  }

  function tint(pts, col, alpha = 65, curv = 0) {
    resetBrush();
    brush.fill(col, alpha);
    brush.fillBleed(0.08, "in");
    brush.fillTexture(0.55, 0.3);
    shapePts(pts, curv);
    brush.noFill();
  }

  function hatchIn(pts, dist, ang, col = CH, w = 0.72, curv = 0) {
    resetBrush();
    brush.hatchStyle("2B", col, w);
    brush.hatch(dist, ang, { rand: 0.1 });
    shapePts(pts, curv);
    brush.noHatch();
  }

  function contour(pts, w = 1.1, curv = 0, col = CH) {
    resetBrush();
    brush.set("frescoCharcoal", col, w);
    shapePts(pts, curv);
    brush.noStroke();
  }

  function ellipsePts(cx, cy, rx, ry, n = 24, rot = 0) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (360 / n) * i;
      const x = rx * cos(a), y = ry * sin(a);
      pts.push([cx + x * cos(rot) - y * sin(rot), cy + x * sin(rot) + y * cos(rot)]);
    }
    return pts;
  }

  function drawMountKinabaluHeader() {
    background(WALL);

    // Stratified Bornean dawn sky bands (smooth fresco wash)
    solid([[-10, -10], [1210, -10], [1210, 175], [-10, 175]], SKY_BLUE, 255);
    solid([[-10, 145], [1210, 145], [1210, 290], [-10, 290]], SKY_MID, 225);
    solid([[-10, 250], [1210, 250], [1210, 460], [-10, 460]], SKY_GOLD, 240);

    // Warm rising morning sun medallion glowing above Mount Kinabalu!
    resetBrush();
    brush.wash("#D97A3C", 255);
    brush.circle(972, 126, 78, 0);
    brush.wash("#F2C462", 255);
    brush.circle(972, 126, 56, 0);
    brush.noWash();
    brush.set("frescoCharcoal", CH, 0.95);
    brush.circle(972, 126, 78, 0);

    // ===== ICONIC JAGGED GRANITE CREST OF MOUNT KINABALU =====
    // Unmistakable Low's Peak, St. John's Peak, Donkey's Ears & sweeping granite massif!
    const kinabalu = [
      [-10, 435], [115, 342], [230, 286], [326, 224], [386, 166],
      [414, 130], [442, 162], [486, 112], [526, 86],  [560, 126],
      [602, 74],  [642, 114], [678, 86],  [724, 138], [786, 148],
      [842, 186], [928, 246], [1052, 306], [1210, 365], [1210, 455], [-10, 455],
    ];
    solid(kinabalu, MTN_DARK, 255, 0.04);

    // Sculptural diagonal sunlit eastern granite ridges (catching pink-gold sunrise!)
    const ridge1 = [[602, 74], [642, 114], [678, 86], [724, 138], [786, 148], [842, 186], [928, 246], [772, 382], [568, 382]];
    const ridge2 = [[486, 112], [526, 86], [560, 126], [595, 290], [492, 365], [452, 260]];
    const ridge3 = [[386, 166], [414, 130], [442, 162], [468, 265], [372, 358]];
    solid(ridge1, MTN_SUN, 238, 0.04);
    solid(ridge2, "#DDA87C", 220, 0.04);
    solid(ridge3, "#C69B78", 185, 0.04);

    // Shaded cool indigo western slopes carved with fine directional hatching
    const westSlope = [[115, 342], [326, 224], [386, 166], [372, 368], [115, 396]];
    solid(westSlope, MTN_MID, 195, 0.04);
    hatchIn(westSlope, 11, 64, CH, 0.72);
    // Crisp geological ridge lines down Kinabalu's granite face!
    resetBrush();
    brush.set("frescoCharcoal", CH, 0.8);
    brush.spline([[602, 74], [585, 196], [568, 355]], 0.25);
    brush.spline([[526, 86], [492, 210], [465, 345]], 0.25);
    brush.spline([[678, 86], [720, 212], [768, 355]], 0.25);
    contour(kinabalu, 1.35, 0.04);

    // Pearlescent morning highland mist band drifting across foothills
    const mist = [
      [-10, 386], [180, 350], [360, 376], [550, 338], [750, 370],
      [970, 334], [1210, 366], [1210, 448], [-10, 448],
    ];
    solid(mist, "#F4E9D2", 242, 0.45);
    contour(mist, 0.72, 0.45, "#786C5C");

    // Lush emerald Sabah valley foothills
    const hills = [
      [-10, 428], [185, 392], [412, 432], [648, 386], [898, 428],
      [1120, 390], [1210, 405], [1210, 515], [-10, 515],
    ];
    solid(hills, "#3E6848", 255, 0.25);
    hatchIn(hills, 16, 75, CH, 0.68, 0.25);
    contour(hills, 1.05, 0.25);

    // Graceful tropical coconut palms framing both sides of the highland ridge
    const drawPalm = (px, py, s) => {
      resetBrush();
      brush.set("frescoCharcoal", "#4A311F", 1.5 * s);
      brush.spline([[px, py + 112 * s], [px - 10 * s, py + 54 * s], [px, py]], 0.5);
      for (const ang of [-162, -126, -82, -36, 8, 34]) {
        const fx = px + cos(ang) * 76 * s;
        const fy = py + sin(ang) * 46 * s + 22 * s;
        brush.set("frescoCharcoal", TARAP_D, 1.15 * s);
        brush.spline([[px, py], [lerp(px, fx, 0.5), lerp(py, fy, 0.35) - 14 * s], [fx, fy]], 0.6);
      }
    };
    drawPalm(96, 382, 1.05);
    drawPalm(1106, 372, 1.12);
  }

  function drawTamuCanopiesAndSirungStallholders() {
    solid([[-10, 492], [1210, 492], [1210, 1210], [-10, 1210]], WALL, 255);
    tint([[0, 492], [1200, 492], [1200, 1200], [0, 1200]], "#C6A470", 72);

    // Bold rhythmic cobalt-blue & tangerine Sabahan tamu market tarps!
    const tarps = [
      { pts: [[14, 520], [358, 486], [398, 586], [0, 612]], col: TARP_BLUE, shade: "#25405C" },
      { pts: [[374, 484], [786, 484], [818, 580], [342, 580]], col: TARP_ORANGE, shade: "#A8621E" },
      { pts: [[804, 486], [1186, 520], [1206, 614], [784, 584]], col: TARP_BLUE, shade: "#25405C" },
    ];
    for (const t of tarps) {
      solid(t.pts, t.col, 255);
      const val = [t.pts[3], t.pts[2], [t.pts[2][0], t.pts[2][1] + 22], [t.pts[3][0], t.pts[3][1] + 22]];
      solid(val, t.shade, 255);
      hatchIn(val, 8, 60, CH, 0.68);
      contour(t.pts, 1.25);
      contour(val, 1.0);
    }

    // Crisp bamboo canopy support poles
    for (const px of [54, 355, 798, 1146]) {
      solid([[px - 6, 586], [px + 6, 586], [px + 7, 810], [px - 7, 810]], "#8C643A", 255);
      contour([[px - 6, 586], [px + 6, 586], [px + 7, 810], [px - 7, 810]], 0.8);
    }

    // Dignified Kadazandusun & Bajau stallholders wearing woven conical SIRUNG sun hats!
    const vendors = [
      { x: 205, y: 690, robe: "#2D364A", trim: "#E2A438", s: 1.02 },
      { x: 478, y: 676, robe: "#9E3630", trim: "#F4CE6A", s: 1.06 },
      { x: 696, y: 678, robe: "#284E3E", trim: "#E6B44C", s: 1.04 },
      { x: 966, y: 690, robe: "#2A2E3C", trim: "#CC4B3C", s: 1.02 },
    ];
    for (const v of vendors) {
      const s = v.s;
      const torso = [
        [v.x - 84 * s, v.y + 135 * s], [v.x - 72 * s, v.y + 15 * s],
        [v.x - 36 * s, v.y - 12 * s], [v.x + 36 * s, v.y - 12 * s],
        [v.x + 72 * s, v.y + 15 * s], [v.x + 84 * s, v.y + 135 * s],
      ];
      solid(torso, v.robe, 255, 0.25);
      // Traditional gold-embroidered vertical Bornean dress trim!
      solid([[v.x - 14 * s, v.y - 6 * s], [v.x + 14 * s, v.y - 6 * s], [v.x + 16 * s, v.y + 130 * s], [v.x - 16 * s, v.y + 130 * s]], v.trim, 255);
      hatchIn([[v.x + 18 * s, v.y - 6 * s], [v.x + 72 * s, v.y + 15 * s], [v.x + 84 * s, v.y + 135 * s], [v.x + 18 * s, v.y + 135 * s]], 10, 55, CH, 0.72);
      contour(torso, 1.2, 0.25);

      // Warm sculpted face peeking gently below the conical sirung brim
      const head = ellipsePts(v.x, v.y - 36 * s, 30 * s, 34 * s, 20);
      solid(head, SKIN, 255);
      solid(ellipsePts(v.x + 9 * s, v.y - 34 * s, 19 * s, 28 * s, 16), SKIN_D, 150);
      contour(head, 1.0);

      // Iconic pointed woven Sabahan SIRUNG conical hat with crisp red/black geometric weave!
      const sirung = [
        [v.x - 94 * s, v.y - 52 * s], [v.x, v.y - 134 * s], [v.x + 94 * s, v.y - 52 * s],
        [v.x + 48 * s, v.y - 40 * s], [v.x - 48 * s, v.y - 40 * s],
      ];
      solid(sirung, SIRUNG, 255, 0.06);
      const sShade = [[v.x, v.y - 134 * s], [v.x + 94 * s, v.y - 52 * s], [v.x + 48 * s, v.y - 40 * s], [v.x, v.y - 42 * s]];
      solid(sShade, "#BC8732", 205);
      hatchIn(sShade, 8, 45, CH, 0.65);
      // Crimson woven decorative stripe + radial bamboo ribs on the conical hat
      resetBrush();
      brush.set("frescoCharcoal", RICE_RED, 1.2 * s);
      brush.spline([[v.x - 62 * s, v.y - 76 * s], [v.x, v.y - 64 * s], [v.x + 62 * s, v.y - 76 * s]], 0.35);
      brush.set("2B", CH, 0.75 * s);
      brush.line(v.x, v.y - 134 * s, v.x - 52 * s, v.y - 44 * s);
      brush.line(v.x, v.y - 134 * s, v.x + 52 * s, v.y - 44 * s);
      brush.line(v.x, v.y - 134 * s, v.x, v.y - 42 * s);
      contour(sirung, 1.25, 0.06);
    }
  }

  function drawHeroSabahanHarvestBaskets() {
    // Woven mengkuang pandan ground mat
    const mat = [[-10, 822], [1210, 822], [1210, 1210], [-10, 1210]];
    solid(mat, "#D8BA80", 255);
    hatchIn(mat, 22, 24, "#9A7A48", 0.72);
    hatchIn(mat, 22, -24, "#9A7A48", 0.72);
    contour([[-10, 822], [1210, 822]], 1.3);

    const drawWakid = (cx, cy, rw, h, fillFn) => {
      solid(ellipsePts(cx + 16, cy + h * 0.56, rw * 0.92, 42, 26), CH, 120);
      solid(ellipsePts(cx, cy - h * 0.38, rw, rw * 0.3, 30), "#4A311B", 255);

      fillFn(cx, cy - h * 0.36);

      const body = [
        [cx - rw, cy - h * 0.38], [cx - rw * 0.94, cy + h * 0.16], [cx - rw * 0.7, cy + h * 0.52],
        [cx, cy + h * 0.6], [cx + rw * 0.7, cy + h * 0.52], [cx + rw * 0.94, cy + h * 0.16],
        [cx + rw, cy - h * 0.38], [cx + rw * 0.65, cy - h * 0.16], [cx, cy - h * 0.1], [cx - rw * 0.65, cy - h * 0.16],
      ];
      solid(body, RATTAN, 255, 0.25);
      const bShade = [
        [cx + rw * 0.15, cy - h * 0.12], [cx + rw, cy - h * 0.38],
        [cx + rw * 0.94, cy + h * 0.16], [cx + rw * 0.7, cy + h * 0.52], [cx + rw * 0.1, cy + h * 0.58],
      ];
      solid(bShade, RATTAN_D, 220, 0.2);
      // Crisp handwoven Bornean diagonal diamond rattan weave!
      hatchIn(body, 14, 42, "#4A3016", 0.85, 0.25);
      hatchIn(body, 14, 138, "#4A3016", 0.85, 0.25);
      hatchIn(bShade, 10, 62, CH, 0.78, 0.2);

      // Thick braided bamboo hoop rim around lip of wakid basket
      resetBrush();
      brush.set("frescoCharcoal", "#593818", 2.2);
      brush.spline([
        [cx - rw, cy - h * 0.38], [cx - rw * 0.55, cy - h * 0.16],
        [cx, cy - h * 0.1], [cx + rw * 0.55, cy - h * 0.16], [cx + rw, cy - h * 0.38],
      ], 0.45);
      contour(body, 1.35, 0.25);
    };

    // BASKET 1 (LEFT): SPIKY EMERALD SABAHAN TARAP FRUITS!
    drawWakid(266, 968, 204, 250, (bx, by) => {
      const taraps = [
        [bx - 88, by - 12, 74, 86, -14],
        [bx + 78, by - 14, 72, 84, 16],
        [bx - 4, by - 58, 86, 98, -4],
      ];
      for (const [tx, ty, rx, ry, rot] of taraps) {
        const pts = ellipsePts(tx, ty, rx, ry, 26, rot);
        solid(pts, TARAP, 255, 0.2);
        solid(ellipsePts(tx - rx * 0.25, ty - ry * 0.2, rx * 0.48, ry * 0.55, 18, rot), TARAP_L, 235, 0.2);
        const shade = ellipsePts(tx + rx * 0.26, ty + ry * 0.12, rx * 0.58, ry * 0.72, 18, rot);
        solid(shade, TARAP_D, 185, 0.2);
        // Sculptural spiky diamond skin bumps of Bornean tarap!
        hatchIn(pts, 12, 45, CH, 0.75, 0.2);
        hatchIn(pts, 12, 135, CH, 0.75, 0.2);
        contour(pts, 1.3, 0.2);
      }
    });

    // BASKET 2 (CENTER): RUSSET BAMBANGAN FRUITS & WILD PUCUK PAKU FERNS!
    drawWakid(646, 1004, 198, 238, (bx, by) => {
      for (const [fx, fy, ang] of [[bx - 126, by - 72, -40], [bx + 116, by - 78, 36], [bx - 42, by - 112, -14]]) {
        const leaf = ellipsePts(fx, fy, 70, 22, 18, ang);
        solid(leaf, TARAP, 255, 0.2);
        solid(ellipsePts(fx - 10, fy - 4, 48, 12, 14, ang), TARAP_L, 195, 0.2);
        contour(leaf, 1.0, 0.2);
      }
      const bams = [
        [bx - 78, by - 10, 62, 58], [bx + 76, by - 8, 60, 56], [bx + 2, by - 46, 68, 64],
      ];
      for (const [mx, my, rx, ry] of bams) {
        const p = ellipsePts(mx, my, rx, ry, 24);
        solid(p, BAMBANGAN, 255, 0.3);
        solid(ellipsePts(mx - 16, my - 16, rx * 0.46, ry * 0.44, 18), BAMBANGAN_L, 235, 0.3);
        const sh = ellipsePts(mx + 18, my + 12, rx * 0.56, ry * 0.62, 18);
        solid(sh, "#542C14", 180, 0.3);
        hatchIn(sh, 9, 55, CH, 0.72, 0.25);
        contour(p, 1.3, 0.3);
      }
    });

    // RIGHT FOREGROUND: BULGING BURLAP SACK OF RUBY-RED BORNEAN HILL RICE (BERAS BUKIT)!
    const sx = 1014, sy = 974;
    const riceMound = [
      [sx - 126, sy - 64], [sx - 68, sy - 148], [sx + 8, sy - 170],
      [sx + 82, sy - 142], [sx + 132, sy - 64],
    ];
    solid(riceMound, RICE_RED, 255, 0.3);
    solid([[sx + 8, sy - 170], [sx + 82, sy - 142], [sx + 132, sy - 64], [sx + 12, sy - 64]], RICE_DARK, 210, 0.2);
    hatchIn(riceMound, 10, 52, CH, 0.68, 0.25);
    contour(riceMound, 1.3, 0.3);

    const sackBody = [
      [sx - 136, sy - 64], [sx + 144, sy - 64],
      [sx + 160, sy + 186], [sx - 150, sy + 186],
    ];
    const collar = [
      [sx - 146, sy - 86], [sx + 154, sy - 86],
      [sx + 150, sy - 38], [sx - 142, sy - 38],
    ];
    solid(sackBody, "#D0B688", 255, 0.15);
    solid(collar, "#E4CFA4", 255, 0.2);
    hatchIn([[sx + 25, sy - 42], [sx + 148, sy - 42], [sx + 160, sy + 186], [sx + 25, sy + 186]], 11, 65, CH, 0.75);
    // Rustic burlap weave cross-lines on sack front
    hatchIn(sackBody, 18, 8, "#947A50", 0.5);
    contour(sackBody, 1.35, 0.15);
    contour(collar, 1.15, 0.2);

    // Subtle fresco plaster mottling veil unifying the Sabahan mural
    tint([[0, 0], [1200, 0], [1200, 1200], [0, 1200]], WALL, 20);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(1010);
    noiseSeed(1010);

    drawMountKinabaluHeader();
    drawTamuCanopiesAndSirungStallholders();
    drawHeroSabahanHarvestBaskets();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
