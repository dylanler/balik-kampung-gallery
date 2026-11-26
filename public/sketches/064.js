(function () {
  // Scene 064: Nasi Kandar Flooded With Kuah Campur
  // Style: Kiln-Pooled Glaze Ceramic Charger (inspired by BrushArena 089)

  const P = {
    terracotta: "#7a341c",
    terraDark: "#4a1e16",
    white: "#fff6e4",
    rice: "#fffcf4",
    cobalt: "#174bad",
    turmeric: "#edc52b",
    dhal: "#d98a24",
    curryRed: "#9e2a1c",
    curryBright: "#cc3a1e",
    kicap: "#592a18",
    kicapDeep: "#36160b",
    okra: "#24885b",
    okraBright: "#4d9446",
    chicken: "#c86624",
    chickenDark: "#7a2c10",
    yolk: "#eb6618",
    manganese: "#341c28"
  };

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function glaze(col, opacity = 185, bleed = 0.14, outline = true, penWt = 0.36) {
    brush.noWash();
    brush.noHatch();
    brush.fill(col, opacity);
    brush.fillBleed(bleed, "out");
    brush.fillTexture(0.5, 0.7);
    if (outline) {
      brush.set("pen", P.manganese, penWt);
    } else {
      brush.noStroke();
    }
  }

  function shape(pts, col, opacity = 185, curvature = 0.28, bleed = 0.14, outline = true, penWt = 0.36) {
    glaze(col, opacity, bleed, outline, penWt);
    brush.beginShape(curvature);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(true);
    brush.noFill();
  }

  function strokeLine(pts, col = P.manganese, weight = 0.38) {
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.set("pen", col, weight);
    brush.spline(pts, 0.55);
  }

  function oval(x, y, rx, ry, col, opacity = 190, bleed = 0.12, outline = true, penWt = 0.36) {
    push();
    translate(x, y);
    scale(1, ry / rx);
    glaze(col, opacity, bleed, outline, penWt);
    brush.circle(0, 0, rx, 0.04);
    brush.noFill();
    pop();
  }

  function ring(radius, col, weight) {
    brush.noFill();
    brush.noWash();
    brush.set("pen", col, weight);
    brush.circle(600, 600, radius, 0.002);
  }

  function curryLeaf(x, y, ang, len, col = P.okra) {
    push();
    translate(x, y);
    rotate(ang);
    shape(
      [
        [0, 0], [-len * 0.26, -len * 0.36], [-len * 0.16, -len * 0.78],
        [0, -len], [len * 0.27, -len * 0.56], [len * 0.14, -len * 0.18]
      ],
      col,
      190,
      0.34,
      0.12,
      true,
      0.24
    );
    strokeLine([[0, 0], [1, -len * 0.45], [0, -len * 0.88]], P.manganese, 0.18);
    pop();
  }

  function spiceRosette(x, y, radius, col) {
    push();
    translate(x, y);
    for (let i = 0; i < 6; i++) {
      push();
      rotate(i * 60 + 15);
      shape(
        [
          [-radius * 0.2, 2], [-radius * 0.65, -radius * 0.25], [-radius * 0.52, -radius * 0.82],
          [0, -radius], [radius * 0.52, -radius * 0.82], [radius * 0.65, -radius * 0.25], [radius * 0.2, 2]
        ],
        col,
        185,
        0.55,
        0.1,
        true,
        0.22
      );
      pop();
    }
    oval(0, 0, radius * 0.38, radius * 0.34, P.turmeric, 205, 0.08, true, 0.22);
    strokeLine([[-radius * 0.2, 0], [0, -radius * 0.18], [radius * 0.2, 0], [0, radius * 0.18]], P.manganese, 0.22);
    pop();
  }

  function acanthusSpray() {
    shape(
      [
        [0, 34], [-18, 16], [-38, 10], [-30, -3],
        [-48, -18], [-30, -21], [-39, -40], [-18, -33],
        [-22, -58], [-7, -49], [0, -75], [9, -49],
        [25, -57], [20, -33], [41, -39], [31, -17],
        [49, -11], [30, 1], [37, 13], [16, 19]
      ],
      P.okra,
      180,
      0.26,
      0.12,
      true,
      0.22
    );
    strokeLine([[0, 32], [0, 6], [-2, -26], [0, -64]], P.cobalt, 0.26);
    for (const s of [-1, 1]) {
      strokeLine([[0, 8], [s * 15, -3], [s * 30, -12]], P.manganese, 0.16);
      strokeLine([[0, -16], [s * 14, -25], [s * 27, -32]], P.manganese, 0.16);
    }
  }

  function drawOkraPod(cx, cy, ang, len) {
    push();
    translate(cx, cy);
    rotate(ang);
    brush.noStroke();
    brush.wash("#196642", 240);
    brush.beginShape(0.32);
    const pts = [
      [-len * 0.5, -6], [-len * 0.42, -19], [-len * 0.1, -23],
      [len * 0.28, -17], [len * 0.52, -3], [len * 0.54, 4],
      [len * 0.26, 17], [-len * 0.12, 22], [-len * 0.44, 18], [-len * 0.52, 6]
    ];
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(true);
    brush.noWash();

    shape(pts, P.okra, 215, 0.32, 0.12, true, 0.45);
    shape(
      [[-len * 0.36, -11], [-len * 0.05, -14], [len * 0.3, -8], [len * 0.18, -2], [-len * 0.28, -3]],
      P.okraBright,
      195,
      0.3,
      0.08,
      false
    );
    shape([[-len * 0.56, -12], [-len * 0.44, -16], [-len * 0.44, 16], [-len * 0.56, 12]], P.dhal, 225, 0.15, 0.06, true, 0.38);
    strokeLine([[-len * 0.44, -8], [-len * 0.05, -10], [len * 0.44, -2]], P.manganese, 0.34);
    strokeLine([[-len * 0.44, 7], [-len * 0.05, 9], [len * 0.44, 2]], P.manganese, 0.34);
    strokeLine([[-len * 0.25, -14], [len * 0.15, -12]], P.white, 0.5);
    pop();
  }

  function drawAyamGorengBerempah() {
    push();
    translate(612, 536);
    rotate(-26);

    // Rich shadow beneath drumstick
    shape(
      [[-150, 24], [-72, -52], [64, -44], [156, 14], [114, 68], [-28, 82], [-142, 62]],
      P.kicapDeep,
      165,
      0.35,
      0.22,
      false
    );

    // Crisp opaque ivory exposed knuckle bone at right end!
    brush.noStroke();
    brush.wash(P.rice, 255);
    brush.beginShape(0.28);
    const bonePts = [[102, -13], [158, -23], [178, -14], [182, 4], [168, 22], [150, 17], [102, 15]];
    for (const [x, y] of bonePts) brush.vertex(x, y);
    brush.endShape(true);
    brush.noWash();
    shape(bonePts, P.white, 195, 0.28, 0.05, true, 0.48);
    strokeLine([[148, -14], [166, -7], [164, 11]], P.manganese, 0.34);

    // Bold opaque golden-russet base + layered crispy berempah glazes!
    const meatPts = [
      [-154, 8], [-132, -46], [-68, -78], [18, -72],
      [86, -42], [126, -16], [126, 17], [80, 46],
      [12, 68], [-74, 70], [-136, 48]
    ];
    brush.noStroke();
    brush.wash(P.chicken, 245);
    brush.beginShape(0.38);
    for (const [x, y] of meatPts) brush.vertex(x, y);
    brush.endShape(true);
    brush.noWash();

    shape(meatPts, P.chicken, 215, 0.38, 0.14, true, 0.55);
    shape([[-124, -18], [-66, -60], [20, -54], [68, -22], [22, 12], [-68, 14]], P.curryRed, 165, 0.4, 0.16, false);
    shape([[-98, 20], [-20, 6], [62, 14], [38, 52], [-58, 56]], P.chickenDark, 195, 0.38, 0.14, false);
    shape([[-100, -36], [-38, -58], [24, -44], [6, -22], [-74, -16]], P.turmeric, 185, 0.4, 0.1, false);

    // Crunchy fried spice crumbs (serdak) & crisp browned edges
    for (let i = 0; i < 28; i++) {
      const cx = random(-118, 94);
      const cy = random(-48, 48);
      const col = i % 3 === 0 ? P.turmeric : i % 3 === 1 ? P.chickenDark : P.curryBright;
      oval(cx, cy, random(5.5, 13), random(4, 9), col, 225, 0.06, false);
    }
    strokeLine([[-142, 4], [-114, -42], [-44, -68], [40, -58], [116, -16]], P.manganese, 0.56);
    strokeLine([[-132, 40], [-64, 62], [22, 60], [104, 24]], P.manganese, 0.52);
    strokeLine([[-94, -12], [-34, -24], [30, -14], [80, 2]], P.manganese, 0.36);

    // Crispy dark-green fried curry leaves clinging atop the drumstick
    curryLeaf(-28, -8, -42, 46, "#195c36");
    curryLeaf(26, 16, 38, 40, "#195c36");
    pop();
  }

  function drawSaltedEgg() {
    const ex = 418;
    const ey = 716;
    push();
    translate(ex, ey);
    rotate(-18);
    // Opaque snowy albumen so the halved salted duck egg pops cleanly off the yellow dhal!
    brush.noStroke();
    brush.wash("#d6e2dc", 255);
    brush.beginShape(0.2);
    for (let a = 0; a < 360; a += 15) brush.vertex(62 * cos(a), 47 * sin(a));
    brush.endShape(true);
    brush.wash(P.rice, 255);
    brush.beginShape(0.2);
    for (let a = 0; a < 360; a += 15) brush.vertex(54 * cos(a), 40 * sin(a));
    brush.endShape(true);
    brush.wash(P.yolk, 255);
    brush.beginShape(0.2);
    for (let a = 0; a < 360; a += 15) brush.vertex(4 + 29 * cos(a), 23 * sin(a));
    brush.endShape(true);
    brush.noWash();

    oval(0, 0, 62, 47, "#dce6e0", 120, 0.05, true, 0.52);
    oval(0, 0, 54, 40, P.rice, 110, 0.04, true, 0.35);
    oval(4, 1, 29, 23, P.yolk, 220, 0.12, true, 0.42);
    oval(-1, -4, 14, 10, P.turmeric, 195, 0.08, false);
    strokeLine([[-10, -10], [4, -13], [14, -7]], P.white, 0.58);
    pop();
  }

  function drawBrassLadle() {
    // Pouring glossy crimson fish curry stream arcing directly onto the white rice!
    shape(
      [[564, 286], [582, 286], [592, 378], [598, 466], [568, 468], [566, 376]],
      P.curryBright,
      230,
      0.35,
      0.16,
      true,
      0.34
    );
    strokeLine([[573, 292], [579, 376], [583, 456]], P.turmeric, 0.55);

    // Hammered gleaming brass Penang Nasi Kandar ladle!
    brush.noStroke();
    brush.wash(P.dhal, 252);
    brush.beginShape(0.35);
    const bowlPts = [[496, 224], [588, 206], [612, 248], [586, 298], [522, 296], [490, 260]];
    for (const [x, y] of bowlPts) brush.vertex(x, y);
    brush.endShape(true);
    brush.noWash();

    shape(bowlPts, P.dhal, 215, 0.35, 0.06, true, 0.52);
    shape([[514, 238], [582, 228], [592, 268], [534, 276]], P.curryRed, 235, 0.35, 0.14, true, 0.36);

    // Slender curving brass handle arching gracefully off upper plate rim
    brush.noStroke();
    brush.wash(P.turmeric, 250);
    brush.polygon([[462, 128], [488, 120], [530, 228], [508, 236]]);
    brush.noWash();
    shape([[462, 128], [488, 120], [530, 228], [508, 236]], P.dhal, 175, 0.12, 0.05, true, 0.48);
    strokeLine([[474, 128], [516, 230]], P.white, 0.45);
    strokeLine([[508, 242], [546, 224], [592, 238]], P.white, 0.58);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(6489);
    noiseSeed(6489);

    // 1. UNGLAZED TERRACOTTA EARTHENWARE CORNERS
    brush.noStroke();
    brush.wash(P.terracotta, 255);
    brush.rect(0, 0, 1200, 1200);
    brush.noWash();
    brush.fill(P.terraDark, 108);
    brush.fillTexture(0.72, 0.45);
    brush.rect(0, 0, 1200, 1200);
    brush.noFill();
    brush.set("spray", "#a84e2b", 0.6);
    for (let i = 0; i < 85; i++) {
      const x = random(1200);
      const y = random(1200);
      if (dist(x, y, 600, 600) > 545) {
        brush.line(x, y, x + random(14, 38), y + random(-12, 12));
      }
    }

    // 2. GRAND MILKY TIN-WHITE CERAMIC CHARGER PLATE & PENANG GARLAND RIM
    brush.noStroke();
    brush.wash(P.manganese, 118);
    brush.circle(610, 614, 554, 0.002);
    brush.wash(P.white, 255);
    brush.circle(600, 600, 548, 0.002);
    brush.noWash();

    ring(540, P.chicken, 0.45);
    ring(531, P.cobalt, 0.8);
    ring(519, P.turmeric, 0.74);
    ring(509, P.cobalt, 0.28);
    ring(396, P.cobalt, 0.7);
    ring(385, P.turmeric, 0.68);
    ring(376, P.manganese, 0.3);

    for (let i = 0; i < 16; i++) {
      push();
      translate(600, 600);
      rotate(i * 22.5);
      strokeLine([[-86, -454], [-44, -475], [0, -448], [44, -430], [86, -454]], P.cobalt, 0.38);
      strokeLine([[-80, -460], [-42, -480], [-2, -454], [42, -436], [80, -460]], P.turmeric, 0.3);

      if (i % 2 === 0) {
        push();
        translate(0, -449);
        acanthusSpray();
        pop();
        curryLeaf(-54, -448, -48, 34, P.turmeric);
        curryLeaf(54, -450, 52, 34, P.okra);
      } else {
        curryLeaf(-26, -456, -62, 46, P.okra);
        curryLeaf(26, -448, 62, 46, P.okra);
        spiceRosette(0, -463, 28, i % 4 === 1 ? P.curryRed : P.cobalt);
        oval(-49, -446, 11, 11, P.turmeric, 195, 0.08, true, 0.22);
        oval(48, -444, 11, 11, P.curryRed, 195, 0.08, true, 0.22);
      }
      pop();
    }

    for (let i = 0; i < 72; i++) {
      const a = i * 5;
      oval(600 + 500 * cos(a), 600 + 500 * sin(a), 2.8, 2.8, i % 3 === 0 ? P.turmeric : P.cobalt, 220, 0.04, false);
    }

    // 3. FLOODED KUAH CAMPUR BANJIR (RICH POOLED KILN-GLAZE CURRIES!)
    shape(
      [[268, 608], [328, 530], [468, 556], [588, 650], [674, 780], [612, 912], [468, 920], [348, 850], [268, 742]],
      P.dhal,
      195,
      0.55,
      0.36,
      false
    );
    shape([[308, 652], [425, 610], [548, 708], [572, 855], [408, 874], [318, 782]], P.turmeric, 185, 0.55, 0.34, false);

    shape(
      [[276, 496], [374, 338], [532, 282], [682, 318], [728, 448], [628, 590], [468, 625], [318, 605]],
      P.curryRed,
      215,
      0.55,
      0.36,
      false
    );
    shape([[340, 424], [492, 332], [632, 376], [614, 518], [440, 560], [330, 512]], P.curryBright, 175, 0.55, 0.34, false);

    shape(
      [[635, 360], [788, 368], [906, 495], [924, 652], [860, 804], [730, 902], [582, 898], [530, 758], [592, 590]],
      P.kicap,
      225,
      0.55,
      0.36,
      false
    );
    shape([[678, 466], [852, 520], [880, 686], [782, 832], [628, 822], [612, 665]], P.kicapDeep, 175, 0.55, 0.32, false);

    // Glossy spiced-oil marbles & curry river streamlines
    const oilBeads = [
      [382, 465, 16, 11], [462, 398, 12, 9], [748, 695, 18, 12],
      [698, 792, 15, 10], [505, 825, 17, 11], [822, 625, 14, 10],
      [352, 655, 13, 9], [615, 845, 15, 10]
    ];
    for (const [ox, oy, rx, ry] of oilBeads) {
      oval(ox, oy, rx, ry, P.curryBright, 190, 0.14, false);
      strokeLine([[ox - rx * 0.5, oy - ry * 0.2], [ox + rx * 0.4, oy - ry * 0.4]], P.turmeric, 0.34);
    }

    // 4. LUMINOUS STEAMING WHITE RICE ISLAND AT THE HEART OF THE FLOODED CURRIES!
    const ricePts = [
      [428, 548], [508, 460], [636, 464], [718, 538],
      [730, 652], [654, 734], [522, 744], [435, 674]
    ];
    // Crisp opaque warm-white base so the rice genuinely stands out amidst the rich banjir gravies!
    brush.noStroke();
    brush.wash(P.rice, 250);
    brush.beginShape(0.45);
    for (const [x, y] of ricePts) brush.vertex(x, y);
    brush.endShape(true);
    brush.noWash();
    // Curry soaking into the lower rim of the rice island!
    shape([[446, 650], [538, 728], [656, 712], [716, 636], [662, 682], [538, 692]], P.dhal, 155, 0.45, 0.24, false);
    shape([[454, 520], [532, 472], [620, 480], [585, 535], [472, 546]], P.curryBright, 130, 0.45, 0.24, false);

    // Individual rice grains sketched delicately in warm manganese
    brush.set("pen", "#8c7464", 0.28);
    for (let i = 0; i < 82; i++) {
      const a = random(360);
      const r = Math.pow(random(), 0.58) * 116;
      const rx = 578 + cos(a) * r;
      const ry = 602 + sin(a) * r * 0.85;
      const ang = random(180);
      brush.line(rx - cos(ang) * 4.5, ry - sin(ang) * 4.5, rx + cos(ang) * 4.5, ry + sin(ang) * 4.5);
    }

    // 5. HERO DISHES CROWNED OVER THE FLOODED RICE
    // Golden turmeric spiced cabbage (kubis goreng kunyit) at upper-left
    brush.noStroke();
    brush.wash(P.turmeric, 245);
    const cabPts = [[346, 486], [428, 430], [502, 464], [508, 546], [434, 582], [354, 556]];
    brush.beginShape(0.42);
    for (const [x, y] of cabPts) brush.vertex(x, y);
    brush.endShape(true);
    brush.noWash();
    shape(cabPts, P.turmeric, 210, 0.42, 0.14, true, 0.45);
    strokeLine([[370, 492], [426, 464], [482, 494]], P.manganese, 0.34);
    strokeLine([[380, 526], [438, 502], [488, 530]], P.manganese, 0.34);
    strokeLine([[394, 556], [446, 538], [480, 554]], P.dhal, 0.44);
    for (let i = 0; i < 16; i++) {
      oval(random(372, 484), random(456, 558), 3.0, 3.0, i % 3 === 0 ? P.curryBright : P.manganese, 230, 0.02, false);
    }

    // Three vivid emerald ribbed Okra pods (bendi) angled at upper-right
    drawOkraPod(745, 442, -32, 144);
    drawOkraPod(784, 488, -14, 148);
    drawOkraPod(770, 544, 8, 134);

    // Crisp halved Salted Duck Egg (telur masin) at lower-left
    drawSaltedEgg();

    // Braised beef kicap chunks & sliced red chili rings at lower-right
    const beefChunks = [[682, 748, 38, 27], [750, 710, 34, 25], [730, 776, 30, 23]];
    for (const [bx, by, rx, ry] of beefChunks) {
      brush.noStroke();
      brush.wash(P.kicapDeep, 245);
      brush.beginShape(0.3);
      for (let a = 0; a < 360; a += 20) brush.vertex(bx + rx * cos(a), by + ry * sin(a));
      brush.endShape(true);
      brush.noWash();
      oval(bx, by, rx, ry, P.kicap, 195, 0.12, true, 0.44);
      strokeLine([[bx - rx * 0.4, by - ry * 0.3], [bx + rx * 0.3, by - ry * 0.2]], P.dhal, 0.44);
    }
    for (const [cx, cy] of [[545, 760], [580, 778], [518, 786]]) {
      oval(cx, cy, 11, 8, P.curryBright, 240, 0.04, true, 0.36);
      oval(cx, cy, 4.5, 3.2, P.turmeric, 240, 0.02, false);
    }

    // Hero Crispy Ayam Goreng Berempah Drumstick crowning the center!
    drawAyamGorengBerempah();

    // Gleaming brass Nasi Kandar ladle pouring crimson kuah from above!
    drawBrassLadle();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
