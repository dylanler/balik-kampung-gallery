(function () {
  // Scene 011 (HERO): Plastic Bottle Soccer & Slipper Goalposts
  // Style: Rotoscope Onion-Skin Film Frame (inspired by BrushArena ref 008.js)

  const INK = "#221a2b";
  const INDIGO = "#343a66";
  const BLUE_SLIP = "#2c6ea8";
  const BLUE_DARK = "#1a4874";
  const CREAM_SLIP = "#f9f4e7";
  const TARMAC = "#645f5c";
  const GRASS = "#4d7c46";
  const GRASS_DARK = "#345930";
  const SUN_GOLD = "#fce2a6";

  function rotPts(pts, cx, cy, deg, dx = 0, dy = 0, sx = 1, sy = 1) {
    const a = (deg * Math.PI) / 180;
    const c = Math.cos(a), s = Math.sin(a);
    return pts.map(([x, y]) => {
      const px = x * sx, py = y * sy;
      return [cx + dx + px * c - py * s, cy + dy + px * s + py * c];
    });
  }

  function shapeOf(pts, curv = 0.3) {
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(true);
  }

  function solid(pts, col, op = 255, curv = 0.3) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, op);
    shapeOf(pts, curv);
    brush.noWash();
  }

  function streak(pts, col, dist, ang, curv = 0.3, w = 0.55) {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.hatchStyle("marker", col, w);
    brush.hatch(dist, ang, { rand: 0.12 });
    shapeOf(pts, curv);
    brush.noHatch();
  }

  function wc(pts, col, op, bleed = 0.26, curv = 0.4) {
    brush.noStroke();
    brush.noHatch();
    brush.noWash();
    brush.fill(col, op);
    brush.fillBleed(bleed);
    brush.fillTexture(0.45, 0.35);
    shapeOf(pts, curv);
    brush.noFill();
  }

  function ink(pts, closed, col = INK, w = 1.15, jit = 1.6, passes = 2, curv = 0.45) {
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    for (let k = 0; k < passes; k++) {
      const ox = k === 0 ? 0 : random(-3.4, 3.4);
      const oy = k === 0 ? 0 : random(-3.0, 3.0);
      const j = k === 0 ? jit : jit * 1.3;
      const q = pts.map((p) => [p[0] + ox + random(-j, j), p[1] + oy + random(-j, j)]);
      if (closed) q.push([q[0][0], q[0][1]]);
      brush.set("pen", col, k === 0 ? w : w * 0.62);
      brush.spline(q, curv);
    }
    brush.noStroke();
  }

  function ovalPts(cx, cy, rx, ry, n = 20) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
    }
    return out;
  }

  function puffBlob(cx, cy, r, n = 10) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const rr = r * random(0.76, 1.2);
      out.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.72]);
    }
    return out;
  }

  // Smooth anatomical oval-curve Malaysian Selipar Jepun (Japanese Flip-Flop)!
  function drawSlipper(cx, cy, tiltDeg, scaleX, scaleY, flipX = 1) {
    const tf = (pts) => rotPts(pts, cx, cy, tiltDeg, 0, 0, scaleX * flipX, scaleY);

    // Build smooth 24-pt authentic kidney-oval flip-flop footbed
    const footRaw = [];
    for (let i = 0; i < 24; i++) {
      const t = (i / 24) * Math.PI * 2;
      const ct = Math.cos(t), st = Math.sin(t);
      // Slight wider toe on right (+x), gently tapered heel on left (-x)
      const rx = 118;
      const ry = 42 + 6 * ct - 4 * Math.sin(2 * t);
      footRaw.push([ct * rx, st * ry]);
    }
    const soleBotRaw = footRaw.map(([x, y]) => [x, y + 17]);

    // Dramatic stretched golden-hour indigo cast shadow extending lower-right!
    const shad = tf([
      [-116, 22], [118, 12], [255, 68], [195, 114], [-35, 106], [-134, 62]
    ]);
    solid(shad, INDIGO, 232, 0.4);

    // Thick blue rubber lower outsole layer (iconic Selipar Jepun white-top / blue-bottom!)
    const soleBot = tf(soleBotRaw);
    solid(soleBot, BLUE_DARK, 255, 0.45);
    const soleMid = tf(footRaw.map(([x, y]) => [x, y + 9]));
    solid(soleMid, BLUE_SLIP, 255, 0.45);

    // Smooth cream-white rubber foam footbed top
    const footbed = tf(footRaw);
    solid(footbed, CREAM_SLIP, 255, 0.45);
    streak(footbed, "#e7dec8", 11, 22, 0.4, 0.45);

    // Soft cast shadow of Y-strap onto the white foam footbed
    const strapShad = tf([
      [-48, 4], [24, -12], [68, 14], [10, 32], [-54, 24]
    ]);
    solid(strapShad, "#c8d6e3", 195, 0.45);

    // Subtle classic blue double-pinstripe trim just inside footbed rim
    const trimPts = footRaw.slice(0, 14).map(([x, y]) => [x * 0.93, y * 0.88]);
    ink(tf(trimPts), false, BLUE_SLIP, 0.95, 0.9, 1, 0.45);

    // Iconic Arched Blue Rubber Y-Strap (rear arm + front curved arm + toe plug)
    const strapBack = tf([
      [44, -8], [16, -54], [-22, -68], [-54, -44], [-72, -4],
      [-55, 0], [-36, -34], [-14, -48], [18, -30], [38, 0]
    ]);
    solid(strapBack, BLUE_DARK, 255, 0.45);

    const strapFront = tf([
      [54, 4], [26, -48], [-16, -68], [-42, -52], [-22, -6],
      [-2, 24], [16, 20], [-6, -24], [-12, -46], [12, -32], [38, 12]
    ]);
    solid(strapFront, BLUE_SLIP, 255, 0.45);
    // Sunlit sky-blue highlight ridge along top of Y-strap
    solid(tf([[42, -16], [18, -50], [-14, -64], [-34, -52], [-12, -54], [16, -40], [38, -8]]), "#66aee6", 220, 0.4);

    // Blue circular toe-post button
    solid(tf(ovalPts(48, 5, 10, 7, 12)), BLUE_DARK, 255, 0.4);

    // Hand-traced wobbly doubled rotoscope outlines
    ink(footbed, true, INK, 1.35, 1.5, 2, 0.45);
    ink(tf(soleBotRaw.slice(0, 13)), false, INK, 1.1, 1.3, 2, 0.45);
    ink(strapBack, false, INK, 1.15, 1.2, 2, 0.45);
    ink(strapFront, true, INK, 1.25, 1.3, 2, 0.45);
  }

  // ---------- Hero 1.5L Crunched Clear Plastic Water Bottle (local coords) ----------
  const bottleBody = [
    [-112, -30], [-82, -38], [-42, -32], [-10, -44], [30, -40],
    [66, -34], [92, -22], [110, -14], [112, 14], [92, 24],
    [62, 36], [24, 32], [-14, 42], [-50, 34], [-86, 38], [-114, 26], [-118, 0]
  ];
  const bottleLabel = [[-28, -37], [26, -38], [32, 34], [-24, 39]];
  const bottleCap = [[110, -15], [136, -15], [138, 15], [110, 15]];

  function drawBottleAt(cx, cy, deg, sc = 1) {
    const tf = (pts) => rotPts(pts, cx, cy, deg, 0, 0, sc, sc);

    // Translucent clear plastic sparkling with golden-hour rim light
    solid(tf(bottleBody), "#e4f4fc", 215, 0.4);
    wc(tf(bottleBody), SUN_GOLD, 95, 0.16, 0.4);
    streak(tf(bottleBody), "#8ec4e6", 12, deg + 90, 0.35, 0.45);

    // Crushed plastic facet creases & indigo underside refraction
    solid(tf([[-66, -32], [-42, -6], [-60, 28], [-82, 8]]), "#88b2d0", 170, 0.3);
    solid(tf([[42, -30], [66, -10], [54, 26], [32, 4]]), INDIGO, 140, 0.3);
    solid(tf([[-106, 14], [-40, 22], [44, 22], [96, 14], [62, 35], [-14, 41], [-86, 37]]), "#79a4c4", 155, 0.35);

    // Iconic Malaysian blue-and-white mineral water waist label
    solid(tf(bottleLabel), BLUE_SLIP, 245, 0.15);
    solid(tf([[-14, -36], [10, -36], [14, 34], [-10, 36]]), "#f4fbff", 238, 0.1);
    solid(tf([[-8, -14], [6, -14], [8, 14], [-6, 14]]), "#3a89ce", 220, 0.1);

    // Bright blue grooved plastic screw cap
    solid(tf(bottleCap), BLUE_DARK, 255, 0.15);
    solid(tf([[112, -14], [136, -14], [136, -2], [112, -2]]), "#4498df", 255, 0.1);

    // Blazing sunset specular highlight streak along upper clear plastic!
    solid(tf([[-96, -26], [-34, -29], [44, -30], [88, -18], [82, -8], [36, -18], [-38, -18], [-92, -16]]), "#ffffff", 248, 0.35);

    // Crisp doubled felt-tip contours & plastic crinkle ribs
    ink(tf(bottleBody), true, INK, 1.38, 1.5, 2, 0.4);
    ink(tf(bottleCap), true, INK, 1.15, 1.0, 2, 0.15);
    ink(tf(bottleLabel), true, INK, 0.9, 1.1, 1, 0.15);
    ink(tf([[-66, -33], [-58, 33]]), false, INK, 0.72, 1.1, 1, 0.3);
    ink(tf([[56, -32], [48, 33]]), false, INK, 0.72, 1.1, 1, 0.3);
    ink(tf([[-82, -10], [-44, 16], [-18, -8]]), false, "#365f82", 0.7, 1.0, 1, 0.3);
  }

  // ---------- Fluid, Dynamic Rotoscoped Barefoot Kid Mid-Kick! ----------
  const kid = {
    shadow: [[160, 840], [335, 810], [545, 828], [585, 872], [350, 902], [142, 878]],
    // Planted left leg (athletic bent knee & curved calf + bare foot gripping tarmac!)
    plantLeg: [
      [272, 654], [312, 662], [296, 738], [270, 814], [286, 836],
      [276, 848], [228, 846], [224, 832], [244, 804], [258, 732]
    ],
    plantLegShad: [[292, 662], [312, 662], [296, 738], [270, 814], [254, 816], [276, 738]],
    // Far right arm swinging forward for momentum
    farArm: [
      [340, 504], [378, 522], [418, 558], [442, 574], [434, 594],
      [406, 582], [364, 552], [332, 536]
    ],
    // Dynamic forward-leaning torso in oversized Malaysian red/gold kampung football jersey!
    jersey: [
      [256, 476], [292, 466], [336, 472], [366, 502], [372, 542],
      [352, 608], [336, 652], [254, 648], [238, 602], [240, 534]
    ],
    jerseyBand: [[242, 528], [366, 520], [362, 554], [240, 560]],
    jerseyShad: [[314, 474], [366, 502], [372, 542], [352, 608], [336, 652], [298, 648], [318, 578]],
    sleeveBack: [[330, 474], [376, 496], [364, 538], [326, 518]],
    // Navy athletic shorts flaring naturally with the high kick!
    shorts: [
      [252, 636], [344, 638], [386, 674], [364, 718], [318, 704],
      [294, 696], [256, 716], [234, 682]
    ],
    // Athletic swinging kicking leg (smooth curved thigh, knee, muscular calf, bare foot in full follow-through!)
    kickLeg: [
      [348, 672], [408, 648], [462, 606], [496, 572], [524, 562],
      [536, 576], [516, 602], [482, 638], [424, 686], [360, 710]
    ],
    kickLegShad: [[364, 694], [422, 670], [478, 622], [520, 588], [516, 602], [482, 638], [424, 686], [360, 710]],
    // Near left arm flung back for joyful balance + oversized shirt sleeve!
    sleeveFront: [[262, 480], [214, 502], [228, 546], [274, 528]],
    nearArm: [
      [226, 514], [184, 548], [148, 582], [156, 600], [182, 594],
      [212, 564], [246, 538]
    ],
    // Neck, expressive leaning profile head & tousled windblown hair
    neck: [[284, 450], [314, 448], [318, 476], [282, 476]],
    head: [
      [276, 404], [306, 390], [336, 400], [350, 426], [346, 444],
      [334, 464], [304, 468], [282, 456], [272, 430]
    ],
    hair: [
      [270, 434], [262, 408], [278, 384], [312, 376], [344, 388],
      [352, 406], [332, 412], [312, 404], [288, 416], [282, 438]
    ]
  };

  function drawOnionGhosts() {
    // 2 UNMISTAKABLE Rotoscope Onion-Skin Ghost Frames behind BOTH the bottle AND kicking leg!
    const bottleFrames = [
      { cx: 514, cy: 594, deg: -56, sc: 0.96, col: "#624e82", hi: "#fff4df", fillOp: 46, w: 1.15 },
      { cx: 588, cy: 548, deg: -35, sc: 1.04, col: "#3d2d5c", hi: "#fffaf0", fillOp: 76, w: 1.4 }
    ];
    for (const bf of bottleFrames) {
      const tf = (pts) => rotPts(pts, bf.cx, bf.cy, bf.deg, 0, 0, bf.sc, bf.sc);
      const bPts = tf(bottleBody);
      const cPts = tf(bottleCap);
      const lPts = tf(bottleLabel);
      // Translucent cyan-lavender onion-skin ghost body
      solid(bPts, "#8aa6cc", bf.fillOp, 0.4);
      solid(lPts, "#3c6ea8", bf.fillOp, 0.15);
      solid(cPts, "#2c5b8c", bf.fillOp + 25, 0.15);
      ink(bPts, true, bf.col, bf.w, 1.3, 1, 0.4);
      ink(bPts.map(([x, y]) => [x + 4, y - 3]), true, bf.hi, bf.w * 0.85, 1.1, 1, 0.4);
      ink(cPts, true, bf.col, bf.w * 0.95, 1.0, 1, 0.15);
      ink(lPts, true, bf.col, bf.w * 0.72, 1.0, 1, 0.15);
    }

    // Two ghost swing trails behind the kid's swinging leg, near arm, and head!
    for (let k = 2; k >= 1; k--) {
      const col = k === 1 ? "#3e2d5c" : "#6c598a";
      const w = k === 1 ? 1.2 : 0.9;
      const gLeg = rotPts(
        kid.kickLeg.map(([x, y]) => [x - 348, y - 678]),
        348 - k * 28,
        678 + k * 18,
        16 * k
      );
      const gArm = kid.nearArm.map(([x, y]) => [x - k * 30, y + k * 14]);
      const gHead = kid.head.map(([x, y]) => [x - k * 24, y + k * 7]);
      solid(gLeg, "#7e6aa0", k === 1 ? 58 : 34, 0.35);
      ink(gLeg, true, col, w, 1.4, 1, 0.35);
      ink(gLeg.map(([x, y]) => [x + 3.5, y - 2.5]), false, "#fff4df", w * 0.82, 1.1, 1, 0.35);
      ink(gArm, false, col, w * 0.95, 1.2, 1, 0.35);
      ink(gHead, false, col, w * 0.82, 1.2, 1, 0.4);
    }

    // Crisp kinetic swoop arcs linking foot kick to tumbling water bottle!
    ink([[478, 622], [552, 566], [626, 520]], false, "#3e2d5c", 1.1, 1.1, 1, 0.5);
    ink([[500, 650], [576, 594], [648, 550]], false, "#fff8e2", 1.2, 1.0, 1, 0.5);
    ink([[464, 592], [534, 538], [602, 500]], false, "#e8943a", 0.95, 1.0, 1, 0.5);
  }

  function drawBgKids() {
    // Goalkeeper kid leaping wide between the slipper goalposts!
    const gk = {
      shadow: [[695, 742], [798, 730], [886, 766], [824, 792], [686, 768]],
      body: [[726, 602], [758, 600], [764, 666], [724, 666]],
      shorts: [[722, 664], [764, 664], [772, 694], [750, 698], [742, 682], [734, 698], [716, 694]],
      legL: [[724, 694], [704, 742], [720, 748], [738, 696]],
      legR: [[752, 694], [772, 744], [786, 740], [764, 692]],
      armL: [[726, 610], [666, 574], [658, 588], [722, 626]],
      armR: [[756, 608], [818, 568], [826, 584], [760, 624]],
      head: ovalPts(742, 584, 15, 16, 12),
      hair: [[726, 584], [728, 568], [754, 568], [758, 582], [744, 576]]
    };
    solid(gk.shadow, INDIGO, 205, 0.4);
    solid(gk.legL, "#8a573c", 255, 0.3);
    solid(gk.legR, "#8a573c", 255, 0.3);
    solid(gk.armL, "#8a573c", 255, 0.3);
    solid(gk.armR, "#8a573c", 255, 0.3);
    solid(gk.shorts, INDIGO, 255, 0.3);
    solid(gk.body, "#f2b838", 255, 0.3);
    solid(gk.head, "#8a573c", 255, 0.4);
    solid(gk.hair, "#221a2b", 255, 0.35);
    ink(gk.body, true, INK, 0.85, 1.1, 1, 0.3);
    ink(gk.armL, false, INK, 0.78, 1.0, 1, 0.3);
    ink(gk.armR, false, INK, 0.78, 1.0, 1, 0.3);

    // Chasing friend sprinting from midground left
    const ch = {
      shadow: [[504, 688], [574, 682], [628, 704], [556, 718]],
      body: [[516, 592], [542, 590], [548, 644], [516, 646]],
      head: ovalPts(530, 576, 12, 13, 12),
      legs: [[520, 644], [500, 688], [514, 692], [534, 654], [554, 688], [566, 682], [544, 642]]
    };
    solid(ch.shadow, INDIGO, 185, 0.4);
    solid(ch.legs, INDIGO, 240, 0.3);
    solid(ch.body, "#2c6ea8", 248, 0.3);
    solid(ch.head, "#784c36", 250, 0.4);
    ink(ch.body, true, INK, 0.75, 1.0, 1, 0.3);
  }

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(1107);
    noiseSeed(1107);
    background("#f2e2c6");

    // ---------- 1. LUMINOUS WATERCOLOUR GOLDEN-HOUR SKY PLATE ----------
    wc([[-20, -20], [1220, -20], [1220, 555], [-20, 555]], "#f5d3a0", 95, 0.16, 0);
    wc([[-20, 10], [360, 0], [740, 55], [1220, 20], [1220, 215], [760, 235], [320, 185], [-20, 220]], "#e8943a", 78, 0.38, 0.55);
    wc([[-20, 210], [420, 175], [880, 205], [1220, 235], [1220, 465], [760, 480], [320, 455], [-20, 475]], "#fce2a6", 118, 0.35, 0.55);

    // Blazing warm sunset sun halo glowing gently behind terrace roofline!
    wc(ovalPts(225, 290, 185, 165, 20), "#fff2c2", 135, 0.42, 0.6);
    solid(ovalPts(225, 290, 72, 72, 24), "#fffaf0", 232, 0.5);

    // ---------- 2. BACKGROUND: SWAYING PALMS, MALAYSIAN TERRACE HOUSES & KANCIL ----------
    const palmBases = [
      [108, 495, -24, 178], [218, 488, 16, 152], [892, 472, -18, 184], [1052, 480, 22, 162]
    ];
    for (const [px, py, lean, h] of palmBases) {
      const tx = px + lean, ty = py - h;
      brush.set("pen", "#8b5c44", 1.9);
      brush.spline([[px, py], [px + lean * 0.45, py - h * 0.55], [tx, ty]], 0.4);
      brush.noStroke();
      for (let f = 0; f < 7; f++) {
        const ang = -165 + f * 52 + random(-8, 8);
        const aR = (ang * Math.PI) / 180;
        const fl = random(64, 98);
        const fx = tx + Math.cos(aR) * fl;
        const fy = ty + Math.sin(aR) * fl + 24;
        wc([
          [tx, ty],
          [tx + Math.cos(aR) * fl * 0.55, ty + Math.sin(aR) * fl * 0.4 - 12],
          [fx, fy],
          [tx + Math.cos(aR) * fl * 0.5, ty + Math.sin(aR) * fl * 0.55 + 11]
        ], "#657444", 125, 0.24, 0.45);
      }
    }

    // Pastel Malaysian taman terrace houses (rumah teres) with terracotta roofs & gates
    const houses = [
      { x: -10, w: 225, y: 404, col: "#ebd4b6", roof: "#bc5e38" },
      { x: 215, w: 235, y: 412, col: "#e4cfb5", roof: "#ab5132" },
      { x: 450, w: 240, y: 408, col: "#e9d9c0", roof: "#c0643d" },
      { x: 690, w: 255, y: 400, col: "#e0d0b8", roof: "#aa4e34" },
      { x: 945, w: 270, y: 392, col: "#e7d0b4", roof: "#b65836" }
    ];
    for (const hs of houses) {
      wc([[hs.x, hs.y], [hs.x + hs.w, hs.y], [hs.x + hs.w, 558], [hs.x, 558]], hs.col, 178, 0.14, 0.05);
      wc([[hs.x - 10, hs.y + 6], [hs.x + 28, hs.y - 54], [hs.x + hs.w - 22, hs.y - 54], [hs.x + hs.w + 10, hs.y + 6]], hs.roof, 155, 0.2, 0.1);
      wc([[hs.x + 22, hs.y + 52], [hs.x + hs.w - 26, hs.y + 52], [hs.x + hs.w - 18, hs.y + 82], [hs.x + 14, hs.y + 82]], "#7c655a", 108, 0.16, 0.1);
      solid([[hs.x + 42, hs.y + 18], [hs.x + 98, hs.y + 18], [hs.x + 98, hs.y + 44], [hs.x + 42, hs.y + 44]], "#7c687a", 130, 0.05);
      solid([[hs.x + hs.w - 92, hs.y + 18], [hs.x + hs.w - 38, hs.y + 18], [hs.x + hs.w - 38, hs.y + 44], [hs.x + hs.w - 92, hs.y + 44]], "#7c687a", 130, 0.05);
      // Warm bougainvillea spill over low brick fence
      wc(ovalPts(hs.x + 16, 542, 22, 16, 10), "#c84b68", 115, 0.3, 0.5);
    }

    // Classic Perodua Kancil parked by right terrace gate
    const kancil = [[880, 536], [900, 502], [978, 496], [1024, 524], [1052, 534], [1054, 566], [876, 568]];
    wc(kancil, "#6a7e90", 180, 0.14, 0.2);
    solid([[914, 508], [974, 504], [998, 526], [908, 528]], "#f8e2c2", 170, 0.1);
    solid(ovalPts(914, 566, 16, 16, 14), "#383440", 225, 0.4);
    solid(ovalPts(1018, 566, 16, 16, 14), "#383440", 225, 0.4);

    // Overhead taman utility cables dipping across sunset sky
    ink([[-10, 318], [340, 354], [760, 366], [1210, 330]], false, "#5a495c", 0.65, 0.8, 1, 0.5);
    ink([[-10, 334], [340, 374], [760, 388], [1210, 352]], false, "#5a495c", 0.55, 0.8, 1, 0.5);

    // ---------- 3. GROUND: PADANG GRASS VERGE + CRACKED GOLDEN-HOUR TARMAC SLABS (ref 008.js style!) ----------
    const grassBand = [[-20, 548], [1220, 544], [1220, 622], [840, 646], [420, 682], [130, 745], [-20, 785]];
    solid(grassBand, GRASS, 255, 0.15);
    streak(grassBand, GRASS_DARK, 15, 168, 0.15, 0.65);
    wc([[-20, 575], [480, 565], [410, 668], [-20, 712]], "#7da04e", 115, 0.3, 0.35);

    // Cracked perspective tarmac lorong built from interlocking sunlit warm-amber & slate-asphalt slabs!
    const d = [0.985, -0.148], n = [0.08, 0.996], O = [-40, 784];
    const us = [0];
    while (us[us.length - 1] < 1380) us.push(us[us.length - 1] + random(155, 240));
    const vs = [0, 32, 130, 250, 390, 560];
    const G = [];
    for (let i = 0; i < us.length; i++) {
      G.push([]);
      for (let j = 0; j < vs.length; j++) {
        const jt = j === 0 ? 4 : 14;
        G[i].push([
          O[0] + us[i] * d[0] + vs[j] * n[0] + random(-jt, jt),
          O[1] + us[i] * d[1] + vs[j] * n[1] + random(-jt, jt)
        ]);
      }
    }

    const tarmacBase = [[-40, 784], [1240, 614], [1240, 1240], [-40, 1240]];
    solid(tarmacBase, TARMAC, 255, 0);
    streak(tarmacBase, "#524c4c", 18, 166, 0, 0.65);

    // Subtle sunlit warm ochre/amber road facets (echoing ref 008.js cracked bank geometry!)
    for (let i = 0; i < us.length - 1; i++) {
      for (let j = 0; j < vs.length - 1; j++) {
        const cell = [G[i][j], G[i + 1][j], G[i + 1][j + 1], G[i][j + 1]];
        let col = null, op = 170;
        if (j === 0) { col = "#dfd2bc"; op = 235; } // concrete longkang curb strip!
        else if (j <= 2) {
          col = (i + j) % 2 === 0 ? "#9e8168" : "#80736c";
          op = 165;
        } else if (j === 3) {
          col = (i % 2 === 0) ? "#b38c68" : "#766d6a";
          op = 155;
        } else {
          col = "#4f4b54";
          op = 160;
        }
        if (col) solid(cell, col, op, 0);
      }
    }

    // Cracked asphalt seams traced with doubled felt-tip pen
    for (let j = 0; j < vs.length - 1; j++) {
      const row = G.map((col) => col[j]);
      ink(row, false, j === 0 ? INK : "#3f383a", j === 0 ? 1.15 : 0.72, 1.8, j === 0 ? 2 : 1, 0.22);
    }
    for (let i = 1; i < us.length - 1; i++) {
      ink(G[i].slice(1), false, "#443d3e", 0.65, 2.0, 1, 0.22);
    }

    // Lush roadside grass tufts hugging the curb
    for (let i = 0; i < 16; i++) {
      const gx = 32 + i * 74 + random(-12, 12);
      const gy = lerp(772, 622, i / 15) + random(-4, 6);
      ink([[gx - 8, gy + 5], [gx - 12, gy - 13]], false, GRASS_DARK, 0.85, 0.8, 1, 0.3);
      ink([[gx, gy + 4], [gx + 3, gy - 16]], false, GRASS, 0.9, 0.8, 1, 0.3);
      ink([[gx + 7, gy + 5], [gx + 14, gy - 11]], false, GRASS_DARK, 0.8, 0.8, 1, 0.3);
    }

    // ---------- 4. BACKGROUND KIDS & RIGHT SLIPPER GOALPOST ----------
    drawBgKids();
    drawSlipper(932, 818, -14, 1.12, 1.04, -1);

    // ---------- 5. SIGNATURE ROTOSCOPE ONION-SKIN GHOST TRAILS ----------
    drawOnionGhosts();

    // ---------- 6. HERO FLUID ROTOSCOPED BAREFOOT KID MID-KICK ----------
    solid(kid.shadow, INDIGO, 232, 0.45);

    // Planted left leg + far swinging arm
    solid(kid.plantLeg, "#a86945", 255, 0.35);
    solid(kid.plantLegShad, INDIGO, 195, 0.3);
    ink(kid.plantLeg, true, INK, 1.15, 1.4, 2, 0.35);
    solid(kid.farArm, "#9a5d3c", 255, 0.35);
    ink(kid.farArm, true, INK, 1.0, 1.2, 1, 0.35);
    solid(kid.sleeveBack, "#b83c26", 255, 0.35);
    ink(kid.sleeveBack, true, INK, 1.05, 1.2, 1, 0.35);

    // Oversized kampung football jersey with crisp gold stripe & rotoscope folds
    solid(kid.jersey, "#d64d32", 255, 0.35);
    streak(kid.jersey, "#b53a24", 13, 72, 0.35, 0.55);
    solid(kid.jerseyBand, "#f4c442", 255, 0.25);
    solid(kid.jerseyShad, INDIGO, 210, 0.35);
    ink(kid.jersey, true, INK, 1.28, 1.6, 2, 0.4);
    // Expressive shirt folds
    ink([[262, 578], [298, 592], [338, 582]], false, INK, 0.72, 1.1, 1, 0.4);
    ink([[268, 616], [308, 622], [336, 612]], false, INK, 0.68, 1.1, 1, 0.4);

    // Navy shorts
    solid(kid.shorts, "#283154", 255, 0.32);
    ink(kid.shorts, true, INK, 1.15, 1.4, 2, 0.35);

    // Swinging athletic kicking leg & bare foot!
    solid(kid.kickLeg, "#bc7a52", 255, 0.38);
    solid(kid.kickLegShad, INDIGO, 200, 0.35);
    ink(kid.kickLeg, true, INK, 1.25, 1.5, 2, 0.38);
    // Knee crease line
    ink([[432, 626], [448, 646]], false, INK, 0.72, 1.0, 1, 0.35);

    // Near balancing arm & sleeve
    solid(kid.nearArm, "#bc7a52", 255, 0.35);
    ink(kid.nearArm, true, INK, 1.1, 1.3, 2, 0.35);
    solid(kid.sleeveFront, "#d64d32", 255, 0.35);
    ink(kid.sleeveFront, true, INK, 1.1, 1.3, 2, 0.35);

    // Neck, joyful leaning head & windblown dark hair
    solid(kid.neck, "#a86945", 255, 0.3);
    solid(kid.head, "#bc7a52", 255, 0.45);
    solid([[326, 404], [350, 426], [346, 444], [334, 464], [312, 464], [326, 434]], INDIGO, 120, 0.35);
    solid(kid.hair, "#1e1726", 255, 0.4);
    ink(kid.head, true, INK, 1.18, 1.3, 2, 0.45);
    ink(kid.hair, false, INK, 1.05, 1.2, 1, 0.4);

    // ---------- 7. HERO CRUSHED 1.5L WATER BOTTLE SOARING TOWARD GOAL ----------
    solid(ovalPts(668, 798, 62, 26, 16), INDIGO, 195, 0.45);
    drawBottleAt(668, 502, -16, 1.22);

    // Impact dust puffs near kicking foot
    for (const [px, py, pr] of [[506, 650, 26], [546, 616, 18], [474, 668, 14], [574, 642, 12]]) {
      const b = puffBlob(px, py, pr, 10);
      solid(b, "#f6d8b0", 242, 0.65);
      ink(b, true, INK, 0.85, 1.1, 2, 0.65);
    }

    // ---------- 8. DOMINANT FOREGROUND LEFT SLIPPER GOALPOST ----------
    drawSlipper(264, 976, 11, 1.48, 1.42, 1);

    // Subtle imaginary chalk-like goal-line dashes spanning between the two slippers
    for (let i = 0; i < 6; i++) {
      const t0 = 0.22 + i * 0.1;
      const t1 = t0 + 0.055;
      ink([
        [lerp(290, 910, t0), lerp(972, 822, t0)],
        [lerp(290, 910, t1), lerp(972, 822, t1)]
      ], false, "#f8ecd2", 0.92, 0.9, 1, 0.15);
    }

    // ---------- 9. ROTOSCOPE FILM-FRAME CORNER REGISTRATION TICKS ----------
    brush.noFill();
    brush.noWash();
    brush.set("pen", INK, 0.92);
    const m = 32, tk = 48;
    for (const c of [[m, m, 1, 1], [1200 - m, m, -1, 1], [m, 1200 - m, 1, -1], [1200 - m, 1200 - m, -1, -1]]) {
      brush.line(c[0], c[1], c[0] + tk * c[2] + random(-1.8, 1.8), c[1] + random(-1.8, 1.8));
      brush.line(c[0], c[1], c[0] + random(-1.8, 1.8), c[1] + tk * c[3] + random(-1.8, 1.8));
    }
    for (let i = 0; i < 5; i++) {
      brush.line(995 + i * 16, 1166, 997 + i * 16 + random(-1.4, 1.4), 1146);
    }
    brush.noStroke();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
