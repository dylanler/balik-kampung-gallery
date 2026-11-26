(function () {
  // Scene 004: The Morning Pasar Basah (Pasar Basah Pagi)
  // Style: Heroic Flow-Field Communal Mural (Ref 007) — Sculptural Rivera Edition

  const C = {
    wall: "#DBCDAE",
    plasterD: "#B6A078",
    ink: "#16110D",
    slate: "#4A5C6B",
    slateD: "#2A3642",
    silver: "#DCE6EC",
    amber: "#E89F38",
    amberL: "#FCE2A0",
    green: "#3B7A4A",
    greenD: "#1E4B2B",
    greenL: "#6DA668",
    red: "#C9362C",
    redD: "#7A1914",
    pink: "#E66D75",
    ochre: "#C2863E",
    skin: "#AA724B",
    skinD: "#6E4328",
  };

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    brush.add("frescoInk", {
      type: "default",
      weight: 4.5,
      scatter: 0.42,
      sharpness: 0.72,
      grain: 2.2,
      opacity: 235,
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

  function poly(pts, curv = 0) {
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
  }

  function paint(pts, o = {}) {
    resetBrush();
    if (o.wash) {
      brush.wash(o.wash, o.washA === undefined ? 255 : o.washA);
      poly(pts, o.curv || 0);
      brush.noWash();
    }
    if (o.fill) {
      brush.fill(o.fill, o.alpha === undefined ? 120 : o.alpha);
      brush.fillBleed(o.bleed === undefined ? 0.1 : o.bleed, "in");
      brush.fillTexture(0.42, 0.3);
      poly(pts, o.curv || 0);
      brush.noFill();
    }
  }

  function hatchShape(pts, dist, ang, col = C.ink, w = 0.7, br = "2B") {
    resetBrush();
    brush.hatchStyle(br, col, w);
    brush.hatch(dist, ang, { rand: 0.14, continuous: false, gradient: 0.2 });
    poly(pts);
    brush.noHatch();
  }

  function outline(pts, w = 0.95, col = C.ink, curv = 0) {
    resetBrush();
    brush.set("frescoInk", col, w);
    poly(pts, curv);
  }

  function inkSpline(pts, w = 0.85, col = C.ink, br = "frescoInk") {
    resetBrush();
    brush.set(br, col, w);
    brush.spline(pts, 0.45);
  }

  function ellipsePts(cx, cy, rx, ry, rot = 0, n = 26) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (360 / n) * i;
      const u = rx * cos(a), v = ry * sin(a);
      pts.push([cx + u * cos(rot) - v * sin(rot), cy + u * sin(rot) + v * cos(rot)]);
    }
    return pts;
  }

  function drawVaultedMarketHall() {
    background(C.wall);
    paint([[0, 0], [1200, 0], [1200, 1200], [0, 1200]], { fill: C.plasterD, alpha: 55, bleed: 0.14 });

    // Luminous early-morning market opening at the vanishing point
    paint([[340, 275], [860, 275], [880, 610], [320, 610]], { wash: "#DCE6EA" });
    paint([[390, 295], [810, 295], [820, 585], [380, 585]], { wash: "#FFF1CE", washA: 155 });

    // Diagonal shafts of warm morning sunlight piercing the humid market air
    paint([[780, 0], [1030, 0], [560, 745], [330, 720]], { wash: "#FCE6AE", washA: 82 });
    paint([[500, 0], [665, 0], [450, 650], [310, 635]], { wash: "#FFF3CA", washA: 64 });

    // Monumental vaulted roof trusses receding into perspective
    paint([[0, 0], [1200, 0], [1200, 195], [845, 315], [355, 315], [0, 195]], {
      wash: C.slateD, fill: "#1B242E", alpha: 135, bleed: 0.08,
    });
    const arches = [
      { yTop: 42, ySide: 245, xL: -10, xR: 1210, w: 1.7 },
      { yTop: 126, ySide: 306, xL: 112, xR: 1088, w: 1.35 },
      { yTop: 202, ySide: 352, xL: 228, xR: 972, w: 1.05 },
      { yTop: 266, ySide: 388, xL: 322, xR: 878, w: 0.8 },
    ];
    for (const a of arches) {
      inkSpline([
        [a.xL, a.ySide], [lerp(a.xL, 600, 0.35), a.yTop + 26], [600, a.yTop],
        [lerp(a.xR, 600, 0.35), a.yTop + 26], [a.xR, a.ySide],
      ], a.w, C.ink);
    }
    resetBrush();
    brush.set("frescoInk", C.ink, 0.95);
    for (const px of [125, 315, 600, 885, 1075]) {
      brush.line(px, 0, lerp(px, 600, 0.62), 314);
    }

    const colL = [[0, 195], [136, 258], [136, 622], [0, 682]];
    paint(colL, { wash: "#8E8473", fill: C.slateD, alpha: 95 });
    hatchShape(colL, 10, 65, C.ink, 0.65);
    outline(colL, 1.05);

    const colR = [[1200, 195], [1064, 258], [1064, 622], [1200, 682]];
    paint(colR, { wash: "#8E8473", fill: C.slateD, alpha: 95 });
    hatchShape(colR, 10, 115, C.ink, 0.65);
    outline(colR, 1.05);
  }

  function drawWetReflectiveAisle() {
    // Glistening wet market concrete floor with organic broken shimmer puddles!
    const aisle = [[405, 560], [795, 560], [1165, 1200], [35, 1200]];
    paint(aisle, { wash: "#566570", fill: C.slateD, alpha: 120, bleed: 0.1 });
    hatchShape([[405, 560], [520, 560], [270, 1200], [35, 1200]], 13, 18, C.slateD, 0.72);
    hatchShape([[680, 560], [795, 560], [1165, 1200], [930, 1200]], 13, 162, C.slateD, 0.72);

    // Organic shimmering wet puddles reflecting overhead tungsten bulbs & sky (NO straight carpet!)
    const puddles = [
      [598, 668, 86, 36, C.amber, 105],
      [590, 775, 138, 52, C.amber, 95],
      [612, 895, 168, 62, C.amberL, 110],
      [584, 1045, 218, 78, C.amber, 95],
      [608, 1132, 162, 54, C.amberL, 115],
      [448, 845, 102, 42, C.silver, 82],
      [764, 962, 124, 48, C.silver, 82],
    ];
    for (const [px, py, rx, ry, col, a] of puddles) {
      paint(ellipsePts(px, py, rx, ry, random(-6, 6), 24), { fill: col, alpha: a, bleed: 0.22 });
    }
    // Horizontal glistening wet ripples slicing softly across the reflections
    resetBrush();
    for (let y = 628; y < 1188; y += 22) {
      const spread = lerp(65, 295, (y - 628) / 560);
      brush.set("2B", y % 44 === 0 ? C.amberL : C.silver, 0.65);
      brush.spline([
        [600 - spread * 0.72, y], [600 - spread * 0.22, y + 3],
        [600 + spread * 0.25, y - 3], [600 + spread * 0.74, y + 2],
      ], 0.55);
    }

    inkSpline([[408, 560], [238, 862], [48, 1200]], 1.3, C.ink);
    inkSpline([[792, 560], [962, 862], [1152, 1200]], 1.3, C.ink);
  }

  function drawSculpturalMarketFigures() {
    // 1. Sculptural heroic Auntie walking down the aisle in draped baju kurung & batik sarong!
    const ax = 636, ay = 612;
    const skirt = [
      [ax - 32, ay + 66], [ax + 34, ay + 66], [ax + 48, ay + 148],
      [ax + 40, ay + 198], [ax - 36, ay + 198], [ax - 44, ay + 142],
    ];
    const baju = [
      [ax - 30, ay - 24], [ax + 30, ay - 24], [ax + 48, ay + 12],
      [ax + 44, ay + 78], [ax - 42, ay + 78], [ax - 46, ay + 12],
    ];
    // Draped shawl / tudung curving gracefully around head and shoulders!
    const shawl = [
      [ax - 28, ay - 62], [ax, ay - 82], [ax + 28, ay - 62],
      [ax + 34, ay - 16], [ax + 12, ay + 4], [ax - 24, ay - 6],
    ];
    paint(skirt, { wash: "#852D46", fill: C.redD, alpha: 105, curv: 0.25 });
    hatchShape(skirt, 8, 55, C.ink, 0.62);
    paint(baju, { wash: "#EAB95E", fill: C.ochre, alpha: 95, curv: 0.28 });
    hatchShape([[ax + 8, ay - 20], [ax + 46, ay + 12], [ax + 44, ay + 78], [ax + 8, ay + 78]], 8, 50, C.ink, 0.58);
    paint(shawl, { wash: "#3B2822", curv: 0.35 });
    inkSpline([[ax - 40, ay - 10], [ax - 42, ay + 68]], 0.85, C.amberL, "2B");
    outline(skirt, 0.95, C.ink, 0.25);
    outline(baju, 0.95, C.ink, 0.28);
    outline(shawl, 0.9, C.ink, 0.35);

    // Woven red-and-gold Malaysian market basket swinging in her left hand!
    const bsk = [
      [ax - 84, ay + 96], [ax - 22, ay + 96], [ax - 28, ay + 162], [ax - 74, ay + 162],
    ];
    paint(bsk, { wash: C.red, fill: C.amber, alpha: 90, curv: 0.1 });
    hatchShape(bsk, 7, 45, C.ink, 0.55);
    hatchShape(bsk, 7, 135, C.ink, 0.55);
    outline(bsk, 0.9);
    inkSpline([[ax - 70, ay + 96], [ax - 52, ay + 66], [ax - 34, ay + 96]], 0.72, C.ink);

    // Second distant shopper walking softly ahead
    const bx = 508, by = 562;
    const s2 = [[bx - 22, by + 6], [bx + 22, by + 6], [bx + 30, by + 120], [bx - 28, by + 120]];
    paint(s2, { wash: "#4A6E7A", curv: 0.2 });
    paint(ellipsePts(bx, by - 20, 18, 21), { wash: "#26201D" });
    outline(s2, 0.72, C.ink, 0.2);

    // 2. Heroic sculpted Fishmonger behind left stall raising his Chinese cleaver!
    const fx = 192, fy = 492;
    const fBody = [
      [fx - 72, fy + 44], [fx - 46, fy + 16], [fx + 48, fy + 14],
      [fx + 78, fy + 42], [fx + 84, fy + 200], [fx - 82, fy + 200],
    ];
    const fApron = [[fx - 46, fy + 48], [fx + 48, fy + 48], [fx + 54, fy + 195], [fx - 52, fy + 195]];
    paint(fBody, { wash: "#E2D7BE", fill: C.plasterD, alpha: 95, curv: 0.25 });
    paint(fApron, { wash: "#344C5E", fill: C.slateD, alpha: 120, curv: 0.1 });
    hatchShape(fApron, 9, 45, C.ink, 0.65);
    const fHead = ellipsePts(fx + 6, fy - 22, 35, 41, -6, 24);
    paint(fHead, { wash: C.skin, fill: C.skinD, alpha: 95 });
    const arm = [
      [fx + 52, fy + 46], [fx + 104, fy + 4], [fx + 132, fy - 16],
      [fx + 150, fy + 8], [fx + 116, fy + 48], [fx + 74, fy + 82],
    ];
    paint(arm, { wash: C.skin, fill: C.skinD, alpha: 88, curv: 0.25 });
    const cleaver = [[fx + 126, fy - 58], [fx + 218, fy - 38], [fx + 204, fy + 24], [fx + 114, fy + 4]];
    paint(cleaver, { wash: C.silver });
    paint([[fx + 126, fy - 58], [fx + 218, fy - 38], [fx + 214, fy - 24], [fx + 122, fy - 42]], { wash: "#FFFFFF" });
    outline(fBody, 1.0, C.ink, 0.25);
    outline(fHead, 0.95);
    outline(arm, 0.95, C.ink, 0.25);
    outline(cleaver, 1.05);

    // 3. Friendly Produce Makcik tending the right vegetable & chili stall!
    const mx = 995, my = 500;
    const mBody = [
      [mx - 62, my + 48], [mx - 36, my + 16], [mx + 38, my + 16],
      [mx + 64, my + 48], [mx + 70, my + 185], [mx - 68, my + 185],
    ];
    paint(mBody, { wash: "#467564", fill: C.greenD, alpha: 95, curv: 0.25 });
    hatchShape(mBody, 10, 125, C.ink, 0.6);
    const mTudung = [
      [mx - 34, my - 26], [mx, my - 56], [mx + 34, my - 26],
      [mx + 44, my + 32], [mx, my + 48], [mx - 44, my + 32],
    ];
    paint(mTudung, { wash: "#D97C4E", fill: C.redD, alpha: 75, curv: 0.35 });
    paint(ellipsePts(mx - 4, my - 12, 22, 25), { wash: C.skin });
    outline(mBody, 0.95, C.ink, 0.25);
    outline(mTudung, 0.9, C.ink, 0.35);
  }

  function drawFishAndProduceStalls() {
    // LEFT SLAB: Ikan Kembung on Crushed Ice
    const slabLTop = [[0, 625], [398, 588], [322, 914], [0, 1088]];
    const slabLFront = [[0, 1088], [322, 914], [322, 1200], [0, 1200]];
    paint(slabLFront, { wash: "#A6B8BA", fill: C.slate, alpha: 110 });
    hatchShape(slabLFront, 10, 60, C.slateD, 0.68);
    paint(slabLTop, { wash: "#DFE8EA", fill: "#AFC4CC", alpha: 90 });
    outline(slabLTop, 1.25);
    outline(slabLFront, 1.15);

    resetBrush();
    brush.set("2B", C.slateD, 0.72);
    for (let x = 48; x < 312; x += 56) brush.line(x, lerp(1088, 914, x / 322), x, 1200);

    // Tamarind chopping block (open front wall curve + top oval)
    paint([[222, 650], [346, 650], [346, 686], [222, 686]], { wash: "#8C5E36" });
    paint(ellipsePts(284, 650, 62, 24), { wash: "#D6AE7A", fill: C.ochre, alpha: 90 });
    outline(ellipsePts(284, 650, 62, 24), 0.95);

    // Glistening rows of metallic-silver IKAN KEMBUNG fish
    paint([[10, 738], [348, 692], [298, 908], [8, 1052]], { wash: "#EAF2F5", fill: "#A5BEC9", alpha: 85 });
    const drawKembung = (x, y, len, rot) => {
      const raw = [
        [-len * 0.5, 0], [-len * 0.25, -len * 0.17], [len * 0.16, -len * 0.14],
        [len * 0.42, -len * 0.04], [len * 0.58, -len * 0.18], [len * 0.48, 0],
        [len * 0.58, len * 0.18], [len * 0.42, len * 0.04], [len * 0.16, len * 0.15],
        [-len * 0.25, len * 0.16],
      ];
      const pts = raw.map(([u, v]) => [x + u * cos(rot) - v * sin(rot), y + u * sin(rot) + v * cos(rot)]);
      paint(pts, { wash: C.silver, fill: "#8DA4B4", alpha: 100, bleed: 0.05 });
      paint(pts.slice(0, 4).concat([[x, y]]), { wash: "#445E72", washA: 220 });
      paint(ellipsePts(x - len * 0.34 * cos(rot), y - len * 0.34 * sin(rot), 4.2, 4.2, 0, 10), { wash: C.ink });
      outline(pts, 0.7, C.ink);
    };
    for (const f of [
      [115, 756, 142, -16], [202, 774, 146, -12], [276, 742, 132, -22],
      [78, 832, 154, -14],  [178, 842, 158, -10], [258, 822, 142, -18],
      [62, 916, 168, -12],  [158, 912, 164, -16], [242, 890, 144, -22],
      [96, 985, 162, -8],   [194, 962, 156, -18],
    ]) drawKembung(f[0], f[1], f[2], f[3]);

    // RIGHT SLAB: Fiery Cili Padi & Bundled Leafy Kangkung!
    const slabRTop = [[1200, 618], [802, 588], [876, 918], [1200, 1088]];
    const slabRFront = [[1200, 1088], [876, 918], [876, 1200], [1200, 1200]];
    paint(slabRFront, { wash: "#A28E72", fill: "#5A4934", alpha: 115 });
    hatchShape(slabRFront, 10, 120, C.ink, 0.68);
    paint(slabRTop, { wash: "#D0BD9D", fill: "#9B8666", alpha: 90 });
    outline(slabRTop, 1.25);
    outline(slabRFront, 1.15);

    // Shallow galvanized basin overflowing with an organic mound of curved red chilies!
    paint(ellipsePts(968, 704, 114, 52), { wash: "#78858E" });
    const chiliMound = [
      [856, 688], [888, 636], [942, 608], [998, 616], [1048, 642],
      [1082, 686], [1058, 738], [982, 756], [898, 744],
    ];
    paint(chiliMound, { wash: C.red, fill: C.redD, alpha: 120, bleed: 0.1, curv: 0.45 });
    hatchShape(chiliMound, 9, 55, C.redD, 0.62);
    outline(chiliMound, 0.95, C.ink, 0.45);
    // Individual curved glossy red chilies & tiny green stems
    for (let i = 0; i < 24; i++) {
      const cx = random(880, 1052), cy = random(630, 734), ang = random(-65, 65);
      const pod = [
        [cx - 16 * cos(ang), cy - 16 * sin(ang)],
        [cx, cy - 6],
        [cx + 18 * cos(ang), cy + 16 * sin(ang)],
        [cx + 4, cy + 5],
      ];
      paint(pod, { wash: i % 3 === 0 ? "#E8563C" : C.red });
      outline(pod, 0.48, C.redD);
    }

    // Lush organic bundled stalks of leafy green kangkung & bok choy tied with red raffia!
    const kBase = [
      [878, 822], [935, 752], [1038, 728], [1148, 756], [1202, 835],
      [1202, 1068], [1068, 1042], [925, 976], [884, 902],
    ];
    paint(kBase, { wash: C.green, fill: C.greenD, alpha: 125, bleed: 0.1, curv: 0.4 });
    hatchShape(kBase, 9, 130, C.ink, 0.62);
    outline(kBase, 1.05, C.ink, 0.4);
    // Pointed leafy kangkung lance-shaped leaves & pale-green crunchy stalks!
    for (let i = 0; i < 28; i++) {
      const lx = random(916, 1184), ly = random(752, 1032), rot = random(-65, 35), L = random(38, 62);
      const leaf = [
        [lx - L * 0.5 * cos(rot), ly - L * 0.5 * sin(rot)],
        [lx - L * 0.14 * sin(rot), ly + L * 0.14 * cos(rot)],
        [lx + L * 0.55 * cos(rot), ly + L * 0.55 * sin(rot)],
        [lx + L * 0.14 * sin(rot), ly - L * 0.14 * cos(rot)],
      ];
      paint(leaf, { wash: i % 3 === 0 ? C.greenL : (i % 2 === 0 ? C.green : "#2E693D"), curv: 0.25 });
      outline(leaf, 0.55, C.greenD, 0.25);
    }
    // Red raffia string tying the foreground kangkung bundle!
    inkSpline([[945, 868], [1012, 895], [1082, 882]], 1.4, C.red);
  }

  function drawOverheadBulbsScalesAndBags() {
    const drawBag = (bx, by, s, col) => {
      const bag = [
        [bx - 24 * s, by], [bx - 12 * s, by], [bx - 10 * s, by + 24 * s],
        [bx + 10 * s, by + 24 * s], [bx + 12 * s, by], [bx + 24 * s, by],
        [bx + 32 * s, by + 94 * s], [bx - 30 * s, by + 94 * s],
      ];
      paint(bag, { wash: col, washA: 225, fill: C.redD, alpha: 65, bleed: 0.06 });
      outline(bag, 0.7, C.ink);
    };
    drawBag(266, 260, 1.15, C.pink);
    drawBag(320, 274, 0.96, C.red);
    drawBag(882, 252, 1.12, C.red);
    drawBag(940, 266, 0.94, C.pink);

    const drawScale = (sx, sy, s) => {
      resetBrush();
      brush.set("frescoInk", C.ink, 0.8 * s);
      brush.line(sx, 0, sx, sy - 46 * s);
      const dial = ellipsePts(sx, sy, 46 * s, 46 * s, 0, 28);
      paint(dial, { wash: "#F5EEE0" });
      outline(dial, 0.95 * s);
      resetBrush();
      brush.set("2B", C.ink, 0.55 * s);
      for (let a = 0; a < 360; a += 30) {
        brush.line(sx + cos(a) * 34 * s, sy + sin(a) * 34 * s, sx + cos(a) * 42 * s, sy + sin(a) * 42 * s);
      }
      brush.set("frescoInk", C.red, 1.05 * s);
      brush.line(sx, sy, sx + 28 * s, sy - 16 * s);
      brush.set("frescoInk", C.ink, 0.62 * s);
      brush.line(sx - 8 * s, sy + 46 * s, sx - 60 * s, sy + 146 * s);
      brush.line(sx + 8 * s, sy + 46 * s, sx + 60 * s, sy + 146 * s);
      const pan = ellipsePts(sx, sy + 148 * s, 68 * s, 18 * s, 0, 24);
      paint(pan, { wash: C.silver, fill: C.slate, alpha: 95 });
      outline(pan, 0.9 * s);
    };
    drawScale(348, 392, 0.94);
    drawScale(875, 415, 0.86);

    const bulbs = [
      [600, 152, 1.25], [218, 222, 1.05], [982, 222, 1.05],
      [600, 294, 0.88], [430, 338, 0.72], [770, 338, 0.72], [600, 392, 0.6],
    ];
    for (const [bx, by, s] of bulbs) {
      resetBrush();
      brush.set("frescoInk", C.ink, 0.72 * s);
      brush.line(bx, 0, bx, by - 16 * s);
      for (let i = 0; i < 6; i++) {
        const r = lerp(94 * s, 26 * s, i / 5);
        paint(ellipsePts(bx, by, r, r, 0, 22), { wash: C.amber, washA: 18 });
      }
      paint(ellipsePts(bx, by, 21 * s, 25 * s, 0, 18), { wash: C.amberL });
      paint(ellipsePts(bx, by - 4 * s, 11 * s, 13 * s, 0, 14), { wash: "#FFFDF4" });
      const shade = [[bx - 42 * s, by - 6 * s], [bx, by - 26 * s], [bx + 42 * s, by - 6 * s]];
      paint(shade, { wash: C.greenD });
      outline(shade, 0.8 * s);
    }
  }

  function drawHeroicFlowCurrents() {
    resetBrush();
    brush.field("curved");
    brush.set("2B", C.amberL, 0.65);
    for (let i = 0; i < 24; i++) {
      brush.flowLine(random(350, 850), random(640, 1140), random(110, 220), 90 + random(-22, 22));
    }
    brush.set("2B", "#6B5A48", 0.42);
    for (let i = 0; i < 16; i++) {
      brush.flowLine(random(90, 1110), random(200, 540), random(110, 210), random(-22, 22));
    }
    brush.noField();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(404);
    noiseSeed(404);

    drawVaultedMarketHall();
    drawWetReflectiveAisle();
    drawSculpturalMarketFigures();
    drawFishAndProduceStalls();
    drawOverheadBulbsScalesAndBags();
    drawHeroicFlowCurrents();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
