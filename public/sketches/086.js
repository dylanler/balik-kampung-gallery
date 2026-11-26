(function () {
  // Scene 086: Mid-Autumn Cellophane Lanterns (Perarakan Tanglung Pesta Kuih Bulan)
  // Style: Prismatic Cellophane Interference Optics (ref 062.js)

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

  function centroid(points) {
    let x = 0, y = 0;
    for (const p of points) {
      x += p[0];
      y += p[1];
    }
    return [x / points.length, y / points.length];
  }

  function shard(points, color, accent, useBleed = true, wireCol = "#090811", wireW = 0.42) {
    const g = centroid(points);
    resetBrush();

    brush.wash(color, 218);
    brush.polygon(points);
    brush.noWash();

    if (useBleed) {
      brush.fillBleed(0.08, "out");
      brush.fillTexture(0.35, 0.5);
      brush.fill(color, 95);
      brush.polygon(points);
      brush.noFill();
    }

    const inset = points.map((p) => [
      p[0] + (g[0] - p[0]) * 0.28,
      p[1] + (g[1] - p[1]) * 0.28
    ]);
    brush.wash(accent, 148);
    brush.polygon(inset);

    const glaze = [
      points[0],
      [
        points[0][0] * 0.35 + points[1][0] * 0.65,
        points[0][1] * 0.35 + points[1][1] * 0.65
      ],
      g
    ];
    brush.wash(accent, 98);
    brush.polygon(glaze);
    brush.noWash();

    brush.set("rotring", wireCol, wireW);
    brush.polygon(points);
  }

  function crystalDisc(outline, center, palette, innerScale = 0.48, useBleed = true) {
    const inner = outline.map((p) => [
      center[0] + (p[0] - center[0]) * innerScale,
      center[1] + (p[1] - center[1]) * innerScale
    ]);

    for (let i = 0; i < outline.length; i++) {
      const j = (i + 1) % outline.length;
      const p1 = palette[(i * 2) % palette.length];
      const p2 = palette[(i * 2 + 1) % palette.length];
      const p3 = palette[(i * 2 + 2) % palette.length];
      shard([outline[i], outline[j], inner[j]], p1.c, p1.a, useBleed && i % 2 === 0);
      shard([outline[i], inner[j], inner[i]], p2.c, p2.a, false);
      shard([center, inner[i], inner[j]], p3.c, p3.a, useBleed && i % 3 === 0);
    }
  }

  function needle(x1, y1, x2, y2, width, color, accent) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    shard(
      [
        [x1, y1],
        [x1 + dx * 0.38 + nx * width, y1 + dy * 0.38 + ny * width],
        [x2, y2],
        [x1 + dx * 0.63 - nx * width, y1 + dy * 0.63 - ny * width]
      ],
      color,
      accent,
      false
    );
  }

  function drawHarvestMoonSpherulite(cx, cy, radius) {
    // Luminous pearl-silver-gold Mid-Autumn harvest full moon spherulite with delicate optical interference halos!
    resetBrush();
    brush.wash("#192647", 95); brush.circle(cx, cy, radius * 2.3);
    brush.wash("#2B3F6E", 75); brush.circle(cx, cy, radius * 1.65);
    brush.wash("#6F6C62", 52); brush.circle(cx, cy, radius * 1.28);
    brush.noWash();

    // Iridescent birefringent moon corona arcs
    brush.set("rotring", "#72F1D4", 0.28); brush.arc(cx, cy, radius * 1.42, 185, 345);
    brush.set("rotring", "#FFF0A6", 0.34); brush.arc(cx, cy, radius * 1.24, 10, 210);
    brush.set("rotring", "#FF9BB3", 0.24); brush.arc(cx, cy, radius * 1.56, 228, 42);

    // Subtle faceted silver-pearl moon disc (unified luminous harvest moon, NOT beachball stripes!)
    const ring = [];
    const count = 24;
    for (let i = 0; i < count; i++) {
      const a = (i * 360) / count - 90;
      ring.push([cx + radius * cos(a), cy + radius * sin(a)]);
    }
    const moonPal = [
      ["#F2F3F7", "#FFFFFF"],
      ["#F8F4E2", "#FFFFFF"],
      ["#EAEFF7", "#FFFDF2"],
      ["#FFF3C4", "#FFFFFF"]
    ];
    for (let i = 0; i < count; i++) {
      const j = (i + 1) % count;
      const p = moonPal[i % moonPal.length];
      shard([[cx, cy], ring[i], ring[j]], p[0], p[1], false, "#C9C5B4", 0.22);
    }

    // Soft pearl-gold luminous lunar face & subtle cool silver lunar mare facets
    resetBrush();
    brush.wash("#FFFDF4", 175); brush.circle(cx, cy, radius * 0.72);
    brush.wash("#DCE4F0", 95); brush.circle(cx - 28, cy - 18, 32);
    brush.wash("#DCE4F0", 85); brush.circle(cx + 34, cy + 24, 24);
    brush.wash("#FFFFFF", 160); brush.circle(cx - 10, cy - 8, radius * 0.42);
    brush.noWash();

    // Soft translucent twilight cloud veil drifting serenely past lower moon rim (no dark edge!)
    resetBrush();
    brush.wash("#1D2C50", 125);
    brush.polygon([
      [cx - 146, cy + 62], [cx - 48, cy + 48], [cx + 68, cy + 54],
      [cx + 152, cy + 70], [cx + 76, cy + 80], [cx - 64, cy + 78]
    ]);
    brush.wash("#2F4574", 82);
    brush.polygon([
      [cx - 98, cy + 58], [cx - 12, cy + 46], [cx + 96, cy + 58],
      [cx + 42, cy + 70], [cx - 46, cy + 68]
    ]);
    brush.noWash();

    resetBrush();
    brush.set("pen", "#EDE7D2", 0.52);
    brush.circle(cx, cy, radius, 0);
  }

  function drawGoldfishLantern() {
    // HERO 1 (Left-Center): Traditional Malaysian ruby-crimson & gold cellophane goldfish tanglung!
    const cx = 418, cy = 620;

    resetBrush();
    brush.wash("#E8383B", 48); brush.circle(cx, cy, 224);
    brush.wash("#F7C844", 60); brush.circle(cx + 8, cy, 132);
    brush.noWash();

    // Slender bamboo carrying stick entering cleanly from left edge + wire hook
    resetBrush();
    brush.set("pen", "#C8A662", 1.25);
    brush.line(108, 464, 462, 378);
    brush.set("rotring", "#F6C453", 0.48);
    brush.line(412, 391, 412, 514);

    const rubyGold = [
      { c: "#E8383B", a: "#FF8566" },
      { c: "#D92638", a: "#FFB36B" },
      { c: "#E76F51", a: "#FFF0A6" },
      { c: "#F6C453", a: "#FFF8D2" },
      { c: "#E89B2D", a: "#FFD166" },
      { c: "#D9487B", a: "#FF9BB3" }
    ];

    const tailUpper = [[276, 610], [198, 526], [144, 554], [174, 614], [240, 628]];
    const tailLower = [[276, 632], [236, 628], [160, 656], [190, 724], [266, 674]];
    crystalDisc(tailUpper, [212, 582], rubyGold, 0.42, true);
    crystalDisc(tailLower, [222, 668], rubyGold, 0.42, true);

    shard([[364, 530], [408, 460], [468, 486], [450, 528]], "#F6C453", "#FFF0A6", true);
    shard([[330, 546], [364, 490], [408, 460], [372, 532]], "#E8383B", "#FFB36B", false);
    shard([[380, 708], [350, 768], [410, 752], [426, 714]], "#E76F51", "#FFF0A6", true);
    shard([[444, 711], [466, 774], [514, 748], [484, 702]], "#F6C453", "#FFF0A6", false);

    const body = [
      [272, 618], [310, 558], [372, 520], [446, 516],
      [516, 541], [564, 584], [582, 626], [558, 674],
      [506, 710], [433, 722], [356, 711], [300, 670]
    ];
    crystalDisc(body, [428, 621], rubyGold, 0.46, true);

    // Real flickering inner candle glowing brightly through the ruby cellophane ribs
    resetBrush();
    brush.wash("#FFF3B0", 190); brush.circle(426, 621, 46);
    brush.wash("#FFFFFF", 230); brush.circle(426, 618, 20);
    brush.noWash();
    needle(426, 634, 426, 582, 12, "#F6C453", "#FFFFFF");

    // Sparkling goldfish eye & delicate wire rib contours
    shard([[494, 590], [522, 576], [544, 594], [520, 614]], "#FFF0A6", "#FFFFFF", false);
    resetBrush();
    brush.wash("#090811", 255); brush.circle(520, 595, 10);
    brush.wash("#FFFFFF", 255); brush.circle(516, 591, 3.5);
    brush.noWash();

    brush.set("rotring", "#1A1218", 0.55);
    brush.spline([[356, 524], [340, 620], [360, 711]], 0.45);
    brush.spline([[426, 516], [412, 620], [430, 720]], 0.45);
    brush.spline([[490, 531], [476, 620], [494, 710]], 0.45);
    needle(426, 724, 424, 804, 7, "#E8383B", "#FFD166");
  }

  function drawButterflyLantern() {
    // HERO 2 (Upper-Right): Electric sapphire-and-emerald cellophane butterfly lantern!
    const cx = 815, cy = 468;

    resetBrush();
    brush.wash("#1C76B8", 50); brush.circle(cx, cy, 184);
    brush.wash("#2E9E8A", 56); brush.circle(cx, cy, 118);
    brush.noWash();

    resetBrush();
    brush.set("pen", "#C8A662", 1.15);
    brush.line(1112, 324, 782, 312);
    brush.set("rotring", "#72F1D4", 0.45);
    brush.line(815, 313, 815, 420);

    const jewelTeal = [
      { c: "#00A8A8", a: "#72F1D4" },
      { c: "#1768E5", a: "#63D8FF" },
      { c: "#2E9E8A", a: "#A8FFE8" },
      { c: "#1C76B8", a: "#9CE8FF" },
      { c: "#F6C453", a: "#FFF0A6" }
    ];

    const leftUp = [
      [cx - 14, cy - 8], [cx - 56, cy - 92], [cx - 134, cy - 88],
      [cx - 152, cy - 28], [cx - 114, cy + 16], [cx - 20, cy + 12]
    ];
    const rightUp = [
      [cx + 14, cy - 8], [cx + 56, cy - 92], [cx + 134, cy - 88],
      [cx + 152, cy - 28], [cx + 114, cy + 16], [cx + 20, cy + 12]
    ];
    const leftLow = [
      [cx - 16, cy + 12], [cx - 112, cy + 18], [cx - 106, cy + 84],
      [cx - 48, cy + 102], [cx - 14, cy + 52]
    ];
    const rightLow = [
      [cx + 16, cy + 12], [cx + 112, cy + 18], [cx + 106, cy + 84],
      [cx + 48, cy + 102], [cx + 14, cy + 52]
    ];

    crystalDisc(leftUp, [cx - 82, cy - 36], jewelTeal, 0.45, true);
    crystalDisc(rightUp, [cx + 82, cy - 36], jewelTeal, 0.45, true);
    crystalDisc(leftLow, [cx - 60, cy + 54], jewelTeal, 0.45, false);
    crystalDisc(rightLow, [cx + 60, cy + 54], jewelTeal, 0.45, false);

    shard([[cx - 98, cy - 52], [cx - 74, cy - 62], [cx - 64, cy - 38], [cx - 88, cy - 28]], "#F6C453", "#FFF0A6", false);
    shard([[cx + 98, cy - 52], [cx + 74, cy - 62], [cx + 64, cy - 38], [cx + 88, cy - 28]], "#F6C453", "#FFF0A6", false);
    needle(cx, cy - 58, cx, cy + 66, 16, "#F6C453", "#FFF8D2");

    resetBrush();
    brush.wash("#FFF3B0", 195); brush.circle(cx, cy + 2, 26);
    brush.wash("#FFFFFF", 235); brush.circle(cx, cy, 12);
    brush.noWash();

    brush.set("rotring", "#72F1D4", 0.52);
    brush.spline([[cx - 6, cy - 52], [cx - 28, cy - 92], [cx - 48, cy - 86]], 0.5);
    brush.spline([[cx + 6, cy - 52], [cx + 28, cy - 92], [cx + 48, cy - 86]], 0.5);
    needle(cx, cy + 68, cx, cy + 132, 5.5, "#00A8A8", "#FFD166");
  }

  function drawAccordionLantern() {
    // HERO 3 (Lower-Right): Classic pleated magenta-rose accordion paper tanglung!
    const cx = 758, cy = 742;

    resetBrush();
    brush.wash("#D9487B", 54); brush.circle(cx, cy, 142);
    brush.wash("#F7C844", 58); brush.circle(cx, cy, 80);
    brush.noWash();

    resetBrush();
    brush.set("pen", "#C8A662", 1.05);
    brush.line(1080, 626, 742, 612);
    brush.set("rotring", "#FFD166", 0.42);
    brush.line(cx, 612, cx, cy - 86);

    const accPal = [
      ["#D9487B", "#FF9BB3"],
      ["#B5179E", "#F72585"],
      ["#F72585", "#FFD166"],
      ["#E89B2D", "#FFF0A6"],
      ["#D9487B", "#FFB36B"]
    ];

    const tiers = 7;
    const h = 152;
    const topY = cy - h / 2;
    for (let i = 0; i < tiers; i++) {
      const y1 = topY + (i / tiers) * h;
      const y2 = topY + ((i + 1) / tiers) * h;
      const t1 = sin((i / tiers) * 180);
      const t2 = sin(((i + 1) / tiers) * 180);
      const w1 = 44 + 42 * t1 + (i % 2 === 0 ? 10 : -4);
      const w2 = 44 + 42 * t2 + ((i + 1) % 2 === 0 ? 10 : -4);
      const p = accPal[i % accPal.length];
      shard([[cx - w1, y1], [cx, y1 - 3], [cx, y2 + 3], [cx - w2, y2]], p[0], p[1], i === 3);
      shard([[cx, y1 - 3], [cx + w1, y1], [cx + w2, y2], [cx, y2 + 3]], p[0], p[1], i === 3);
    }

    shard([[cx - 46, topY - 12], [cx + 46, topY - 12], [cx + 44, topY + 2], [cx - 44, topY + 2]], "#F6C453", "#FFF0A6", false);
    shard([[cx - 44, topY + h - 2], [cx + 44, topY + h - 2], [cx + 46, topY + h + 12], [cx - 46, topY + h + 12]], "#F6C453", "#FFF0A6", false);
    resetBrush();
    brush.wash("#FFF3B0", 170); brush.circle(cx, cy, 32);
    brush.wash("#FFFFFF", 215); brush.circle(cx, cy, 13);
    brush.noWash();
    needle(cx, topY + h + 12, cx, topY + h + 74, 6, "#F72585", "#FFD166");
  }

  function drawTamanLaneAndCandleReflections() {
    // Distant silhouetted Malaysian taman terrace rooftops & strolling kids along candlelit brick garden fence!
    const laneY = 932;

    // Subtle dark neighborhood terrace roofs & palms in deep nocturnal silhouette
    resetBrush();
    brush.wash("#0C1224", 240);
    brush.polygon([
      [115, 922], [185, 868], [320, 868], [365, 902], [440, 882],
      [690, 882], [755, 905], [885, 864], [1025, 868], [1085, 922]
    ]);
    brush.wash("#070A14", 248);
    brush.polygon([[145, 920], [1055, 920], [955, 1110], [245, 1110]]);
    brush.noWash();

    // Two tender backlit children strolling together along the quiet taman lane carrying tiny glowing lanterns!
    for (const [kx, ky, sc] of [[546, 872, 1.0], [612, 884, 0.85]]) {
      resetBrush();
      brush.wash("#0B0F1E", 255);
      brush.circle(kx, ky, 16 * sc);
      brush.polygon([
        [kx - 16 * sc, ky + 16 * sc], [kx + 16 * sc, ky + 16 * sc],
        [kx + 20 * sc, ky + 66 * sc], [kx - 20 * sc, ky + 66 * sc]
      ]);
      brush.noWash();
      // Soft golden moon/lantern rim outline on kids' shoulders & heads
      brush.set("rotring", "#C9B078", 0.36);
      brush.arc(kx, ky, 16.5 * sc, 185, 345);
      // Tiny dangling glowing lantern held out between them
      brush.line(kx + 18 * sc, ky + 28 * sc, kx + 34 * sc, ky + 22 * sc);
      brush.line(kx + 34 * sc, ky + 22 * sc, kx + 34 * sc, ky + 34 * sc);
      brush.wash("#F7C844", 195); brush.circle(kx + 34 * sc, ky + 42 * sc, 8 * sc);
      brush.wash("#FFF8DC", 245); brush.circle(kx + 34 * sc, ky + 42 * sc, 3.5 * sc);
      brush.noWash();
    }

    // Brick garden fence top ledge & row of real melting wax candles flickering softly!
    resetBrush();
    brush.set("rotring", "#334268", 0.55);
    brush.line(210, laneY, 990, laneY);
    brush.line(235, laneY + 26, 965, laneY + 26);

    const candleXs = [272, 340, 412, 488, 588, 675, 760, 845, 916];
    for (const kx of candleXs) {
      resetBrush();
      brush.wash("#F7C844", 62); brush.circle(kx, laneY - 22, 22);
      brush.wash("#F2E4C8", 230); brush.rect(kx - 3.5, laneY - 14, 7, 14, "corner");
      brush.noWash();
      needle(kx, laneY - 14, kx, laneY - 35, 4.6, "#F6C453", "#FFFFFF");
      needle(kx, laneY + 38, kx + random(-4, 4), laneY + 96 + random(24), 3.2, "#E89B2D", "#FFF0A6");
    }

    // Jewel-like stained-glass cellophane reflections shimmering on dark lane
    needle(425, 954, 418, 1072, 11, "#E8383B", "#FFF0A6");
    needle(448, 960, 456, 1054, 7, "#F6C453", "#FFFFFF");
    needle(758, 950, 764, 1064, 9, "#F72585", "#FFD166");
    needle(815, 948, 822, 1046, 8, "#00A8A8", "#72F1D4");
  }

  function drawMicroscopeApertureFrame() {
    resetBrush();
    brush.wash("#030307", 255);
    for (let s = 0; s < 16; s++) {
      const a0 = s * 22.5;
      const a1 = (s + 1) * 22.5 + 0.5;
      const pts = [];
      for (let a = a0; a <= a1; a += 4.5) pts.push([600 + 880 * cos(a), 600 + 880 * sin(a)]);
      for (let a = a1; a >= a0; a -= 4.5) pts.push([600 + 538 * cos(a), 600 + 538 * sin(a)]);
      brush.polygon(pts);
    }
    brush.noWash();

    brush.set("pen", "#5A4D66", 0.85); brush.arc(600, 600, 536, 0, 360);
    brush.set("pen", "#272136", 0.45); brush.arc(600, 600, 526, 0, 360);
    brush.set("rotring", "#C9A96A", 0.42);
    brush.arc(600, 600, 536, 200, 255);
    brush.arc(600, 600, 536, 20, 68);

    for (let a = 0; a < 360; a += 45) {
      const r1 = a % 90 === 0 ? 524 : 530;
      const r2 = 542;
      brush.set("rotring", a % 90 === 0 ? "#D7CAA4" : "#6D5E78", 0.42);
      brush.line(600 + r1 * cos(a), 600 + r1 * sin(a), 600 + r2 * cos(a), 600 + r2 * sin(a));
    }

    // Optical scale bar in lower right
    brush.set("pen", "#D7CAA4", 0.8);
    brush.line(832, 1086, 932, 1086);
    brush.line(832, 1079, 832, 1093);
    brush.line(882, 1082, 882, 1090);
    brush.line(932, 1079, 932, 1093);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(8606);
    noiseSeed(8606);

    background("#030307");

    resetBrush();
    brush.wash("#0B1022", 255); brush.circle(600, 600, 536);
    brush.wash("#141E3B", 165); brush.circle(470, 380, 365);
    brush.noWash();

    // Twinkling starry pinpricks & tiny floating fireflies
    resetBrush();
    for (let i = 0; i < 48; i++) {
      const a = random(360);
      const r = random(80, 512);
      const sx = 600 + r * cos(a);
      const sy = 600 + r * sin(a);
      if (sy > 840) continue;
      brush.wash(i % 3 === 0 ? "#FFF0A6" : "#DCE8FF", 195);
      brush.circle(sx, sy, random(1.2, 2.7));
    }
    brush.noWash();

    drawHarvestMoonSpherulite(368, 272, 118);
    drawTamanLaneAndCandleReflections();
    drawGoldfishLantern();
    drawButterflyLantern();
    drawAccordionLantern();
    drawMicroscopeApertureFrame();

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
