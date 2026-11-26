(function () {
  // Scene 079 — Drifting Into Clouds on the Genting Cable Car
  // Style: Pearlescent Highland-Cloud & Wave-Field Mist (wet mist veils + jewel-bright gondola)

  const GROUND = "#ECEFE9";
  const CRIMSON = "#D93232";
  const CRIMSON_DARK = "#9E1E22";
  const SUN_YELLOW = "#F4C430";
  const YELLOW_LIGHT = "#FFE169";
  const FOREST = "#355E4B";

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

  function drawShape(pts, curv = 0.45) {
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
  }

  function washPoly(pts, col, alpha = 255, curv = 0) {
    resetBrush();
    brush.wash(col, alpha);
    drawShape(pts, curv);
    brush.noWash();
  }

  function makeBand(yTop, yBot, ampTop, ampBot, seedOff, steps = 22) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = lerp(-80, 1280, t);
      const n = (noise(t * 2.5 + seedOff, yTop * 0.005) - 0.5) * 2;
      pts.push([x, yTop + n * ampTop]);
    }
    for (let i = steps; i >= 0; i--) {
      const t = i / steps;
      const x = lerp(-80, 1280, t);
      const n = (noise(t * 2.5 + seedOff + 14.3, yBot * 0.005) - 0.5) * 2;
      pts.push([x, yBot + n * ampBot]);
    }
    return pts;
  }

  function cableY(x, offset = 0) {
    const t = (x + 40) / 1280;
    return lerp(728, 178, t) + 28 * sin(t * 180) + offset;
  }

  function paintHighlandCloudVeils() {
    resetBrush();
    // Luminous pearlescent highland fog bands inspired by ref 065.js
    const cloudBands = [
      { y1: -50, y2: 205, a1: 22, a2: 34, col: "#C3D0D6", op: 78, bleed: 0.72, s: 1.2 },
      { y1: 80, y2: 310, a1: 26, a2: 36, col: "#E3E9E7", op: 84, bleed: 0.76, s: 2.8 },
      { y1: 190, y2: 430, a1: 28, a2: 38, col: "#F4F7F4", op: 95, bleed: 0.80, s: 4.4 },
      { y1: 310, y2: 535, a1: 24, a2: 30, col: "#BACCC7", op: 68, bleed: 0.75, s: 6.1 },
      { y1: 420, y2: 645, a1: 22, a2: 26, col: "#D4DFDD", op: 74, bleed: 0.78, s: 7.9 },
      { y1: 530, y2: 745, a1: 20, a2: 26, col: "#EEF3EF", op: 90, bleed: 0.82, s: 9.5 },
      { y1: 635, y2: 845, a1: 22, a2: 28, col: "#B2C5C0", op: 66, bleed: 0.74, s: 11.2 },
    ];

    for (const v of cloudBands) {
      brush.fill(v.col, v.op);
      brush.fillBleed(v.bleed, "out");
      brush.fillTexture(0.72, 0.06);
      drawShape(makeBand(v.y1, v.y2, v.a1, v.a2, v.s), 0.55);
    }

    // Soft radiant highland sun breaking subtly through upper-right cloud bank!
    brush.fill("#FAFDF8", 115);
    brush.fillBleed(0.75, "out");
    brush.circle(960, 145, 220, 0.35);
    brush.noFill();

    // Subtle wave-field mist currents sweeping horizontally across the cool mountain sky
    brush.field("waves");
    brush.set("2H", "#B4C3C8", 0.42);
    for (let i = 0; i < 26; i++) {
      brush.flowLine(random(-40, 980), random(40, 680), random(140, 320), random(-4, 4));
    }
    brush.set("spray", "#F9FBF8", 0.55);
    for (let i = 0; i < 42; i++) {
      const mx = random(40, 1160);
      const my = random(60, 740);
      brush.line(mx, my, mx + random(35, 115), my + random(-5, 5));
    }
    brush.noField();
    brush.noStroke();
  }

  function paintMistyRainforestValley() {
    // Deep plunging Titiwangsa ancient rainforest slopes dissolving smoothly into mountain mist (zero isolated floating lines!)
    const ridges = [
      {
        col: "#6A8296",
        op: 58,
        bleed: 0.65,
        pts: [
          [-40, 718], [180, 682], [395, 736], [625, 675], [860, 710], [1080, 646], [1240, 680],
          [1240, 1240], [-40, 1240],
        ],
      },
      {
        col: "#476D5D",
        op: 78,
        bleed: 0.58,
        pts: [
          [-40, 816], [165, 772], [348, 820], [568, 766], [785, 812], [1015, 754], [1240, 790],
          [1240, 1240], [-40, 1240],
        ],
      },
      {
        col: FOREST,
        op: 102,
        bleed: 0.52,
        pts: [
          [-40, 908], [140, 864], [295, 920], [492, 874], [685, 926], [895, 880], [1110, 932], [1240, 902],
          [1240, 1240], [-40, 1240],
        ],
      },
      {
        col: "#224034",
        op: 118,
        bleed: 0.45,
        pts: [
          [-40, 1035], [220, 988], [460, 1046], [730, 996], [990, 1044], [1240, 1012],
          [1240, 1240], [-40, 1240],
        ],
      },
    ];

    resetBrush();
    for (const r of ridges) {
      brush.fill(r.col, r.op);
      brush.fillBleed(r.bleed, "out");
      brush.fillTexture(0.78, 0.09);
      drawShape(r.pts, 0.35);
    }

    // Lush deep misty rainforest treetop tufts nestled purely inside the lower canopy
    for (let i = 0; i < 18; i++) {
      const tx = lerp(30, 1170, i / 17) + random(-24, 24);
      const ty = random(1045, 1175);
      brush.fill(i % 2 === 0 ? "#1D382D" : "#2D5242", 82);
      brush.fillBleed(0.45, "out");
      brush.circle(tx, ty, random(36, 68), 0.35);
    }
    brush.noFill();

    // Silky luminous pearl valley cloud ribbons weaving softly between the green ridges
    brush.fill("#F0F4F0", 112);
    brush.fillBleed(0.78, "out");
    brush.fillTexture(0.62, 0.05);
    drawShape(makeBand(772, 892, 24, 28, 22.4), 0.6);
    brush.fill("#E6EDEB", 88);
    brush.fillBleed(0.75, "out");
    drawShape(makeBand(942, 1032, 20, 24, 28.9), 0.6);
    brush.noFill();
  }

  function paintGhostlyPylonAndFarGondola() {
    const px = 932;
    const topY = cableY(px, 12);
    const botY = 935;

    resetBrush();
    brush.fill("#7E919B", 38);
    brush.fillBleed(0.45, "out");
    drawShape([[px - 14, topY + 20], [px + 14, topY + 20], [px + 54, botY], [px - 54, botY]], 0.1);
    brush.noFill();

    brush.set("2H", "#647680", 0.88);
    brush.line(px - 12, topY + 8, px - 52, botY);
    brush.line(px + 12, topY + 8, px + 52, botY);
    brush.set("2H", "#7A8C96", 0.54);
    const bays = 12;
    for (let i = 0; i < bays; i++) {
      const t0 = i / bays, t1 = (i + 1) / bays;
      const y0 = lerp(topY + 14, botY, t0), y1 = lerp(topY + 14, botY, t1);
      const w0 = lerp(12, 52, t0), w1 = lerp(12, 52, t1);
      brush.line(px - w0, y0, px + w1, y1);
      brush.line(px + w0, y0, px - w1, y1);
      brush.line(px - w0, y0, px + w0, y0);
    }

    brush.set("HB", "#5A6C76", 1.15);
    brush.line(px - 72, topY + 16, px + 72, topY + 16);
    brush.line(px - 54, topY + 26, px + 54, topY + 26);
    brush.line(px - 72, topY + 16, px - 46, topY + 46);
    brush.line(px + 72, topY + 16, px + 46, topY + 46);
    brush.set("2H", "#52626B", 0.65);
    for (const dx of [-64, -50, 50, 64]) brush.circle(px + dx, topY + 11, 5.5, 0.1);
    brush.noStroke();

    // Distant second Genting Skyway gondola disappearing ahead into the white clouds!
    const fx = 776, fy = cableY(fx, 0);
    brush.set("2H", "#586870", 0.55);
    brush.line(fx, fy, fx, fy + 26);
    washPoly([[fx - 20, fy + 26], [fx + 20, fy + 26], [fx + 22, fy + 44], [fx - 22, fy + 44]], "#F0CF68", 155);
    washPoly([[fx - 22, fy + 44], [fx + 22, fy + 44], [fx + 19, fy + 62], [fx - 19, fy + 62]], "#D96662", 150);
    washPoly([[fx - 15, fy + 30], [fx + 15, fy + 30], [fx + 15, fy + 42], [fx - 15, fy + 42]], "#7E94A0", 135);

    // Radiant pearl highland cloud bank engulfing the upper pylon & far gondola!
    brush.fill("#F4F7F4", 128);
    brush.fillBleed(0.76, "out");
    brush.fillTexture(0.6, 0.05);
    drawShape([[635, 205], [1260, 168], [1260, 588], [960, 612], [720, 522], [628, 360]], 0.6);
    brush.noFill();
  }

  function paintSteelCables() {
    const ptsMain = [], ptsSub = [], ptsBack = [];
    for (let x = -40; x <= 1240; x += 28) {
      ptsMain.push([x, cableY(x, 0)]);
      ptsSub.push([x, cableY(x, -11)]);
      ptsBack.push([x, cableY(x, 42)]);
    }

    resetBrush();
    brush.set("2B", "#52636C", 0.85);
    brush.spline(ptsBack, 0.25);

    brush.set("rotring", "#1D252A", 1.78);
    brush.spline(ptsMain, 0.25);
    brush.set("2B", "#344048", 1.15);
    brush.spline(ptsSub, 0.25);
    brush.set("2H", "#DCE5E8", 0.45);
    brush.spline(ptsMain.map((p) => [p[0], p[1] - 2.2]), 0.25);
    brush.noStroke();
  }

  function paintHeroGentingGondola() {
    const gx = 442;
    const cyCable = cableY(gx, 0);
    const roofY = cyCable + 96;

    // 1. Overhead mechanical cable grip & angled steel hanger arm
    washPoly([[gx - 42, cyCable - 2], [gx + 44, cyCable - 38], [gx + 48, cyCable - 22], [gx - 38, cyCable + 14]], "#2B353C", 254);
    for (const dx of [-28, -10, 12, 30]) {
      const wx = gx + dx, wy = cableY(wx, -3);
      resetBrush();
      brush.wash("#192026", 255);
      brush.circle(wx, wy, 7, 0.08);
      brush.wash("#8C9AA2", 255);
      brush.circle(wx, wy, 3, 0.08);
      brush.noWash();
    }

    resetBrush();
    brush.set("rotring", "#1B2329", 3.6);
    brush.spline([[gx + 4, cyCable - 4], [gx - 18, cyCable + 38], [gx - 4, roofY + 2]], 0.35);
    brush.set("rotring", "#63727B", 1.6);
    brush.spline([[gx + 2, cyCable - 4], [gx - 20, cyCable + 38], [gx - 6, roofY + 2]], 0.35);
    brush.noStroke();

    washPoly([[gx - 60, roofY - 12], [gx + 60, roofY - 12], [gx + 70, roofY + 6], [gx - 70, roofY + 6]], "#343F47", 254);

    // 2. Jewel-bright 1990s Genting Skyway gondola cabin (sunshine-yellow upper + crimson lower!)
    const upperBody = [
      [gx - 108, roofY + 4], [gx + 108, roofY + 4],
      [gx + 126, roofY + 26], [gx + 128, roofY + 124],
      [gx - 128, roofY + 124], [gx - 126, roofY + 26],
    ];
    washPoly(upperBody, SUN_YELLOW, 255, 0.08);
    washPoly([[gx - 104, roofY + 6], [gx + 52, roofY + 6], [gx + 36, roofY + 24], [gx - 118, roofY + 24]], YELLOW_LIGHT, 215);
    washPoly([[gx + 82, roofY + 6], [gx + 108, roofY + 6], [gx + 128, roofY + 26], [gx + 128, roofY + 124], [gx + 92, roofY + 124]], "#D69E18", 165);

    washPoly([[gx - 128, roofY + 122], [gx + 128, roofY + 122], [gx + 128, roofY + 134], [gx - 128, roofY + 134]], "#FAF8F2", 255);

    const lowerBody = [
      [gx - 128, roofY + 134], [gx + 128, roofY + 134],
      [gx + 118, roofY + 218], [gx + 96, roofY + 234],
      [gx - 96, roofY + 234], [gx - 118, roofY + 218],
    ];
    washPoly(lowerBody, CRIMSON, 255, 0.08);
    washPoly([[gx + 82, roofY + 134], [gx + 128, roofY + 134], [gx + 118, roofY + 218], [gx + 96, roofY + 234], [gx + 68, roofY + 234]], CRIMSON_DARK, 190);
    washPoly([[gx - 98, roofY + 224], [gx + 98, roofY + 224], [gx + 92, roofY + 238], [gx - 92, roofY + 238]], "#283036", 255);

    // Subtle organic watercolour glow on the vibrant primary panels
    resetBrush();
    brush.fill("#E8342E", 95);
    brush.fillBleed(0.08, "in");
    brush.fillTexture(0.28, 0.15);
    drawShape(lowerBody, 0.06);
    brush.fill("#F8CC36", 85);
    brush.fillBleed(0.08, "in");
    drawShape([[gx - 122, roofY + 14], [gx + 122, roofY + 14], [gx + 126, roofY + 120], [gx - 126, roofY + 120]], 0.06);
    brush.noFill();

    // 3. Chilly beaded Perspex windows + warm interior glow + excited kids pressing hands on glass!
    const windows = [
      [gx - 114, roofY + 26, gx - 58, roofY + 114],
      [gx - 48, roofY + 26, gx + 48, roofY + 114],
      [gx + 58, roofY + 26, gx + 114, roofY + 114],
    ];
    for (const [wx0, wy0, wx1, wy1] of windows) {
      washPoly([[wx0 - 4, wy0 - 4], [wx1 + 4, wy0 - 4], [wx1 + 4, wy1 + 4], [wx0 - 4, wy1 + 4]], "#232B32", 252);
      washPoly([[wx0, wy0], [wx1, wy0], [wx1, wy1], [wx0, wy1]], "#5A778A", 248);
      // Warm cozy cabin interior ceiling glow contrasting gently with cool highland fog
      washPoly([[wx0 + 2, wy0 + 2], [wx1 - 2, wy0 + 2], [wx1 - 2, wy0 + 26], [wx0 + 2, wy0 + 26]], "#A8A58E", 105);
      // Diagonal glowing mist reflection across Perspex
      washPoly([[wx0, wy0], [lerp(wx0, wx1, 0.65), wy0], [lerp(wx0, wx1, 0.25), wy1], [wx0, wy1]], "#D4E4EA", 165);
      washPoly([[wx0 + 4, wy1 - 36], [wx1 - 4, wy1 - 36], [wx1 - 4, wy1], [wx0 + 4, wy1]], "#3B4B58", 165);
    }

    // Interior horizontal stainless grab bar across center window
    brush.set("rotring", "#8E9EA6", 0.65);
    brush.line(gx - 46, roofY + 102, gx + 46, roofY + 102);

    // Excited Malaysian kids pressing faces & hands against the cool Perspex window
    washPoly([[gx - 38, roofY + 86], [gx - 8, roofY + 86], [gx - 4, roofY + 114], [gx - 42, roofY + 114]], "#222A33", 238);
    resetBrush();
    brush.wash("#1C242C", 242);
    brush.circle(gx - 22, roofY + 72, 13, 0.1);
    washPoly([[gx + 4, roofY + 88], [gx + 34, roofY + 88], [gx + 38, roofY + 114], [gx, roofY + 114]], "#28323D", 238);
    brush.wash("#1C242C", 242);
    brush.circle(gx + 19, roofY + 75, 11.5, 0.1);
    // Warm tiny hands pressed eagerly onto glass!
    brush.wash("#E0AE86", 205);
    brush.circle(gx - 4, roofY + 92, 5.2, 0.18);
    brush.circle(gx + 35, roofY + 90, 4.8, 0.18);
    // Parent silhouette smiling gently beside them in left window
    brush.wash("#26333D", 200);
    brush.circle(gx - 84, roofY + 62, 14, 0.1);
    washPoly([[gx - 102, roofY + 78], [gx - 68, roofY + 78], [gx - 64, roofY + 114], [gx - 106, roofY + 114]], "#26333D", 200);
    brush.noWash();

    // Crisp mechanical cabin seams & glossy white specular slashes on Perspex
    resetBrush();
    brush.set("rotring", "#1E2428", 1.28);
    drawShape(upperBody, 0.08);
    drawShape(lowerBody, 0.08);
    brush.set("rotring", "#333A40", 0.65);
    brush.line(gx, roofY + 118, gx, roofY + 232);
    // Retro cabin number plate badge on lower crimson panel (pure vector stripes, zero text())
    washPoly([[gx - 24, roofY + 158], [gx + 24, roofY + 158], [gx + 24, roofY + 180], [gx - 24, roofY + 180]], "#FAF7EE", 235);
    brush.set("rotring", "#1E2428", 0.9);
    brush.line(gx - 12, roofY + 169, gx - 4, roofY + 169);
    brush.line(gx + 4, roofY + 164, gx + 12, roofY + 164);
    brush.line(gx + 12, roofY + 164, gx + 6, roofY + 175);

    brush.set("2H", "#FFFFFF", 0.68);
    brush.line(gx - 106, roofY + 34, gx - 84, roofY + 56);
    brush.line(gx - 38, roofY + 34, gx - 10, roofY + 62);
    brush.line(gx + 66, roofY + 34, gx + 92, roofY + 58);
    brush.noStroke();

    // 4. Translucent milky highland cloud bank softly embracing the gondola's leading nose!
    brush.fill("#F5F8F5", 76);
    brush.fillBleed(0.76, "out");
    brush.fillTexture(0.55, 0.04);
    drawShape(
      [[gx + 54, roofY + 68], [gx + 265, roofY + 34], [gx + 390, roofY + 98], [gx + 245, roofY + 182], [gx + 65, roofY + 168]],
      0.65
    );
    brush.noFill();
    brush.set("spray", "#F9FBF9", 0.44);
    for (let i = 0; i < 28; i++) {
      const sx = random(gx + 8, gx + 310);
      const sy = random(roofY + 18, roofY + 225);
      brush.line(sx, sy, sx + random(14, 46), sy + random(-4, 4));
    }
    brush.noStroke();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(7965);
    noiseSeed(7965);
    background(GROUND);
    resetBrush();

    paintHighlandCloudVeils();
    paintMistyRainforestValley();
    paintGhostlyPylonAndFarGondola();
    paintSteelCables();
    paintHeroGentingGondola();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
