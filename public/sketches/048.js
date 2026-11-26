(function () {
  // 048 — Drying Laundry Dash Under Dark Clouds (Angkat Kain Sebelum Hujan)
  // Style: Embroidered Batik-Patchwork Wind Tapestry (Ref 043.js)

  const PAL = {
    skyDeep: "#1D2736",
    skyMid: "#283344",
    skySlate: "#354459",
    skyLight: "#4B5E78",
    crimson: "#E65245",
    crimsonD: "#B8362B",
    gold: "#F2C64B",
    goldD: "#C99A26",
    cream: "#F5F3EE",
    creamSh: "#C8D2DF",
    teal: "#3D7E6E",
    tealD: "#25574B",
    indigo: "#2C4C78",
    stitchGold: "#F7E29E",
    stitchCream: "#FFF9EE",
    hedge: "#224432",
    hedgeL: "#346349"
  };

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function resetState() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noMass();
    brush.noField();
    brush.noClip();
  }

  function polyShape(pts, curv) {
    brush.beginShape(curv || 0);
    for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
    brush.endShape(CLOSE);
  }

  function featherStitch(p1, p2, col, step, w) {
    resetState();
    brush.set("pen", col, w || 0.86);
    const dx = p2[0] - p1[0], dy = p2[1] - p1[1], L = Math.hypot(dx, dy);
    if (L < 8) return;
    const nx = -dy / L, ny = dx / L, n = Math.floor(L / (step || 16));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const mx = p1[0] + dx * (t0 + t1) * 0.5, my = p1[1] + dy * (t0 + t1) * 0.5;
      const bx = p1[0] + dx * t0, by = p1[1] + dy * t0;
      const side = i % 2 === 0 ? 1 : -1;
      brush.line(bx, by, mx + nx * side * 7.5, my + ny * side * 7.5);
      brush.line(mx + nx * side * 7.5, my + ny * side * 7.5, p1[0] + dx * t1, p1[1] + dy * t1);
    }
  }

  function herringboneStitch(p1, p2, col, step, w) {
    resetState();
    brush.set("pen", col, w || 0.84);
    const dx = p2[0] - p1[0], dy = p2[1] - p1[1], L = Math.hypot(dx, dy);
    if (L < 10) return;
    const nx = -dy / L, ny = dx / L, n = Math.floor(L / (step || 15));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = Math.min(1, (i + 1.25) / n);
      const ax = p1[0] + dx * t0, ay = p1[1] + dy * t0;
      const bx = p1[0] + dx * t1, by = p1[1] + dy * t1;
      brush.line(ax + nx * 5.5, ay + ny * 5.5, bx - nx * 5.5, by - ny * 5.5);
      brush.line(ax - nx * 5.5, ay - ny * 5.5, bx + nx * 5.5, by + ny * 5.5);
    }
  }

  function embroideredStar(cx, cy, r, col) {
    resetState();
    brush.set("pen", col, 0.88);
    for (let a = 0; a < 180; a += 45) brush.line(cx - cos(a) * r, cy - sin(a) * r, cx + cos(a) * r, cy + sin(a) * r);
  }

  function embroideredBatikRosette(cx, cy, r, col) {
    resetState();
    brush.set("pen", col, 0.88);
    for (let a = 0; a < 360; a += 45) {
      const px = cx + cos(a) * r, py = cy + sin(a) * r;
      brush.line(cx, cy, px, py);
      brush.circle(px, py, 3.0, 0.1);
    }
    brush.circle(cx, cy, r * 0.35, 0.1);
  }

  // Build curved billowing wind-whipped fabric banner polygon between top pins & rippling wind-blown hem!
  function billowingStrip(topL, topR, dropL, dropR, windPush, phase) {
    const pts = [topL, topR];
    // Right fluttering edge curving outward in strong pre-storm gust
    for (let i = 1; i <= 4; i++) {
      const t = i / 4;
      const gust = Math.pow(t, 1.25) * windPush + sin(t * 210 + phase) * 14;
      pts.push([topR[0] + gust, topR[1] + dropR * t]);
    }
    // Sinuous wind-rippled bottom hem!
    const botR = pts[pts.length - 1];
    const botL = [topL[0] + windPush * 0.88, topL[1] + dropL];
    for (let i = 1; i <= 3; i++) {
      const t = i / 4;
      const x = lerp(botR[0], botL[0], t);
      const y = lerp(botR[1], botL[1], t) + sin(t * 360 + phase) * 16;
      pts.push([x, y]);
    }
    pts.push(botL);
    // Left fluttering edge
    for (let i = 3; i >= 1; i--) {
      const t = i / 4;
      const gust = Math.pow(t, 1.25) * windPush * 0.88 - sin(t * 200 + phase) * 10;
      pts.push([topL[0] + gust, topL[1] + dropL * t]);
    }
    return pts;
  }

  function quiltPatch(pts, baseCol, texStyle, accentCol, stitchCol) {
    resetState();
    brush.wash(baseCol, 236);
    polyShape(pts);
    brush.noWash();

    brush.fill(baseCol, 115);
    brush.fillBleed(0.08, "out");
    brush.fillTexture(0.42, 0.32);
    polyShape(pts);
    brush.noFill();

    if (texStyle === "hatch") {
      brush.hatchStyle("pen", accentCol, 0.9);
      brush.hatch(10, 32, { rand: 0.12 });
      polyShape(pts);
      brush.noHatch();
    } else if (texStyle === "plaid") {
      brush.hatchStyle("pen", accentCol, 0.96);
      brush.hatch(16, 16, { rand: 0.05 });
      polyShape(pts);
      brush.hatch(16, 106, { rand: 0.05 });
      polyShape(pts);
      brush.noHatch();
    } else if (texStyle === "stripe") {
      brush.hatchStyle("marker", accentCol, 1.15);
      brush.hatch(18, -14, { rand: 0.06 });
      polyShape(pts);
      brush.noHatch();
    } else if (texStyle === "batik") {
      let cx = 0, cy = 0;
      for (const p of pts) { cx += p[0]; cy += p[1]; }
      cx /= pts.length; cy /= pts.length;
      embroideredBatikRosette(cx, cy, 28, accentCol);
      embroideredBatikRosette(cx - 48, cy - 44, 16, stitchCol);
      embroideredBatikRosette(cx + 46, cy + 44, 16, stitchCol);
      embroideredStar(cx + 44, cy - 38, 10, accentCol);
      embroideredStar(cx - 44, cy + 42, 10, accentCol);
    }

    // Perimeter hand-sewn crazy-quilt embroidery seam!
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 14) continue;
      if (i % 2 === 0) featherStitch(a, b, stitchCol, 17, 0.82);
      else herringboneStitch(a, b, stitchCol, 16, 0.78);
    }
  }

  function drawClothespin(x, y, col) {
    resetState();
    brush.wash(col, 252);
    polyShape([[x - 8, y - 28], [x + 8, y - 28], [x + 6, y + 10], [x - 6, y + 10]]);
    brush.noWash();
    brush.set("pen", "#1B212E", 1.0);
    polyShape([[x - 8, y - 28], [x + 8, y - 28], [x + 6, y + 10], [x - 6, y + 10]]);
    brush.set("pen", PAL.stitchCream, 0.8);
    brush.line(x, y - 24, x, y + 6);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(4831);
    noiseSeed(4831);
    background(PAL.skyMid);

    // 1. DARK-SILK MONSOON CLOUD QUILT SKY
    resetState();
    brush.wash(PAL.skyMid, 255);
    brush.rect(0, 0, 1200, 1200, "corner");
    brush.noWash();

    const cloudPatches = [
      { pts: [[0, 0], [420, 0], [340, 245], [0, 290]], col: PAL.skyDeep, tex: "hatch", ac: "#141C28" },
      { pts: [[420, 0], [820, 0], [740, 235], [340, 245]], col: PAL.skySlate, tex: "none", ac: PAL.skyLight },
      { pts: [[820, 0], [1200, 0], [1200, 265], [740, 235]], col: PAL.skyDeep, tex: "hatch", ac: "#141C28" },
      { pts: [[0, 290], [340, 245], [510, 440], [0, 520]], col: PAL.skyLight, tex: "none", ac: PAL.skyMid },
      { pts: [[340, 245], [740, 235], [885, 455], [510, 440]], col: PAL.skyMid, tex: "hatch", ac: PAL.skyDeep },
      { pts: [[740, 235], [1200, 265], [1200, 540], [885, 455]], col: PAL.skySlate, tex: "none", ac: PAL.skyDeep },
      { pts: [[0, 520], [510, 440], [645, 760], [0, 825]], col: PAL.skyDeep, tex: "none", ac: "#141C28" },
      { pts: [[510, 440], [1200, 540], [1200, 835], [645, 760]], col: PAL.skyMid, tex: "hatch", ac: "#1A2230" }
    ];
    for (const cp of cloudPatches) {
      resetState();
      brush.wash(cp.col, 235);
      polyShape(cp.pts);
      brush.noWash();
      brush.fill(cp.col, 95);
      brush.fillBleed(0.32, "out");
      polyShape(cp.pts);
      brush.noFill();
      if (cp.tex === "hatch") {
        brush.hatchStyle("pen", cp.ac, 0.72);
        brush.hatch(16, -24, { rand: 0.16 });
        polyShape(cp.pts);
        brush.noHatch();
      }
      for (let i = 0; i < cp.pts.length; i++) featherStitch(cp.pts[i], cp.pts[(i + 1) % cp.pts.length], "#62758E", 26, 0.65);
    }

    // 2. LOWER BACKGROUND: HIBISCUS HEDGE, NEIGHBOR ZINC ROOF & RAIN-SPOTTED PORCH YARD
    quiltPatch([[845, 725], [1200, 685], [1200, 845], [815, 845]], "#46515E", "stripe", "#2E3640", "#8A9BAE");
    quiltPatch([[0, 745], [375, 775], [395, 895], [0, 910]], PAL.hedge, "hatch", "#193325", "#6B9C7C");
    quiltPatch([[375, 775], [845, 768], [865, 890], [395, 895]], PAL.hedgeL, "none", PAL.hedge, "#7BA889");
    embroideredStar(120, 825, 13, PAL.crimson);
    embroideredStar(268, 845, 11, PAL.crimson);
    embroideredStar(652, 822, 12, PAL.crimson);

    quiltPatch([[0, 888], [1200, 875], [1200, 1200], [0, 1200]], "#475261", "hatch", "#333D4A", "#7A899E");
    resetState();
    brush.fill("#1E2633", 178);
    brush.fillBleed(0.18, "out");
    for (let i = 0; i < 24; i++) brush.circle(random(60, 1140), random(935, 1175), random(5, 13), 0.35);
    brush.noFill();

    // 3. DIAGONAL STEEL CLOTHESLINE WIRE
    const wireY = (x) => lerp(375, 192, x / 1200) + sin((x / 1200) * 180) * 26;
    resetState();
    brush.set("marker", "#161D29", 1.85);
    brush.spline([[0, wireY(0)], [400, wireY(400)], [800, wireY(800)], [1200, wireY(1200)]], 0.5);
    brush.set("pen", "#DCE6F2", 0.92);
    brush.spline([[0, wireY(0) - 2], [400, wireY(400) - 2], [800, wireY(800) - 2], [1200, wireY(1200) - 2]], 0.5);

    // 4. HERO BILLOWING WIND-WHIPPED MALAYSIAN BATIK SARONGS & SCHOOL UNIFORM!
    // GARMENT 1 (Left): CRIMSON & GOLD JAVANESE BATIK SARONG with sinuous billowing hem & tumpal border!
    const g1x0 = 62, g1x1 = 272;
    const g1Full = billowingStrip([g1x0, wireY(g1x0)], [g1x1, wireY(g1x1)], 372, 345, 185, 25);
    quiltPatch(g1Full, PAL.crimson, "batik", PAL.stitchGold, PAL.stitchCream);
    // Decorative lower golden-saffron tumpal batik border band stitched across the fluttering hem!
    const g1Hem = [
      [g1x0 + 110, wireY(g1x0) + 275], [g1x1 + 135, wireY(g1x1) + 255],
      [g1x1 + 185, wireY(g1x1) + 345], [g1x0 + 162, wireY(g1x0) + 372]
    ];
    quiltPatch(g1Hem, PAL.gold, "batik", PAL.crimsonD, PAL.stitchCream);
    drawClothespin(g1x0 + 14, wireY(g1x0 + 14), PAL.gold);
    drawClothespin(g1x1 - 14, wireY(g1x1 - 14), PAL.teal);

    // GARMENT 2 (Center-Left): BILLOWING CRISP WHITE SEKOLAH RENDAH UNIFORM SHIRT!
    const g2x0 = 330, g2x1 = 488;
    const shBody = billowingStrip([g2x0, wireY(g2x0)], [g2x1, wireY(g2x1)], 258, 238, 124, 90);
    const shSleeveL = [[g2x0, wireY(g2x0)], [g2x0 + 40, wireY(g2x0) + 110], [g2x0 - 28, wireY(g2x0) + 144], [g2x0 - 52, wireY(g2x0) + 54]];
    const shSleeveR = [[g2x1, wireY(g2x1)], [g2x1 + 106, wireY(g2x1) + 18], [g2x1 + 126, wireY(g2x1) + 104], [g2x1 + 48, wireY(g2x1) + 112]];
    quiltPatch(shSleeveL, PAL.creamSh, "hatch", "#9BA7B8", PAL.stitchCream);
    quiltPatch(shSleeveR, PAL.cream, "none", PAL.creamSh, "#8D9CAE");
    quiltPatch(shBody, PAL.cream, "none", PAL.creamSh, "#7D8DA3");
    resetState();
    brush.set("pen", "#526378", 1.25);
    const colMid = [(g2x0 + g2x1) * 0.5, (wireY(g2x0) + wireY(g2x1)) * 0.5];
    brush.spline([[colMid[0], colMid[1]], [colMid[0] + 45, colMid[1] + 120], [colMid[0] + 102, colMid[1] + 238]], 0.45);
    brush.rect(colMid[0] + 28, colMid[1] + 62, 42, 44, "corner");
    embroideredStar(colMid[0] + 49, colMid[1] + 84, 8, PAL.crimson);
    drawClothespin(g2x0 + 12, wireY(g2x0 + 12), PAL.crimson);
    drawClothespin(g2x1 - 12, wireY(g2x1 - 12), PAL.crimson);

    // GARMENT 3 (Center-Right): BILLOWING EMERALD-TEAL & GOLD FLORAL BATIK SARONG!
    const g3x0 = 548, g3x1 = 762;
    const g3Full = billowingStrip([g3x0, wireY(g3x0)], [g3x1, wireY(g3x1)], 356, 330, 196, 155);
    quiltPatch(g3Full, PAL.teal, "batik", PAL.stitchGold, PAL.stitchCream);
    // Diagonal woven batik sash stripe across center of billowing teal sarong!
    const g3Band = [
      [g3x0 + 58, wireY(g3x0) + 150], [g3x1 + 88, wireY(g3x1) + 138],
      [g3x1 + 140, wireY(g3x1) + 235], [g3x0 + 105, wireY(g3x0) + 252]
    ];
    quiltPatch(g3Band, PAL.tealD, "batik", PAL.crimson, PAL.stitchGold);
    drawClothespin(g3x0 + 14, wireY(g3x0 + 14), PAL.gold);
    drawClothespin(g3x1 - 14, wireY(g3x1 - 14), PAL.gold);

    // GARMENT 4 (Right): WIND-SNAPPING SAFFRON-GOLD & CRIMSON STRIPED BATH TOWEL!
    const g4x0 = 818, g4x1 = 972;
    const g4Full = billowingStrip([g4x0, wireY(g4x0)], [g4x1, wireY(g4x1)], 296, 272, 168, 220);
    quiltPatch(g4Full, PAL.gold, "stripe", PAL.crimson, PAL.stitchCream);
    const g4Low = [
      [g4x0 + 82, wireY(g4x0) + 178], [g4x1 + 102, wireY(g4x1) + 162],
      [g4x1 + 166, wireY(g4x1) + 272], [g4x0 + 145, wireY(g4x0) + 295]
    ];
    quiltPatch(g4Low, PAL.crimson, "hatch", PAL.goldD, PAL.stitchGold);
    drawClothespin(g4x0 + 14, wireY(g4x0 + 14), PAL.teal);
    drawClothespin(g4x1 - 14, wireY(g4x1 - 14), PAL.cream);

    // GARMENT 5 (Far Right): CHECKERED INDIGO KAIN PELIKAT sarong snapping off frame!
    const g5x0 = 1016, g5x1 = 1175;
    const g5Full = billowingStrip([g5x0, wireY(g5x0)], [g5x1, wireY(g5x1)], 285, 255, 130, 300);
    quiltPatch(g5Full, PAL.indigo, "plaid", PAL.crimson, PAL.stitchCream);
    drawClothespin(g5x0 + 14, wireY(g5x0 + 14), PAL.gold);

    // 5. EXPRESSIVE MOTHER (BAJU KURUNG & TUDUNG) & CHILD RUSHING TO SNATCH THE LAUNDRY!
    // Mother silhouette (organic curved baju kurung tunic + kain sarong skirt + tudung + lively raised arms!)
    const momSkirt = [[292, 955], [398, 952], [428, 1165], [262, 1168]];
    const momTunic = [[305, 854], [388, 850], [412, 978], [282, 982]];
    quiltPatch(momSkirt, "#253145", "batik", PAL.stitchGold, "#8FA3BD");
    quiltPatch(momTunic, "#17202E", "hatch", "#0C111A", PAL.stitchGold);

    // Mother's flowing tudung & head profile looking upward toward the fluttering line
    resetState();
    brush.wash("#141B26", 255);
    brush.circle(346, 808, 32, 0.25);
    polyShape([[310, 804], [378, 802], [404, 882], [294, 884]], 0.3);
    brush.noWash();
    featherStitch([306, 855], [394, 855], PAL.stitchGold, 14, 0.9);

    // Expressive reaching arms & hands grasping the golden batik hem (with bright gold embroidery edge so arms POP!)
    brush.set("marker", "#141B26", 3.4);
    brush.spline([[326, 868], [308, 782], [282, 704]], 0.4);
    brush.spline([[374, 868], [418, 772], [462, 668]], 0.4);
    brush.set("pen", PAL.stitchGold, 1.05);
    brush.spline([[318, 862], [300, 778], [276, 700]], 0.4);
    brush.spline([[382, 862], [426, 768], [468, 664]], 0.4);

    // Joyful Child silhouette (t-shirt + shorts + legs + raised arms reaching toward emerald batik sarong!)
    const kidTorso = [[632, 912], [708, 910], [720, 1022], [622, 1024]];
    const kidShorts = [[624, 1018], [718, 1016], [732, 1098], [674, 1086], [614, 1100]];
    quiltPatch(kidShorts, "#263348", "hatch", "#121926", "#95A8C2");
    quiltPatch(kidTorso, "#1A2434", "none", "#0F1622", PAL.stitchCream);
    resetState();
    brush.wash("#141B26", 255);
    brush.circle(670, 876, 26, 0.25);
    brush.noWash();
    // Child legs
    brush.set("marker", "#141B26", 2.8);
    brush.line(646, 1094, 636, 1165);
    brush.line(696, 1094, 712, 1165);
    // Child raised arms catching the billowing emerald batik!
    brush.set("marker", "#141B26", 2.8);
    brush.spline([[646, 922], [614, 838], [596, 756]], 0.4);
    brush.spline([[696, 922], [734, 826], [766, 728]], 0.4);
    brush.set("pen", PAL.stitchCream, 0.95);
    brush.spline([[639, 918], [608, 834], [591, 752]], 0.4);
    brush.spline([[703, 918], [740, 822], [772, 724]], 0.4);

    // Woven plastic laundry basket (bakul baju) brimming with gathered batik cloth!
    const basket = [[468, 1025], [608, 1025], [585, 1152], [490, 1152]];
    quiltPatch(basket, "#C96A42", "plaid", "#8C3E20", PAL.stitchCream);
    quiltPatch([[472, 1026], [522, 974], [582, 985], [602, 1026]], PAL.cream, "batik", PAL.teal, PAL.stitchGold);

    // 6. GUSTING WIND SWIRLS & FIRST FAT PRE-STORM RAINDROPS
    resetState();
    brush.set("pen", PAL.stitchCream, 0.88);
    for (const wa of [
      [[42, 232], [220, 194], [415, 220]],
      [[540, 134], [765, 108], [965, 144]],
      [[82, 622], [268, 592], [410, 618]],
      [[845, 554], [1025, 518], [1165, 544]]
    ]) brush.spline(wa, 0.65);

    brush.set("pen", "#C6D5E8", 0.80);
    for (let i = 0; i < 68; i++) {
      const rx = random(20, 1180), ry = random(20, 1050);
      brush.line(rx, ry, rx + random(18, 38), ry + random(26, 52));
    }

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
