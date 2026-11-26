(function () {
  // Scene 075 — Swaying Through Jungle on the KTM Sleeper
  // Style: Qinglu Blue-Green Mineral Karst Handscroll framed through vintage KTM window

  const PAL = {
    silkBase: "#DFD0AB",
    silkLight: "#EFE3C6",
    silkWarm: "#D0B88A",
    silkDeep: "#BC9F6D",
    ink: "#1B1612",
    inkSoft: "#362C23",
    malDeep: "#0E6B43",
    malMid: "#1B8E58",
    malBright: "#35B371",
    malPale: "#76C996",
    azuDeep: "#144880",
    azuMid: "#286AA6",
    azuBright: "#478DC7",
    azuPale: "#87BBE2",
    ochGold: "#DDA54E",
    goldMist: "#F2C66D",
    creamMist: "#F7ECD2",
    ktmBlue: "#366EA4",
    ktmBlueDark: "#1C4772",
    ktmBlueLight: "#76ACD8",
    cinRed: "#C93228",
    cabinWall: "#D2C9B5",
    cabinShade: "#ABA18C",
    aluLight: "#E5E2D8",
    aluMid: "#A7ACB0",
    aluDark: "#586269",
  };

  const WX0 = 104, WX1 = 1096, WY0 = 96, WY1 = 868, WR = 76;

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

  function drawPoly(pts, curv = 0) {
    if (!pts || pts.length < 3) return;
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
  }

  function washPoly(pts, col, alpha = 255, curv = 0) {
    resetBrush();
    brush.wash(col, alpha);
    drawPoly(pts, curv);
    brush.noWash();
  }

  function fillPoly(pts, col, alpha = 155, bleed = 0.09, tex = 0.24, curv = 0) {
    resetBrush();
    brush.fill(col, alpha);
    brush.fillBleed(bleed, "in");
    brush.fillTexture(tex, 0.16);
    drawPoly(pts, curv);
    brush.noFill();
  }

  function ironLine(x1, y1, x2, y2, w = 0.35, col = PAL.ink) {
    resetBrush();
    brush.set("rotring", col, w);
    brush.line(x1, y1, x2, y2);
    brush.noStroke();
  }

  function ironSpline(pts, w = 0.35, col = PAL.ink, curv = 0.32) {
    if (!pts || pts.length < 2) return;
    resetBrush();
    brush.set("rotring", col, w);
    brush.spline(pts, curv);
    brush.noStroke();
  }

  function roundedRectPts(x0, y0, x1, y1, r, segs = 10) {
    const pts = [];
    const corners = [
      [x1 - r, y0 + r, -90, 0],
      [x1 - r, y1 - r, 0, 90],
      [x0 + r, y1 - r, 90, 180],
      [x0 + r, y0 + r, 180, 270],
    ];
    for (const [cx, cy, a0, a1] of corners) {
      for (let i = 0; i <= segs; i++) {
        const a = lerp(a0, a1, i / segs);
        pts.push([cx + r * cos(a), cy + r * sin(a)]);
      }
    }
    return pts;
  }

  function drawSilkSkyAndMist() {
    washPoly([[WX0 - 20, WY0 - 20], [WX1 + 20, WY0 - 20], [WX1 + 20, WY1 + 20], [WX0 - 20, WY1 + 20]], PAL.silkBase, 255);
    fillPoly([[WX0 - 10, WY0], [WX1 + 10, WY0], [WX1 + 10, 445], [WX0 - 10, 445]], PAL.silkLight, 130, 0.16, 0.28);
    fillPoly([[WX0 - 10, 275], [WX1 + 10, 275], [WX1 + 10, 520], [WX0 - 10, 520]], PAL.goldMist, 125, 0.24, 0.24);

    // Radiant golden morning sun glow illuminating the limestone mist
    resetBrush();
    brush.wash("#FAE7B5", 135);
    brush.circle(726, 252, 84, 0.08);
    brush.wash("#FDF2CE", 215);
    brush.circle(726, 252, 52, 0.08);
    brush.wash("#FFFBF0", 245);
    brush.circle(726, 252, 30, 0.08);
    brush.noWash();

    // Authentic Song aged silk weave grain
    brush.set("2H", PAL.silkDeep, 0.14);
    for (let y = WY0 + 4; y < WY1; y += 11) brush.line(WX0, y, WX1, y);
    brush.set("2H", PAL.silkLight, 0.12);
    for (let x = WX0 + 6; x < WX1; x += 22) brush.line(x, WY0, x, WY1);
    brush.noStroke();
  }

  // Faceted, authentic Song-dynasty Qinglu (blue-green mineral) limestone karst monolith!
  function drawFacetedKarst(silhouette, leftLitFacet, midMalachiteFacet, crownAzuriteFacet, cunStrokes) {
    // 1. Warm ochre cliff base (authentic Song mineral underpainting)
    washPoly(silhouette, PAL.silkWarm, 245);
    // 2. Warm sunlit gold-ochre cliff side facing the morning sun
    if (leftLitFacet) washPoly(leftLitFacet, PAL.ochGold, 120);
    // 3. Saturated mineral malachite slopes
    fillPoly(midMalachiteFacet, PAL.malBright, 175, 0.07, 0.24);
    // 4. Deep courtly azurite cobalt upper crags
    fillPoly(crownAzuriteFacet, PAL.azuMid, 165, 0.07, 0.22);
    fillPoly(crownAzuriteFacet, PAL.azuDeep, 95, 0.05, 0.2);

    // 5. Crisp unwavering iron-wire outer contour
    const ridge = silhouette.slice(0, silhouette.length - 2);
    ironSpline(ridge, 0.44, PAL.ink, 0.16);

    // 6. Layered Song geological "cun" fissure & cliff-ledge strokes
    for (const c of cunStrokes) {
      ironSpline(c.pts, c.w || 0.24, c.col || PAL.inkSoft, 0.22);
    }
  }

  function drawGongbiTreeCluster(cx, cy, r, col1, col2) {
    // Lush scalloped Song gongbi tropical canopy tufts (replaces flat solid green hills!)
    const lobes = [
      [cx - r * 0.55, cy + r * 0.12, r * 0.62, col1],
      [cx + r * 0.52, cy + r * 0.15, r * 0.58, col1],
      [cx, cy - r * 0.18, r * 0.72, col2],
      [cx - r * 0.22, cy - r * 0.05, r * 0.48, PAL.malPale],
    ];
    for (const [lx, ly, lr, col] of lobes) {
      resetBrush();
      brush.wash(col, 232);
      brush.circle(lx, ly, lr, 0.18);
      brush.noWash();
      brush.set("rotring", PAL.inkSoft, 0.28);
      brush.arc(lx, ly, lr, 185, 355);
    }
    brush.noStroke();
  }

  function drawQingluKarstsAndValley() {
    // 1. Far distant Pahang & Kelantan limestone towers (faceted Gua Musang skyline!)
    drawFacetedKarst(
      [
        [152, 535], [192, 412], [222, 336], [248, 286], [268, 256], [294, 272],
        [318, 244], [344, 214], [372, 238], [392, 292], [418, 344], [452, 428], [486, 535],
        [486, 565], [152, 565],
      ],
      [[344, 214], [372, 238], [392, 292], [452, 428], [486, 535], [340, 535], [332, 345]],
      [[152, 535], [222, 336], [268, 256], [344, 214], [418, 344], [486, 535]],
      [[222, 336], [268, 256], [318, 244], [344, 214], [372, 238], [392, 292], [358, 368], [262, 382]],
      [
        { pts: [[268, 260], [254, 326], [236, 396], [220, 468]], w: 0.26 },
        { pts: [[344, 220], [330, 292], [316, 368], [302, 452]], w: 0.28 },
        { pts: [[364, 248], [378, 314], [398, 386]], w: 0.22 },
        { pts: [[292, 280], [284, 348], [272, 412]], w: 0.2 },
      ]
    );

    drawFacetedKarst(
      [
        [520, 535], [566, 395], [608, 316], [642, 274], [674, 296], [706, 366],
        [756, 328], [802, 256], [846, 216], [886, 254], [918, 218], [954, 192],
        [996, 238], [1038, 324], [1095, 442], [1115, 535], [1115, 565], [520, 565],
      ],
      [[520, 535], [608, 316], [642, 274], [656, 395], [632, 535]],
      [[520, 535], [642, 274], [756, 328], [846, 216], [954, 192], [1095, 442], [1115, 535]],
      [[608, 316], [642, 274], [674, 296], [702, 368], [802, 256], [846, 216], [954, 192], [996, 238], [1018, 348], [625, 395]],
      [
        { pts: [[642, 280], [628, 348], [612, 424]], w: 0.26 },
        { pts: [[846, 222], [826, 304], [810, 398]], w: 0.28 },
        { pts: [[954, 198], [934, 284], [916, 378], [902, 464]], w: 0.3 },
        { pts: [[982, 234], [1006, 316], [1028, 405]], w: 0.22 },
        { pts: [[884, 260], [872, 342], [862, 418]], w: 0.2 },
      ]
    );

    // 2. Luminous swirling Song-style gold-cream morning mist bands weaving between karst cliffs!
    const mistRibbons = [
      [[95, 424], [280, 408], [495, 434], [725, 406], [965, 428], [1108, 412], [1108, 468], [930, 478], [695, 462], [465, 480], [260, 466], [95, 476]],
      [[95, 492], [385, 478], [695, 502], [1108, 484], [1108, 540], [740, 548], [390, 534], [95, 542]],
    ];
    for (const mb of mistRibbons) {
      fillPoly(mb, PAL.creamMist, 185, 0.26, 0.18, 0.45);
    }

    // 3. Midground Hero Gua Musang Emerald Karst Spire (left-center)
    drawFacetedKarst(
      [
        [204, 622], [238, 512], [272, 432], [308, 366], [346, 336], [378, 346],
        [406, 386], [438, 456], [478, 546], [510, 622], [510, 648], [204, 648],
      ],
      [[346, 336], [378, 346], [438, 456], [498, 622], [374, 622], [362, 445]],
      [[204, 622], [272, 432], [346, 336], [406, 386], [478, 546], [510, 622]],
      [[272, 432], [308, 366], [346, 336], [378, 346], [406, 386], [412, 462], [286, 486]],
      [
        { pts: [[346, 344], [332, 426], [316, 518]], w: 0.3 },
        { pts: [[374, 354], [392, 438], [414, 532]], w: 0.26 },
        { pts: [[308, 376], [288, 456], [268, 538]], w: 0.24 },
        { pts: [[336, 444], [366, 438], [388, 448]], w: 0.2 },
      ]
    );

    // Soft mist wisp hugging the foot of the Gua Musang monolith
    fillPoly([[175, 560], [490, 546], [620, 568], [580, 608], [360, 616], [170, 604]], PAL.creamMist, 145, 0.24, 0.16, 0.45);

    // 4. Layered Gongbi Emerald Riverbanks & Winding Azurite Jungle River!
    washPoly(
      [[90, 570], [460, 564], [690, 558], [802, 578], [665, 614], [498, 656], [285, 696], [90, 748]],
      PAL.malMid,
      240
    );
    fillPoly([[110, 578], [560, 572], [650, 618], [310, 686], [110, 720]], PAL.ochGold, 75, 0.15, 0.25);

    // Winding Azurite river with shimmering mineral center & Song ripple splines
    const riverPoly = [
      [100, 742], [290, 692], [505, 652], [678, 608], [798, 576], [935, 560],
      [1110, 564], [1110, 616], [945, 626], [805, 658], [675, 712], [505, 768],
      [295, 818], [100, 845],
    ];
    washPoly(riverPoly, PAL.azuBright, 240, 0.25);
    fillPoly(
      [[155, 764], [495, 695], [820, 608], [1080, 584], [1080, 604], [815, 636], [495, 730], [155, 798]],
      PAL.azuPale,
      155,
      0.1,
      0.18,
      0.25
    );
    // Crisp sandy-ochre riverbank edge lines
    ironSpline([[100, 742], [290, 692], [505, 652], [678, 608], [798, 576], [935, 560], [1105, 564]], 0.35, PAL.inkSoft, 0.25);
    ironSpline([[100, 844], [295, 818], [505, 768], [675, 712], [805, 658], [945, 626], [1105, 616]], 0.35, PAL.inkSoft, 0.25);

    for (let k = 0; k < 18; k++) {
      const rx = 165 + k * 54;
      const ry = lerp(795, 592, k / 18) + ((k % 3) - 1) * 11;
      ironSpline([[rx - 22, ry], [rx, ry - 4], [rx + 26, ry + 1]], 0.24, PAL.azuDeep, 0.5);
    }

    // Lush foreground riverbank with warm red-earth kampung footpath & scalloped Gongbi foliage!
    washPoly(
      [[90, 840], [310, 812], [540, 756], [795, 654], [960, 620], [1110, 614], [1110, 875], [90, 875]],
      PAL.malDeep,
      245
    );
    fillPoly([[110, 830], [520, 768], [860, 655], [1105, 628], [1105, 875], [110, 875]], PAL.malBright, 130, 0.14, 0.28);
    // Winding warm ochre-terracotta kampung dirt track along the foreground bank
    washPoly([[340, 868], [545, 812], [755, 748], [965, 696], [1085, 682], [1085, 704], [968, 720], [762, 774], [555, 838], [405, 872]], PAL.silkWarm, 185, 0.25);

    // Rich Song Gongbi scalloped rainforest canopy clusters along both banks!
    const clusters = [
      [255, 636, 36, PAL.malDeep, PAL.malMid],
      [485, 612, 32, PAL.malDeep, PAL.malBright],
      [568, 596, 28, PAL.malMid, PAL.malBright],
      [325, 845, 44, PAL.malDeep, PAL.malMid],
      [445, 816, 38, PAL.malDeep, PAL.malBright],
      [588, 782, 42, PAL.malDeep, PAL.malMid],
      [785, 795, 48, PAL.malDeep, PAL.malBright],
      [925, 772, 46, PAL.malDeep, PAL.malMid],
      [1018, 742, 40, PAL.malDeep, PAL.malBright],
    ];
    for (const [cx, cy, cr, c1, c2] of clusters) {
      drawGongbiTreeCluster(cx, cy, cr, c1, c2);
    }

    // 5. Iconic Red-Iron KTM Jungle Railway Truss Bridge crossing the azurite river
    const by = 626;
    ironLine(588, by + 18, 862, by - 4, 1.05, PAL.cinRed);
    ironLine(610, by - 26, 842, by - 44, 0.8, PAL.cinRed);
    ironLine(588, by + 18, 610, by - 26, 0.8, PAL.cinRed);
    ironLine(862, by - 4, 842, by - 44, 0.8, PAL.cinRed);
    for (let i = 0; i < 6; i++) {
      const t0 = i / 6, t1 = (i + 1) / 6;
      const x0 = lerp(608, 842, t0), x1 = lerp(608, 842, t1);
      const yB0 = lerp(by + 16, by - 2, t0), yB1 = lerp(by + 16, by - 2, t1);
      const yT0 = lerp(by - 26, by - 44, t0), yT1 = lerp(by - 26, by - 44, t1);
      ironLine(x0, yB0, x0, yT0, 0.55, PAL.cinRed);
      ironLine(x0, yB0, x1, yT1, 0.45, PAL.inkSoft);
      ironLine(x0, yT0, x1, yB1, 0.45, PAL.inkSoft);
    }
    for (const px of [625, 725, 825]) {
      washPoly([[px - 8, by + 10], [px + 8, by + 10], [px + 10, by + 62], [px - 10, by + 62]], PAL.silkWarm, 245);
      ironLine(px - 8, by + 10, px - 10, by + 62, 0.35, PAL.ink);
      ironLine(px + 8, by + 10, px + 10, by + 62, 0.35, PAL.ink);
    }

    // 6. Detailed stilted wooden Malay kampung houses + rhythmic fan-crowned oil palm estates
    drawKampungHouse(368, 622, 1.02);
    drawKampungHouse(452, 608, 0.86);
    drawKampungHouse(892, 678, 1.18);

    const palms = [
      [196, 724, 1.05], [254, 710, 0.94], [308, 694, 0.85], [532, 622, 0.78],
      [662, 774, 1.28], [748, 756, 1.2], [826, 738, 1.12], [978, 736, 1.28], [1038, 712, 1.16],
    ];
    for (const [px, py, sc] of palms) drawGongbiPalm(px, py, sc);
  }

  function drawKampungHouse(x, y, sc) {
    for (const dx of [-22, -8, 8, 22]) ironLine(x + dx * sc, y, x + dx * sc, y + 18 * sc, 0.44, PAL.ink);
    washPoly([[x - 24 * sc, y - 22 * sc], [x + 24 * sc, y - 22 * sc], [x + 24 * sc, y], [x - 24 * sc, y]], "#A67342", 250);
    washPoly([[x + 6 * sc, y - 22 * sc], [x + 24 * sc, y - 22 * sc], [x + 24 * sc, y], [x + 6 * sc, y]], "#80542C", 180);
    washPoly([[x - 14 * sc, y - 15 * sc], [x - 4 * sc, y - 15 * sc], [x - 4 * sc, y - 6 * sc], [x - 14 * sc, y - 6 * sc]], PAL.goldMist, 248);
    // Steep layered Malay kampung roof with gable overhang
    washPoly([[x - 34 * sc, y - 20 * sc], [x, y - 45 * sc], [x + 34 * sc, y - 20 * sc]], PAL.cinRed, 242);
    ironSpline([[x - 34 * sc, y - 20 * sc], [x, y - 45 * sc], [x + 34 * sc, y - 20 * sc]], 0.48, PAL.ink, 0.05);
    ironLine(x - 24 * sc, y, x + 24 * sc, y, 0.42, PAL.ink);
    // Tiny front wooden verandah stairs
    ironLine(x - 6 * sc, y, x - 14 * sc, y + 18 * sc, 0.42, PAL.ink);
    ironLine(x + 2 * sc, y, x - 6 * sc, y + 18 * sc, 0.42, PAL.ink);
  }

  function drawGongbiPalm(x, y, sc) {
    ironSpline([[x, y + 36 * sc], [x + 3 * sc, y + 14 * sc], [x, y - 16 * sc]], 1.25 * sc, "#4A3420", 0.3);
    const crownY = y - 18 * sc;
    const angles = [-165, -135, -100, -65, -35, -10, 15, 165];
    for (let i = 0; i < angles.length; i++) {
      const a = angles[i];
      const len = (30 + (i % 2) * 9) * sc;
      const ex = x + cos(a) * len;
      const ey = crownY + sin(a) * len + 11 * sc;
      const mx = lerp(x, ex, 0.55);
      const my = lerp(crownY, ey, 0.55) - 6.5 * sc;
      brush.set("rotring", i % 2 === 0 ? PAL.malDeep : PAL.malBright, 1.45 * sc);
      brush.spline([[x, crownY], [mx, my], [ex, ey]], 0.55);
      ironSpline([[x, crownY], [mx, my], [ex, ey]], 0.25, PAL.ink, 0.55);
    }
    brush.noStroke();
  }

  function drawKTMCarriageFrameAndCurtains() {
    // 4 clean cabin wall panels + 4 exact corner spandrel masks
    washPoly([[0, 0], [1200, 0], [1200, WY0], [0, WY0]], PAL.cabinWall, 255);
    washPoly([[0, WY1], [1200, WY1], [1200, 1200], [0, 1200]], PAL.cabinWall, 255);
    washPoly([[0, WY0], [WX0, WY0], [WX0, WY1], [0, WY1]], PAL.cabinWall, 255);
    washPoly([[WX1, WY0], [1200, WY0], [1200, WY1], [WX1, WY1]], PAL.cabinWall, 255);

    const spandrels = [
      { cx: WX0 + WR, cy: WY0 + WR, corner: [WX0, WY0], a0: 180, a1: 270 },
      { cx: WX1 - WR, cy: WY0 + WR, corner: [WX1, WY0], a0: 270, a1: 360 },
      { cx: WX1 - WR, cy: WY1 - WR, corner: [WX1, WY1], a0: 0, a1: 90 },
      { cx: WX0 + WR, cy: WY1 - WR, corner: [WX0, WY1], a0: 90, a1: 180 },
    ];
    for (const sp of spandrels) {
      const poly = [sp.corner];
      for (let i = 0; i <= 14; i++) {
        const a = lerp(sp.a0, sp.a1, i / 14);
        poly.push([sp.cx + WR * cos(a), sp.cy + WR * sin(a)]);
      }
      washPoly(poly, PAL.cabinWall, 255);
    }

    washPoly([[0, 0], [1200, 0], [1200, 44], [0, 44]], PAL.cabinShade, 145);
    washPoly([[0, WY1 + 24], [1200, WY1 + 24], [1200, 1200], [0, 1200]], PAL.cabinShade, 160);
    ironLine(0, 46, 1200, 46, 0.55, PAL.inkSoft);
    ironLine(52, 46, 52, WY1 + 24, 0.45, PAL.inkSoft);
    ironLine(1148, 46, 1148, WY1 + 24, 0.45, PAL.inkSoft);

    // Brushed aluminum KTM rounded window frame & upper vent transom
    const outerFrame = roundedRectPts(WX0 - 16, WY0 - 16, WX1 + 16, WY1 + 16, WR + 14, 10);
    const innerFrame = roundedRectPts(WX0, WY0, WX1, WY1, WR, 10);
    resetBrush();
    brush.set("rotring", PAL.aluDark, 4.4);
    drawPoly(outerFrame, 0);
    brush.set("rotring", PAL.aluLight, 3.0);
    drawPoly(roundedRectPts(WX0 - 8, WY0 - 8, WX1 + 8, WY1 + 8, WR + 7, 10), 0);
    brush.set("rotring", PAL.ink, 1.5);
    drawPoly(innerFrame, 0);
    brush.noStroke();

    washPoly([[WX0 + 4, WY0 + 132], [WX1 - 4, WY0 + 132], [WX1 - 4, WY0 + 146], [WX0 + 4, WY0 + 146]], PAL.aluMid, 245);
    ironLine(WX0 + 4, WY0 + 132, WX1 - 4, WY0 + 132, 0.75, PAL.ink);
    ironLine(WX0 + 4, WY0 + 146, WX1 - 4, WY0 + 146, 0.75, PAL.ink);
    // Tiny silver KTM window latch clasp at center of transom
    washPoly([[578, WY0 + 126], [622, WY0 + 126], [622, WY0 + 150], [578, WY0 + 150]], PAL.aluLight, 255);
    ironLine(578, WY0 + 126, 622, WY0 + 126, 0.6, PAL.ink);
    ironLine(578, WY0 + 150, 622, WY0 + 150, 0.6, PAL.ink);

    // Curtain rail
    washPoly([[72, 68], [1128, 68], [1128, 80], [72, 80]], PAL.aluDark, 248);
    ironLine(72, 71, 1128, 71, 0.5, PAL.aluLight);

    // === RETRO SKY-BLUE KTM SLEEPER CURTAINS WITH SUBTLE WOVEN STRIPE & PLEATS ===
    const curtL = [[84, 78], [248, 78], [238, 220], [274, 375], [228, 535], [264, 705], [218, 868], [84, 868]];
    washPoly(curtL, PAL.ktmBlue, 250, 0.25);
    fillPoly(curtL, PAL.ktmBlueLight, 115, 0.08, 0.2, 0.25);
    washPoly([[122, 78], [164, 78], [156, 460], [148, 868], [114, 868]], PAL.ktmBlueDark, 150);
    washPoly([[192, 78], [224, 78], [238, 375], [212, 868], [186, 868]], PAL.ktmBlueDark, 125);
    // Warm sunlit golden rim kissing the inner fluttering edge of left curtain
    ironSpline([[246, 82], [236, 220], [271, 375], [226, 535], [261, 705], [216, 865]], 0.9, PAL.goldMist, 0.35);
    ironSpline(curtL.slice(1, 7), 0.65, PAL.ink, 0.35);
    ironSpline([[158, 80], [152, 360], [164, 620], [146, 866]], 0.36, PAL.inkSoft, 0.35);
    ironSpline([[212, 80], [226, 365], [206, 635], [194, 866]], 0.34, PAL.inkSoft, 0.35);

    const curtR = [[946, 78], [1116, 78], [1116, 868], [978, 868], [1018, 695], [1052, 578], [1012, 470], [968, 285]];
    washPoly(curtR, PAL.ktmBlue, 250, 0.25);
    washPoly([[1038, 78], [1082, 78], [1088, 578], [1072, 868], [1032, 868]], PAL.ktmBlueDark, 145);
    ironSpline([[946, 78], [968, 285], [1012, 470], [1052, 578], [1018, 695], [978, 868]], 0.65, PAL.ink, 0.35);
    washPoly([[1044, 566], [1118, 572], [1118, 590], [1042, 584]], PAL.ktmBlueDark, 252);
    ironLine(1044, 566, 1118, 572, 0.55, PAL.ink);
    ironLine(1042, 584, 1118, 590, 0.55, PAL.ink);

    for (let x = 94; x <= 242; x += 28) ironLine(x, 66, x, 82, 0.85, PAL.aluLight);
    for (let x = 954; x <= 1106; x += 28) ironLine(x, 66, x, 82, 0.85, PAL.aluLight);
  }

  function drawFoldDownTableTehTarikAndTicket() {
    const tableTop = [[135, 924], [1065, 924], [1148, 1142], [52, 1142]];
    washPoly(tableTop, "#E7DEC8", 255);
    fillPoly(tableTop, "#D4C6A8", 95, 0.08, 0.22);
    // Warm sunlit morning window quadrangle falling diagonally across the fold-down table!
    fillPoly([[265, 932], [895, 932], [975, 1124], [195, 1124]], PAL.goldMist, 108, 0.14, 0.16);

    washPoly([[52, 1142], [1148, 1142], [1148, 1166], [52, 1166]], PAL.aluMid, 255);
    washPoly([[52, 1166], [1148, 1166], [1148, 1200], [52, 1200]], "#5E5A52", 255);
    ironLine(135, 924, 1065, 924, 0.9, PAL.ink);
    ironLine(135, 924, 52, 1142, 0.85, PAL.ink);
    ironLine(1065, 924, 1148, 1142, 0.85, PAL.ink);
    ironLine(52, 1142, 1148, 1142, 1.0, PAL.ink);
    ironLine(52, 1166, 1148, 1166, 0.85, PAL.ink);

    // === HERO PROP 1: Hot Paper Cup of Frothy Teh Tarik ===
    const cx = 412, cy = 994;
    washPoly([[cx - 48, cy + 56], [cx + 82, cy + 44], [cx + 96, cy + 70], [cx - 42, cy + 78]], "#9A8D72", 155);
    const cupBody = [[cx - 44, cy - 58], [cx + 44, cy - 58], [cx + 32, cy + 64], [cx - 32, cy + 64]];
    washPoly(cupBody, "#F6F1E4", 255);
    washPoly([[cx + 10, cy - 58], [cx + 44, cy - 58], [cx + 32, cy + 64], [cx + 6, cy + 64]], "#DFD5C0", 170);
    washPoly([[cx - 39, cy - 8], [cx + 39, cy - 8], [cx + 37, cy + 16], [cx - 37, cy + 16]], PAL.cinRed, 232);
    ironLine(cx - 44, cy - 58, cx - 32, cy + 64, 0.85, PAL.ink);
    ironLine(cx + 44, cy - 58, cx + 32, cy + 64, 0.85, PAL.ink);
    ironSpline([[cx - 32, cy + 64], [cx, cy + 72], [cx + 32, cy + 64]], 0.85, PAL.ink, 0.45);

    resetBrush();
    brush.wash("#F7F3E9", 255);
    brush.beginShape(0);
    for (let a = 0; a < 360; a += 15) brush.vertex(cx + 45 * cos(a), cy - 58 + 14 * sin(a));
    brush.endShape(CLOSE);
    brush.wash("#C87A35", 250);
    brush.beginShape(0);
    for (let a = 0; a < 360; a += 15) brush.vertex(cx + 39 * cos(a), cy - 58 + 10.5 * sin(a));
    brush.endShape(CLOSE);
    brush.wash("#F5DFB5", 230);
    brush.circle(cx - 8, cy - 59, 9.5, 0.25);
    brush.circle(cx + 12, cy - 57, 7.5, 0.25);
    brush.noWash();
    brush.set("rotring", PAL.ink, 0.78);
    brush.beginShape(0);
    for (let a = 0; a < 360; a += 15) brush.vertex(cx + 45 * cos(a), cy - 58 + 14 * sin(a));
    brush.endShape(CLOSE);
    brush.noStroke();

    // Luminous rising steam wisps glowing against the dark emerald jungle outside
    ironSpline([[cx - 14, cy - 76], [cx - 28, cy - 122], [cx - 4, cy - 168], [cx - 18, cy - 218]], 0.55, "#FFFDF4", 0.65);
    ironSpline([[cx + 12, cy - 74], [cx + 30, cy - 118], [cx + 6, cy - 160], [cx + 22, cy - 208]], 0.48, "#FFFDF4", 0.65);
    ironSpline([[cx, cy - 78], [cx - 8, cy - 135], [cx + 14, cy - 185]], 0.36, "#F7EBD0", 0.65);

    // === HERO PROP 2: Crisp Red-and-White Printed Vintage KTM Train Ticket ===
    const ticket = [[608, 976], [854, 954], [878, 1058], [632, 1084]];
    washPoly([[618, 986], [864, 964], [888, 1068], [642, 1094]], "#9A8F76", 155);
    washPoly(ticket, "#FAF6EB", 255);
    washPoly([[608, 976], [854, 954], [859, 978], [613, 1000]], PAL.cinRed, 245);
    washPoly([[614, 1002], [860, 980], [862, 990], [616, 1012]], PAL.ktmBlue, 238);
    // Tiny vintage golden KTM emblem wing dot on crimson banner
    resetBrush();
    brush.wash(PAL.goldMist, 250);
    brush.circle(632, 986, 6, 0.1);
    brush.noWash();
    // Perforated stub line & crisp timetable bar stripes
    ironLine(796, 962, 818, 1062, 0.48, PAL.inkSoft);
    ironLine(636, 1026, 732, 1017, 1.0, PAL.ink);
    ironLine(640, 1042, 774, 1030, 0.58, PAL.inkSoft);
    ironLine(644, 1058, 744, 1049, 0.58, PAL.inkSoft);
    // Tiny ticket stub barcode ticks
    for (let k = 0; k < 4; k++) {
      ironLine(826 + k * 7, 1018 - k * 0.6, 830 + k * 7, 1042 - k * 0.6, 0.65, PAL.ink);
    }
    // Conductor punch notch
    resetBrush();
    brush.wash("#D9CEB4", 255);
    brush.circle(864, 1008, 7.5, 0.1);
    brush.noWash();
    ironLine(608, 976, 854, 954, 0.68, PAL.ink);
    ironLine(854, 954, 878, 1058, 0.68, PAL.ink);
    ironLine(878, 1058, 632, 1084, 0.68, PAL.ink);
    ironLine(632, 1084, 608, 976, 0.68, PAL.ink);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(7573);
    noiseSeed(7573);
    background(PAL.cabinWall);
    resetBrush();

    drawSilkSkyAndMist();
    drawQingluKarstsAndValley();
    drawKTMCarriageFrameAndCurtains();
    drawFoldDownTableTehTarikAndTicket();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
