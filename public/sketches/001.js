(function () {
  // Scene 001: Peeling Open a Nasi Lemak (Nasi Lemak Bungkus Daun Pisang)
  // Style: Chinese Gongbi Silk-Wash & Fine Ink (Ref 094) — Museum Hero Edition

  const INK = "#2A251F";
  const SILK = "#F5E9D3";
  const MARBLE_EDGE = "#D8CCB6";
  const WAX = "#C69C6D";
  const WAX_LIGHT = "#E1BE8F";
  const WAX_DARK = "#9A7045";
  const LEAF_MAIN = "#2E6B3E";
  const LEAF_DEEP = "#1B4626";
  const LEAF_BRIGHT = "#4D8A52";
  const LEAF_RIB = "#82B26B";
  const RICE = "#F6F1E4";
  const RICE_SHADE = "#DFD5BC";
  const SAMBAL = "#C83228";
  const SAMBAL_DEEP = "#7F1610";
  const SAMBAL_GLOSS = "#F48A72";
  const YOLK = "#F2B830";
  const YOLK_DEEP = "#D48316";
  const CUCUMBER_FLESH = "#CBE4B4";
  const CUCUMBER_CORE = "#EAF4D8";
  const PEANUT = "#CA8942";
  const PEANUT_DARK = "#894E1E";
  const BILIS = "#B88F5E";
  const BILIS_DARK = "#6B4A27";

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

  function poly(pts, curv = 0) {
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
  }

  function glaze(pts, col, alpha = 165, bleed = 0.045, curv = 0) {
    resetBrush();
    brush.fill(col, alpha);
    brush.fillBleed(bleed, "in");
    brush.fillTexture(0.22, 0.16);
    poly(pts, curv);
    brush.noFill();
  }

  function washPoly(pts, col, alpha = 255, curv = 0) {
    resetBrush();
    brush.wash(col, alpha);
    poly(pts, curv);
    brush.noWash();
  }

  function wire(pts, w = 0.45, col = INK, curv = 0, closed = true) {
    resetBrush();
    brush.set("rotring", col, w);
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(closed ? CLOSE : false);
  }

  function ellipsePts(cx, cy, rx, ry, rot = 0, n = 32) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (360 / n) * i;
      const x = rx * cos(a);
      const y = ry * sin(a);
      pts.push([
        cx + x * cos(rot) - y * sin(rot),
        cy + x * sin(rot) + y * cos(rot),
      ]);
    }
    return pts;
  }

  function insidePoly(x, y, pts) {
    let hit = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [a, b] = pts[i], [c, d] = pts[j];
      if ((b > y) !== (d > y) && x < a + ((y - b) * (c - a)) / (d - b)) hit = !hit;
    }
    return hit;
  }

  function clippedLine(x1, y1, x2, y2, pts) {
    const steps = 28;
    let sx = null, sy = null, lx = null, ly = null;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = lerp(x1, x2, t), y = lerp(y1, y2, t);
      if (insidePoly(x, y, pts)) {
        if (sx === null) { sx = x; sy = y; }
        lx = x; ly = y;
      } else if (sx !== null) {
        if (Math.hypot(lx - sx, ly - sy) > 6) brush.line(sx, sy, lx, ly);
        sx = null;
      }
    }
    if (sx !== null && Math.hypot(lx - sx, ly - sy) > 6) brush.line(sx, sy, lx, ly);
  }

  function drawSilkAndMarbleGround() {
    background(SILK);

    // Sunlit heritage kopitiam ceramic floor tiles around the round marble table
    resetBrush();
    brush.wash("#E4D5BA", 255);
    brush.rect(0, 0, 1200, 1200);
    brush.noWash();

    const tileCols = ["#CBD6C0", "#EAE1CB", "#BAC9AF", "#E6DBBE"];
    const ts = 75;
    for (let gy = 0; gy < 1200; gy += ts) {
      for (let gx = 0; gx < 1200; gx += ts) {
        const d = dist(gx + ts / 2, gy + ts / 2, 600, 608);
        if (d > 515) {
          const ci = (Math.floor(gx / ts) + Math.floor(gy / ts)) % tileCols.length;
          brush.wash(tileCols[ci], 195);
          brush.rect(gx + 2, gy + 2, ts - 4, ts - 4);
        }
      }
    }
    brush.noWash();

    // Round vintage kopitiam marble tabletop with rich teak wood rim & soft drop shadow
    glaze(ellipsePts(616, 626, 550, 550, 0, 56), "#6E5D48", 60, 0.24);
    washPoly(ellipsePts(600, 608, 548, 548, 0, 56), "#7D5434", 255);
    washPoly(ellipsePts(600, 608, 535, 535, 0, 56), "#9E724C", 255);
    washPoly(ellipsePts(600, 608, 526, 526, 0, 56), MARBLE_EDGE, 255);
    washPoly(ellipsePts(600, 608, 518, 518, 0, 56), SILK, 255);

    // Subtle warm morning window sunbeam slanting lovingly from upper-left across the silk marble
    washPoly(
      [[190, 145], [565, 95], [1075, 580], [995, 925], [140, 420]],
      "#FFF8E4",
      68,
      0.15
    );

    // Aged Gongbi silk-weave horizontal lines across marble top
    resetBrush();
    for (let y = 112; y <= 1104; y += 22) {
      const dy = y - 608;
      const span = Math.sqrt(Math.max(0, 512 * 512 - dy * dy));
      if (span < 40) continue;
      brush.set("2H", y % 44 === 0 ? "#E3D6BC" : "#EFE3CA", 0.34);
      brush.line(600 - span, y, 600 + span, y);
    }

    // Delicate organic marble mineral veins via 2H pencil
    const veins = [
      [[185, 315], [335, 355], [490, 305], [665, 342], [840, 286], [990, 328]],
      [[138, 562], [305, 518], [460, 578], [685, 536], [878, 594], [1060, 552]],
      [[182, 845], [362, 814], [540, 872], [730, 830], [908, 868], [1038, 808]],
      [[275, 208], [418, 266], [568, 232], [758, 256], [898, 198]],
      [[265, 992], [442, 958], [622, 1006], [812, 968], [940, 994]],
    ];
    for (const v of veins) {
      brush.set("2H", "#B8AC96", 0.52);
      brush.spline(v, 0.65);
      brush.set("2H", "#CFC4B0", 0.28);
      brush.spline(v.map(([x, y]) => [x + 7, y + 10]), 0.65);
    }

    wire(ellipsePts(600, 608, 518, 518, 0, 60), 0.36, "#7A6A56");
    wire(ellipsePts(600, 608, 548, 548, 0, 60), 0.52, "#422E1E");

    // Nostalgic faint kopi-cup ring stain on upper-right marble tabletop
    const kopiRing = ellipsePts(918, 294, 58, 58, 0, 36);
    glaze(kopiRing, "#BA8D5E", 26, 0.1);
    wire(kopiRing, 0.42, "#A67C52");
    wire(ellipsePts(920, 296, 53, 53, 0, 32), 0.28, "#C29C72");
  }

  function drawWaxPaperAndBananaLeaf() {
    // Soft ambient shadow cast onto the marble tabletop beneath the open bungkus
    const shadow = [
      [608, 162], [842, 292], [1028, 536], [978, 814],
      [762, 992], [445, 992], [232, 818], [186, 542], [372, 292],
    ];
    glaze(shadow, "#6E5A42", 65, 0.24, 0.35);

    // Classic folded brown nasi lemak wax paper splayed open into 4 origami flaps
    const baseSquare = [[416, 382], [784, 382], [848, 778], [352, 778]];
    const topFlap = [[432, 392], [596, 134], [770, 390], [600, 444]];
    const topFold = [[528, 240], [596, 134], [665, 242], [598, 220]];
    const leftFlap = [[436, 392], [176, 488], [154, 748], [368, 840], [472, 650]];
    const leftShade = [[436, 392], [308, 446], [320, 722], [472, 650]];
    const rightFlap = [[766, 390], [1028, 486], [1046, 750], [830, 842], [732, 650]];
    const rightShade = [[766, 390], [894, 444], [882, 724], [732, 650]];
    const botFlap = [[362, 766], [600, 1026], [840, 768], [600, 704]];
    const botFold = [[460, 872], [600, 1026], [742, 874], [600, 922]];

    washPoly(baseSquare, WAX_DARK, 245);
    washPoly(topFlap, WAX_LIGHT, 255);
    glaze(topFlap, WAX, 120, 0.04);
    glaze(topFold, "#EED4AE", 155, 0.03);

    washPoly(leftFlap, WAX, 255);
    glaze(leftFlap, WAX_LIGHT, 110, 0.05);
    glaze(leftShade, WAX_DARK, 130, 0.04);

    washPoly(rightFlap, WAX, 255);
    glaze(rightFlap, "#B88858", 110, 0.05);
    glaze(rightShade, WAX_DARK, 140, 0.04);

    washPoly(botFlap, WAX_LIGHT, 255);
    glaze(botFlap, WAX, 125, 0.04);
    glaze(botFold, "#AF8152", 130, 0.04);

    // Subtle crisp paper origami crease lines
    resetBrush();
    brush.set("rotring", "#6B4C2D", 0.34);
    brush.line(432, 392, 528, 240);
    brush.line(770, 390, 665, 242);
    brush.line(176, 488, 370, 646);
    brush.line(1028, 486, 830, 646);
    brush.line(460, 872, 600, 922);
    brush.line(742, 874, 600, 922);
    // Warm waxy paper sheen streaks on sunlit flaps
    brush.set("2H", "#F2DCBA", 0.65);
    brush.line(235, 515, 295, 675);
    brush.line(548, 212, 644, 212);

    wire(topFlap, 0.48, INK);
    wire(leftFlap, 0.48, INK);
    wire(rightFlap, 0.48, INK);
    wire(botFlap, 0.48, INK);

    // ===== ORGANIC BLOOMING RIBBED EMERALD BANANA LEAF =====
    // Smooth 28-point lotus-like banana leaf with natural curved lobes & tiny authentic edge tear!
    const leafMain = [
      [598, 216], [648, 252], [706, 304], [768, 368], [848, 428],
      [918, 492], [946, 565], [938, 638], [898, 712], [858, 756],
      [818, 772], [835, 784], [776, 822], [692, 864], [600, 902],
      [508, 864], [422, 820], [344, 758], [292, 686], [258, 604],
      [268, 524], [308, 456], [378, 396], [442, 344], [504, 292], [552, 248],
    ];
    const leafCup = ellipsePts(600, 594, 232, 212, 0, 32);

    glaze(leafMain.map(([x, y]) => [x + 5, y + 7]), "#5D4226", 85, 0.08, 0.25);
    washPoly(leafMain, LEAF_MAIN, 255, 0.22);
    glaze(leafMain, LEAF_DEEP, 108, 0.04, 0.22);
    glaze(leafCup, LEAF_DEEP, 145, 0.07, 0.25);

    // Sunlit waxy gloss sheen along upper-left and upper-right leaf ridges
    glaze(
      [[598, 224], [712, 314], [778, 392], [698, 416], [598, 325]],
      LEAF_BRIGHT,
      145,
      0.04,
      0.2
    );
    glaze(
      [[272, 524], [378, 396], [445, 448], [362, 578], [262, 604]],
      LEAF_BRIGHT,
      138,
      0.04,
      0.2
    );
    glaze(
      [[432, 818], [600, 898], [768, 818], [688, 782], [600, 822], [510, 782]],
      "#5D9B5B",
      125,
      0.04,
      0.2
    );

    // Meticulous Gongbi parallel banana-leaf veins STRICTLY CLIPPED inside leafMain!
    resetBrush();
    // Central pale-jade midrib
    brush.set("rotring", LEAF_RIB, 1.15);
    clippedLine(598, 220, 599, 430, leafMain);
    clippedLine(600, 765, 600, 898, leafMain);

    // Dense parallel side veins radiating smoothly from the midrib
    brush.set("rotring", "#173A1F", 0.3);
    for (let y = 236; y <= 885; y += 15) {
      clippedLine(598, y, 240, y + 66, leafMain);
      clippedLine(598, y, 960, y + 66, leafMain);
    }
    // Delicate sunlit parallel sheen veins on the lit side
    brush.set("rotring", "#6FA968", 0.24);
    for (let y = 250; y <= 780; y += 26) {
      clippedLine(602, y - 3, 945, y + 60, leafMain);
    }

    wire(leafMain, 0.54, INK, 0.22);
  }

  function drawCoconutRiceMound() {
    // Organic fluffy dome of aromatic pandan-coconut rice
    const ricePts = [];
    for (let i = 0; i < 40; i++) {
      const a = i * 9;
      const bump = 1 + 0.03 * sin(a * 5 + 18) + 0.016 * cos(a * 8);
      ricePts.push([602 + cos(a) * 194 * bump, 590 + sin(a) * 176 * bump]);
    }
    glaze(ellipsePts(610, 608, 202, 184, 0, 36), "#102C17", 112, 0.11);
    washPoly(ricePts, RICE, 255, 0.28);
    glaze(ellipsePts(632, 640, 165, 130, 14, 30), RICE_SHADE, 125, 0.11);
    glaze(ellipsePts(548, 530, 118, 92, -16, 26), "#FFFDF7", 160, 0.09);

    // Individual delicate Gongbi coconut-rice grains softly sculpted over the mound
    resetBrush();
    for (let i = 0; i < 195; i++) {
      const ang = random(0, 360);
      const rad = sqrt(random()) * 176;
      const gx = 602 + cos(ang) * rad * 1.03;
      const gy = 590 + sin(ang) * rad * 0.92;
      if (dist(gx, gy, 540, 526) < 82) continue;
      const rot = random(0, 180);
      const len = random(6, 10.5);
      const dx = cos(rot) * len * 0.5;
      const dy = sin(rot) * len * 0.5;
      brush.set("rotring", gy > 622 ? "#C2B6A0" : "#D9CEB6", 0.34);
      brush.spline([[gx - dx, gy - dy], [gx + dy * 0.25, gy - dx * 0.25], [gx + dx, gy + dy]], 0.5);
    }

    // Fragrant knotted pandan leaf ribbon peeking tenderly beside the upper rice!
    const pandan = [[452, 444], [528, 408], [568, 422], [486, 462]];
    washPoly(pandan, "#468C48", 245, 0.15);
    wire(pandan, 0.35, INK, 0.15);
    wire(ricePts, 0.44, "#6D6050", 0.28);
  }

  function drawOrganicSambalPool() {
    // Voluptuous organic spoon-ladled crimson sambal cascading naturally down the rice slope!
    const sambalPts = [
      [444, 528], [454, 476], [492, 438], [546, 424], [606, 436],
      [648, 468], [674, 504], [662, 548], [628, 578], [608, 616],
      [562, 634], [516, 618], [478, 612], [452, 578],
    ];
    // Warm chili-oil halo seeping organically into the surrounding ivory coconut rice!
    glaze(
      sambalPts.map(([x, y]) => [558 + (x - 558) * 1.13, 528 + (y - 528) * 1.13]),
      "#E56B38",
      88,
      0.14,
      0.55
    );
    // Patient layered Gongbi crimson-lake mineral glazes (deep glowing mahogany heart)
    washPoly(sambalPts, SAMBAL, 248, 0.5);
    glaze(sambalPts, "#A21C16", 145, 0.08, 0.5);
    glaze(ellipsePts(552, 524, 86, 68, -18, 28), SAMBAL_DEEP, 155, 0.1);
    glaze(ellipsePts(542, 514, 52, 38, -22, 22), "#610F0A", 135, 0.08);
    // Secondary glossy sambal drip tongue hugging the lower rice slope
    glaze(ellipsePts(578, 594, 40, 26, 18, 18), "#9E1B14", 150, 0.07);

    // Translucent caramelized onion crescents (bawang merah) & chili seeds nestled in the sambal
    resetBrush();
    const onions = [
      [[488, 512], [522, 488], [562, 496]],
      [[526, 558], [564, 538], [606, 548]],
      [[502, 582], [538, 594], [578, 584]],
      [[564, 468], [602, 478], [628, 508]],
      [[474, 548], [496, 566], [522, 564]],
    ];
    for (const o of onions) {
      brush.set("rotring", "#F2A07E", 0.68);
      brush.spline(o, 0.65);
    }
    for (const [sx, sy] of [
      [506, 478], [548, 466], [592, 498], [518, 542], [568, 570], [620, 532], [482, 560], [552, 608],
    ]) {
      const seed = ellipsePts(sx, sy, 3.6, 2.3, random(0, 180), 8);
      washPoly(seed, "#F6C86E", 245);
      wire(seed, 0.24, "#5A1610");
    }

    // Crisp morning sunbeam wet-oil specular highlights across the sambal ridges
    washPoly([[482, 480], [516, 458], [556, 456], [536, 470], [496, 488]], SAMBAL_GLOSS, 200, 0.45);
    washPoly([[588, 476], [620, 488], [634, 512], [614, 502], [586, 486]], "#FCD5C0", 190, 0.45);
    washPoly([[548, 594], [574, 590], [586, 602], [560, 606]], "#F59C82", 165, 0.4);

    wire(sambalPts, 0.48, "#4B110D", 0.5);
  }

  function drawCucumberEggPeanutsBilis() {
    // 1. Three crisp overlapping cucumber rounds (upper-right)
    const slices = [
      { cx: 740, cy: 484, rx: 53, ry: 45, rot: -18 },
      { cx: 778, cy: 546, rx: 55, ry: 46, rot: 14 },
      { cx: 722, cy: 584, rx: 52, ry: 43, rot: -8 },
    ];
    for (const s of slices) {
      const outer = ellipsePts(s.cx, s.cy, s.rx, s.ry, s.rot, 32);
      const flesh = ellipsePts(s.cx, s.cy, s.rx - 7, s.ry - 6, s.rot, 28);
      const core = ellipsePts(s.cx, s.cy, s.rx * 0.46, s.ry * 0.46, s.rot, 22);
      glaze(ellipsePts(s.cx + 5, s.cy + 7, s.rx, s.ry, s.rot, 24), "#1A3C22", 85, 0.08);
      washPoly(outer, "#245F33", 255);
      washPoly(flesh, CUCUMBER_FLESH, 255);
      glaze(flesh, "#A4CE8A", 85, 0.05);
      washPoly(core, CUCUMBER_CORE, 245);
      for (let k = 0; k < 6; k++) {
        const a = s.rot + k * 60 + 15;
        const seed = ellipsePts(s.cx + cos(a) * s.rx * 0.26, s.cy + sin(a) * s.ry * 0.26, 6.2, 2.7, a, 10);
        washPoly(seed, "#FAF8E8", 235);
        wire(seed, 0.25, "#5B844D");
      }
      wire(outer, 0.48, INK);
      wire(flesh, 0.24, "#3C7244");
    }

    // 2. Crisp roasted peanuts with authentic papery toasted skin flecks (lower-left)
    const peanuts = [
      [482, 670, 22, 13, -24], [520, 694, 23, 14, 18], [454, 708, 21, 13, 32],
      [554, 720, 22, 13, -12], [498, 738, 24, 14, -40], [540, 670, 20, 12, 52],
      [430, 674, 20, 12, -5],  [578, 744, 21, 12, 26], [470, 758, 22, 13, 12],
      [518, 768, 20, 12, -28], [412, 638, 19, 12, 42], [442, 736, 20, 12, -18],
    ];
    for (let i = 0; i < peanuts.length; i++) {
      const [x, y, rx, ry, rot] = peanuts[i];
      const p = ellipsePts(x, y, rx, ry, rot, 18);
      glaze(ellipsePts(x + 3, y + 4, rx, ry, rot, 14), "#38200E", 75, 0.06);
      washPoly(p, i % 3 === 0 ? "#B87434" : PEANUT, 255);
      glaze(ellipsePts(x + 3, y + 3, rx * 0.72, ry * 0.62, rot, 14), PEANUT_DARK, 125, 0.05);
      washPoly(ellipsePts(x - 4, y - 3, rx * 0.42, ry * 0.32, rot, 10), "#EFC37E", 185);
      resetBrush();
      brush.set("rotring", "#683A14", 0.28);
      brush.line(x - cos(rot) * rx * 0.6, y - sin(rot) * rx * 0.6, x + cos(rot) * rx * 0.6, y + sin(rot) * rx * 0.6);
      wire(p, 0.4, INK);
    }

    // 3. Crispy fried golden-silver ikan bilis (anchovies) nestled beside the sambal & peanuts!
    const anchovies = [
      { x: 430, y: 576, rot: -48, len: 54 }, { x: 454, y: 618, rot: -16, len: 58 },
      { x: 402, y: 540, rot: -74, len: 50 }, { x: 416, y: 604, rot: 22,  len: 52 },
      { x: 478, y: 636, rot: -62, len: 48 }, { x: 444, y: 490, rot: -112, len: 48 },
      { x: 496, y: 618, rot: 14,  len: 46 }, { x: 390, y: 576, rot: -30, len: 48 },
      { x: 464, y: 646, rot: 42,  len: 44 }, { x: 424, y: 518, rot: -55, len: 46 },
    ];
    for (const a of anchovies) {
      const L = a.len;
      const raw = [
        [-L * 0.5, 0], [-L * 0.22, -L * 0.13], [L * 0.12, -L * 0.11], [L * 0.38, -L * 0.04],
        [L * 0.56, -L * 0.15], [L * 0.46, 0], [L * 0.56, L * 0.15], [L * 0.38, L * 0.05],
        [L * 0.1, L * 0.12], [-L * 0.24, L * 0.11],
      ];
      const pts = raw.map(([u, v]) => [
        a.x + u * cos(a.rot) - v * sin(a.rot),
        a.y + u * sin(a.rot) + v * cos(a.rot),
      ]);
      washPoly(pts, BILIS, 255, 0.16);
      glaze(pts, BILIS_DARK, 110, 0.03, 0.16);
      resetBrush();
      brush.set("rotring", "#F0D8AE", 0.42);
      brush.line(
        a.x - L * 0.32 * cos(a.rot), a.y - L * 0.32 * sin(a.rot),
        a.x + L * 0.26 * cos(a.rot), a.y + L * 0.26 * sin(a.rot)
      );
      washPoly(ellipsePts(a.x - L * 0.36 * cos(a.rot), a.y - L * 0.36 * sin(a.rot), 2.2, 2.2, 0, 8), INK, 255);
      wire(pts, 0.36, INK, 0.16);
    }

    // 4. Pristine half hard-boiled egg nestled at lower-right
    const ex = 678, ey = 696, erot = -28;
    const white = ellipsePts(ex, ey, 81, 63, erot, 36);
    const yolk = ellipsePts(ex + 8, ey + 4, 43, 35, erot, 30);
    glaze(ellipsePts(ex + 8, ey + 10, 83, 65, erot, 32), "#2B3222", 95, 0.1);
    washPoly(white, "#FAF7EE", 255);
    glaze(ellipsePts(ex - 2, ey - 2, 72, 54, erot, 28), "#E7DEC8", 80, 0.06);
    washPoly(ellipsePts(ex - 14, ey - 10, 56, 40, erot, 24), "#FFFFFF", 175);
    washPoly(yolk, YOLK, 255);
    glaze(ellipsePts(ex + 12, ey + 8, 37, 29, erot, 24), YOLK_DEEP, 118, 0.07);
    glaze(ellipsePts(ex - 4, ey - 6, 18, 12, erot, 18), "#FCE392", 185, 0.05);
    wire(yolk, 0.42, "#8F5A14");
    wire(white, 0.52, INK);
  }

  function drawRubberBandAndSmoothPorcelainSpoon() {
    // Unlooped iconic crimson rubber band resting gracefully on bottom-left marble
    const rbLoop = [
      [184, 916], [220, 876], [282, 872], [332, 898],
      [342, 942], [298, 976], [238, 962], [196, 988],
      [166, 956], [184, 916],
    ];
    resetBrush();
    brush.set("rotring", "#968572", 1.1);
    brush.spline(rbLoop.map(([x, y]) => [x + 5, y + 6]), 0.65);
    brush.set("rotring", "#C92E28", 1.6);
    brush.spline(rbLoop, 0.65);
    brush.set("rotring", "#F27D6C", 0.45);
    brush.spline(rbLoop.map(([x, y]) => [x - 1.5, y - 1.5]), 0.65);
    brush.set("rotring", "#5A1410", 0.32);
    brush.spline(rbLoop.map(([x, y]) => [x + 1.5, y + 1.5]), 0.65);

    // Smooth curved Malaysian kopitiam porcelain soup spoon (bottom-right)
    const sRot = -38, sx = 934, sy = 928;
    const tx = (u, v) => [
      sx + u * cos(sRot) - v * sin(sRot),
      sy + u * sin(sRot) + v * cos(sRot),
    ];
    // Smooth 30-pt porcelain spoon bowl + tapered handle
    const spoonPoly = [];
    for (let a = 110; a <= 250; a += 14) {
      spoonPoly.push(tx(-58 + cos(a) * 62, sin(a) * 46));
    }
    spoonPoly.push(
      tx(-22, -40), tx(8, -22), tx(38, -16), tx(118, -14),
      tx(136, -8), tx(140, 0), tx(136, 8), tx(118, 14),
      tx(38, 16), tx(8, 22), tx(-22, 40)
    );
    const bowlInner = ellipsePts(tx(-56, 0)[0], tx(-56, 0)[1], 46, 31, sRot, 26);

    glaze(spoonPoly.map(([x, y]) => [x + 8, y + 10]), "#756550", 70, 0.12, 0.25);
    washPoly(spoonPoly, "#FBF8F0", 255, 0.25);
    glaze(bowlInner, "#E2DACB", 125, 0.08, 0.2);
    washPoly(ellipsePts(tx(-66, -10)[0], tx(-66, -10)[1], 24, 10, sRot, 16), "#FFFFFF", 190);

    // Delicate green kopitiam floral sprig painted along porcelain handle
    resetBrush();
    brush.set("rotring", "#3B7A50", 0.45);
    const pA = tx(34, 0), pB = tx(110, 0);
    brush.line(pA[0], pA[1], pB[0], pB[1]);
    for (const u of [54, 78, 100]) {
      const c = tx(u, 0);
      washPoly(ellipsePts(c[0], c[1], 5.6, 3.2, sRot + 38, 10), "#3B7A50", 235);
      washPoly(ellipsePts(c[0], c[1], 5.6, 3.2, sRot - 38, 10), "#3B7A50", 235);
    }
    wire(spoonPoly, 0.48, INK, 0.25);
    wire(bowlInner, 0.28, "#8F8678");
  }

  function drawPandanSteamWisps() {
    // Graceful sheer warm plumes of fragrant coconut-pandan steam lifting upward
    const plumes = [
      [[540, 462], [514, 372], [552, 282], [524, 184], [556, 108]],
      [[618, 444], [650, 348], [612, 248], [650, 152], [628, 86]],
      [[582, 408], [566, 308], [602, 204], [574, 118]],
    ];
    for (const p of plumes) {
      const left = [], right = [];
      for (let i = 0; i < p.length; i++) {
        const w = lerp(12, 30, i / (p.length - 1));
        left.push([p[i][0] - w, p[i][1]]);
        right.push([p[i][0] + w, p[i][1]]);
      }
      glaze(left.concat(right.reverse()), "#FFFDF6", 46, 0.25, 0.65);
      resetBrush();
      brush.set("2H", "#FFF9EC", 0.6);
      brush.spline(p, 0.78);
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(101);
    noiseSeed(101);

    drawSilkAndMarbleGround();
    drawWaxPaperAndBananaLeaf();
    drawCoconutRiceMound();
    drawCucumberEggPeanutsBilis();
    drawOrganicSambalPool();
    drawRubberBandAndSmoothPorcelainSpoon();
    drawPandanSteamWisps();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
