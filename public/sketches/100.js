(function () {
  // Scene 100: Coming Home to Dinner on the Table (GRAND FINALE!)
  // Style: Three-Strip Technicolor Melodrama Still (ref 067.js)
  const PAL = {
    // Deep velvety nocturnal Malaysian night outside the ajar front door
    cobaltDeep: "#081038",
    cobaltRich: "#122670",
    cobaltMid: "#1e42a8",
    shadowWarm: "#241326",
    shadowIndigo: "#181432",

    // Enveloping Golden-Amber Domestic Kitchen Sanctuary
    mahoganyBlack: "#1a0607",
    mahoganyDark: "#38110d",
    mahoganyRich: "#661f14",
    teakWarm: "#943d1d",
    amberDeep: "#c9671c",
    amberLush: "#f2a842",
    amberGlow: "#ffdc80",
    bulbCore: "#fffee6",

    // Jewel-Rich Woven Pandanus Tudung Saji
    crimsonShadow: "#5c0e18",
    crimsonRich: "#9e1c26",
    crimsonLush: "#c93b3b",
    crimsonBright: "#eb564b",
    turqDark: "#12494d",
    turqRich: "#2c8582",
    turqBright: "#4cb5ac",
    saffron: "#f2a842",
    saffronBright: "#ffd369",
    creamWarm: "#f7e7c8",
    creamGlow: "#fff8e4",

    // Home-Cooked Malaysian Feast
    curryRed: "#cc3716",
    curryGold: "#ed8224",
    greensDark: "#1d5c32",
    greensBright: "#3e964b",
    fishGold: "#d4802a",
    fishCrisp: "#823c16",
    porcelainWhite: "#fffcf4",
    porcelainShade: "#b59d92",
    oilclothGold: "#f0d39c",
    oilclothEdge: "#5c3330"
  };

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    brush.add("techPen", {
      type: "marker",
      weight: 1.8,
      scatter: 0,
      opacity: 242,
      spacing: 0.25,
      pressure: [0.4, 1.0, 0.4],
      markerTip: false,
      noise: 0
    });
    brush.add("techBold", {
      type: "marker",
      weight: 3.4,
      scatter: 0,
      opacity: 248,
      spacing: 0.22,
      pressure: [0.6, 1.0, 0.6],
      markerTip: false,
      noise: 0
    });
  }

  function drawPoly(pts, curve = 0) {
    brush.beginShape(curve);
    for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
    brush.endShape(CLOSE);
  }

  function washPoly(pts, col, op = 255, curve = 0) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, op);
    drawPoly(pts, curve);
    brush.noWash();
  }

  function glazePoly(pts, col, op = 140, bleed = 0.14, dir = "out", tex = 0.45, border = 0.05, curve = 0) {
    brush.noStroke();
    brush.noWash();
    brush.noHatch();
    brush.fill(col, op);
    brush.fillBleed(bleed, dir);
    brush.fillTexture(tex, border);
    drawPoly(pts, curve);
    brush.noFill();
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

  // Sumptuous warm-plum-indigo Technicolor cast shadow beneath dishes (never cold flat blue!)
  function softShadow(cx, cy, rx, ry, rot = 0) {
    washPoly(ellipsePts(cx, cy, rx * 1.1, ry * 1.1, rot, 24), "#4f2d38", 52, 0.35);
    washPoly(ellipsePts(cx, cy, rx * 0.96, ry * 0.96, rot, 24), PAL.shadowWarm, 98, 0.35);
    washPoly(ellipsePts(cx, cy, rx * 0.80, ry * 0.80, rot, 22), PAL.mahoganyBlack, 96, 0.35);
  }

  // ===========================================================================
  // LAYER 1: WARM AMBER KITCHEN SANCTUARY, AJAR NIGHT DOORWAY & WALL CLOCK
  // ===========================================================================
  function paintKitchenSanctuary() {
    washPoly([[0, 0], [1200, 0], [1200, 620], [0, 620]], PAL.mahoganyBlack, 255);
    washPoly([[290, 0], [1200, 0], [1200, 620], [280, 620]], PAL.mahoganyDark, 232);

    // Seamless ultra-smooth 36-layer golden-amber domestic glow across kitchen wall!
    for (let k = 36; k >= 1; k--) {
      const f = k / 36;
      const rx = 75 + f * 620, ry = 60 + f * 485;
      const col = f > 0.65 ? PAL.mahoganyRich : (f > 0.35 ? PAL.teakWarm : PAL.amberDeep);
      washPoly(ellipsePts(618, 278, rx, ry, 0, 30), col, 11, 0.4);
    }
    for (let k = 20; k >= 1; k--) {
      const f = k / 20;
      washPoly(ellipsePts(615, 225, 40 + f * 290, 32 + f * 225, 0, 26), PAL.amberLush, 10, 0.4);
    }

    // Vintage warm ochre kitchen wall tiles glowing gently behind dining chairs
    const tileY0 = 368, tileY1 = 605;
    washPoly([[312, tileY0], [1200, tileY0 + 12], [1200, tileY1], [312, tileY1]], "#7a4422", 112);
    brush.noFill(); brush.noWash();
    brush.set("rotring", "#36160e", 0.52);
    for (let y = tileY0; y <= tileY1; y += 48) brush.line(312, y, 1200, y + 10);
    for (let x = 355; x <= 1185; x += 58) brush.line(x, tileY0, x, tileY1);

    // ---- SLIGHTLY AJAR WOODEN FRONT DOORWAY TO COOL STARRY MALAYSIAN NIGHT (LEFT) ----
    const doorOpen = [[46, 36], [274, 48], [268, 600], [42, 605]];
    washPoly(doorOpen, PAL.cobaltDeep, 255);
    washPoly([[48, 40], [272, 50], [268, 440], [44, 448]], PAL.cobaltRich, 195);
    washPoly([[48, 280], [270, 285], [268, 545], [44, 550]], PAL.cobaltMid, 95);

    // Radiant silver crescent moon & starry night sky outside the unlocked home door
    washPoly(ellipsePts(142, 146, 42, 42, 0, 18), PAL.cobaltMid, 72, 0.3);
    washPoly(ellipsePts(142, 146, 21, 21, 0, 18), "#eef4ff", 245, 0.3);
    washPoly(ellipsePts(150, 140, 18, 18, 0, 18), PAL.cobaltRich, 252, 0.3);
    for (const [sx, sy] of [[86, 88], [198, 98], [116, 208], [224, 174], [168, 248], [82, 168], [212, 242]]) {
      washPoly(ellipsePts(sx, sy, 2.4, 2.4, 0, 8), "#f5f8ff", 236);
    }

    // Lush swaying dark-indigo coconut palm silhouette glimpsed outside the ajar front door
    const drawNightPalmFrond = (bx, by, mx, my, ex, ey) => {
      brush.noFill(); brush.noWash();
      brush.set("techPen", "#04081c", 1.8);
      brush.spline([[bx, by], [mx, my], [ex, ey]], 0.5);
      for (let k = 1; k <= 12; k++) {
        const t = k / 13, s = 1 - t;
        const fx = s * s * bx + 2 * s * t * mx + t * t * ex;
        const fy = s * s * by + 2 * s * t * my + t * t * ey;
        const lf = 16 + 26 * sin(t * 175);
        const tilt = ex > bx ? 8 : -8;
        washPoly([[fx, fy], [fx + tilt * 0.4 - 2, fy + lf * 0.45], [fx + tilt, fy + lf], [fx + tilt * 0.4 + 2, fy + lf * 0.45]], "#04081c", 245, 0.1);
      }
    };
    drawNightPalmFrond(46, 355, 132, 278, 232, 286);
    drawNightPalmFrond(46, 385, 148, 344, 244, 382);
    drawNightPalmFrond(268, 442, 178, 396, 86, 424);
    drawNightPalmFrond(268, 476, 172, 456, 98, 502);

    // Swung-ajar timber front door slab with carved recessed panels & glowing brass knob!
    const doorSlab = [[246, 48], [326, 78], [318, 602], [240, 598]];
    washPoly(doorSlab, PAL.mahoganyDark, 255);
    washPoly([[258, 92], [312, 112], [308, 290], [254, 278]], "#290b09", 220);
    washPoly([[254, 320], [308, 332], [304, 540], [250, 535]], "#290b09", 220);
    brush.set("rotring", PAL.mahoganyBlack, 1.6); drawPoly(doorSlab);
    brush.set("techPen", PAL.amberLush, 1.45); brush.line(325, 80, 317, 598);
    washPoly(ellipsePts(268, 398, 9, 9, 0, 14), PAL.saffronBright, 250);
    washPoly(ellipsePts(266, 396, 4, 4, 0, 10), "#fffce8", 255);
    // Door jamb & lintel
    washPoly([[16, 24], [308, 38], [308, 56], [16, 42]], PAL.mahoganyBlack, 255);
    washPoly([[16, 24], [50, 26], [46, 606], [14, 606]], PAL.mahoganyBlack, 255);

    // ---- CLASSIC ROUND FAMILY WALL CLOCK READING LATE EVENING (10:35 PM) ----
    const clx = 955, cly = 238, clr = 74;
    washPoly(ellipsePts(clx + 8, cly + 12, clr + 10, clr + 10, 0, 26), PAL.mahoganyBlack, 165, 0.3);
    washPoly(ellipsePts(clx, cly, clr + 8, clr + 8, 0, 26), PAL.mahoganyDark, 255, 0.3);
    washPoly(ellipsePts(clx, cly, clr, clr, 0, 26), PAL.saffron, 248, 0.3);
    washPoly(ellipsePts(clx, cly, clr - 9, clr - 9, 0, 26), PAL.creamGlow, 254, 0.3);
    brush.noFill(); brush.noWash();
    for (let h = 0; h < 12; h++) {
      const a = h * 30;
      brush.set("techPen", PAL.mahoganyBlack, h % 3 === 0 ? 1.55 : 0.75);
      brush.line(clx + cos(a) * (clr - 24), cly + sin(a) * (clr - 24), clx + cos(a) * (clr - 13), cly + sin(a) * (clr - 13));
    }
    brush.set("techBold", PAL.mahoganyBlack, 1.35); brush.line(clx, cly, clx - 28, cly - 14);
    brush.set("techPen", PAL.mahoganyBlack, 1.4); brush.line(clx, cly, clx - 26, cly + 38);
    washPoly(ellipsePts(clx, cly, 5.5, 5.5, 0, 12), PAL.crimsonLush, 255);
    brush.set("techPen", "#ffffff", 0.9);
    brush.spline([[clx - 42, cly - 22], [clx - 20, cly - 44], [clx + 12, cly - 48]], 0.5);

    // ---- OVERHEAD TURQUOISE ENAMEL PENDANT LAMP & VOLUMETRIC GOLDEN LIGHT CONE ----
    const lx = 612, ly = 114;
    brush.set("techPen", PAL.mahoganyBlack, 1.6); brush.line(lx, 0, lx, ly - 34);
    // Feathered golden-amber volumetric lamp cone enveloping the dinner table!
    washPoly([[lx - 82, ly + 18], [lx + 82, ly + 18], [1185, 650], [45, 650]], PAL.amberLush, 36);
    washPoly([[lx - 54, ly + 18], [lx + 54, ly + 18], [975, 680], [235, 680]], PAL.amberGlow, 38);
    washPoly([[lx - 34, ly + 20], [lx + 34, ly + 20], [820, 710], [400, 710]], PAL.bulbCore, 24);

    washPoly(ellipsePts(lx, ly + 18, 92, 24, 0, 24), PAL.bulbCore, 250, 0.2);
    washPoly(ellipsePts(lx, ly + 23, 28, 22, 0, 18), "#ffffff", 255, 0.3);
    washPoly([[lx - 24, ly - 36], [lx + 24, ly - 36], [lx + 94, ly + 15], [lx - 94, ly + 15]], PAL.turqDark, 255, 0.2);
    washPoly([[lx - 18, ly - 32], [lx + 18, ly - 32], [lx + 72, ly + 12], [lx - 72, ly + 12]], PAL.turqRich, 205, 0.2);
    brush.noFill(); brush.noWash();
    brush.set("techPen", PAL.amberGlow, 1.25);
    brush.spline([[lx - 90, ly + 15], [lx, ly + 23], [lx + 90, ly + 15]], 0.35);
  }

  // ===========================================================================
  // LAYER 2: WARM TURNED-SPINDLE TEAK DINING CHAIRS
  // ===========================================================================
  function paintTeakChair(cx, topY, dir = 1) {
    washPoly([[cx - 94, topY], [cx - 74, topY], [cx - 68, 605], [cx - 88, 605]], PAL.mahoganyDark, 255);
    washPoly([[cx + 74, topY], [cx + 94, topY], [cx + 88, 605], [cx + 68, 605]], PAL.mahoganyDark, 255);
    washPoly([[cx - 98, topY - 10], [cx, topY - 26], [cx + 98, topY - 10], [cx + 92, topY + 26], [cx, topY + 14], [cx - 92, topY + 26]], PAL.mahoganyRich, 255, 0.2);
    for (let s = -2; s <= 2; s++) {
      const sx = cx + s * 28;
      washPoly([[sx - 6, topY + 16], [sx + 6, topY + 16], [sx + 5, 602], [sx - 5, 602]], PAL.mahoganyRich, 248);
      brush.set("techPen", PAL.amberLush, 0.78);
      brush.line(sx - dir * 3, topY + 20, sx - dir * 3, 594);
    }
    brush.set("techPen", PAL.amberGlow, 1.35);
    brush.spline([[cx - 92, topY - 8], [cx, topY - 22], [cx + 92, topY - 8]], 0.4);
  }

  // ===========================================================================
  // LAYER 3: WARM GOLDEN-AMBER FLORAL OILCLOTH DINING TABLE!
  // ===========================================================================
  function paintDiningTable() {
    // Rich warm honey-cream oilcloth base (NO cold grey-blue wash!)
    washPoly([[-10, 590], [1210, 600], [1210, 1210], [-10, 1210]], "#d9b078", 255);

    const clampTable = (pts) => pts.map(([x, y]) => [x, max(594, y)]);

    // Enveloping warm golden-amber lamp pool glowing generously over the center of the dinner table!
    for (let k = 24; k >= 1; k--) {
      const f = k / 24;
      const col = f > 0.65 ? PAL.oilclothGold : (f > 0.32 ? PAL.creamWarm : PAL.creamGlow);
      washPoly(clampTable(ellipsePts(615, 822, 160 + f * 580, 105 + f * 355, 0, 28)), col, 15, 0.35);
    }
    for (let k = 14; k >= 1; k--) {
      const f = k / 14;
      washPoly(clampTable(ellipsePts(615, 795, 110 + f * 330, 68 + f * 195, 0, 26)), PAL.amberGlow, 11, 0.35);
    }

    // Lush warm mahogany-burgundy-to-midnight corner vignette (keeping the table irresistibly cozy & warm!)
    for (let k = 0; k < 20; k++) {
      const f = k / 20;
      const w = 235 * (1 - f);
      const col = f < 0.45 ? PAL.oilclothEdge : PAL.cobaltNight;
      washPoly([[0, 592], [w, 593], [w - 48, 1200], [0, 1200]], col, 9);
      washPoly([[1200 - w, 600], [1200, 601], [1200, 1200], [1200 - w + 48, 1200]], col, 8);
    }
    for (let k = 0; k < 16; k++) {
      const f = k / 16;
      const h = 195 * (1 - f);
      washPoly([[0, 1200 - h], [1200, 1200 - h], [1200, 1200], [0, 1200]], f < 0.5 ? "#381c26" : PAL.cobaltDeep, 10);
    }

    // Subtle cool moonlit breath kissing ONLY the very far-left corner right below the ajar night door!
    washPoly([[0, 594], [250, 596], [140, 748], [0, 765]], PAL.cobaltRich, 46);

    // Nostalgic Malaysian floral-and-lattice printed plastic oilcloth pattern
    brush.noFill(); brush.noWash();
    brush.set("cpencil", "#c79b64", 0.52);
    for (let i = -5; i <= 11; i++) {
      brush.line(i * 145, 594, i * 195 - 160, 1200);
      brush.line(i * 145 + 110, 594, i * 195 - 390, 1200);
    }
    for (const [fx, fy] of [[148, 722], [176, 895], [132, 1072], [320, 1098], [520, 1126], [982, 682], [1068, 796], [1038, 968], [1084, 1110], [875, 1118]]) {
      for (let p = 0; p < 5; p++) {
        const a = p * 72 + fx;
        washPoly(ellipsePts(fx + cos(a) * 14, fy + sin(a) * 9, 8.5, 6.2, a, 10), "#d95b5b", 135, 0.35);
      }
      washPoly(ellipsePts(fx, fy, 5.5, 4.2, 0, 10), PAL.saffronBright, 165, 0.3);
      washPoly(ellipsePts(fx + 18, fy + 8, 9, 5, 22, 10), PAL.turqRich, 120, 0.3);
      washPoly(ellipsePts(fx - 17, fy + 9, 8.5, 4.5, -24, 10), PAL.turqRich, 120, 0.3);
    }

    // Crisp warm mahogany wooden rear table horizon trim
    washPoly([[0, 586], [1200, 596], [1200, 606], [0, 596]], PAL.mahoganyBlack, 248);
    brush.set("techPen", PAL.amberDeep, 0.95);
    brush.line(0, 590, 1200, 600);
  }

  // ===========================================================================
  // LAYER 4: HOME-COOKED MALAYSIAN FEAST WAITING UNDER THE TUDUNG SAJI
  // ===========================================================================
  function paintHomeCookedDishes() {
    // 1. Classic Porcelain Bowl of Glowing Golden-Crimson Home-Cooked Curry (Kari Ayam!)
    const cx = 656, cy = 746;
    softShadow(cx - 8, cy + 38, 92, 40, 0);
    // Smooth rounded porcelain bowl profile (never flat-bottomed!)
    const curryBowl = [
      [cx - 86, cy], [cx - 78, cy + 32], [cx - 52, cy + 52], [cx, cy + 60],
      [cx + 52, cy + 52], [cx + 78, cy + 32], [cx + 86, cy]
    ];
    washPoly(curryBowl, PAL.porcelainWhite, 255, 0.35);
    washPoly([[cx - 84, cy + 4], [cx - 6, cy + 16], [cx - 24, cy + 56], [cx - 66, cy + 42]], PAL.porcelainShade, 78, 0.3);
    brush.noFill(); brush.set("rotring", PAL.cobaltRich, 1.05);
    brush.spline([[cx - 74, cy + 28], [cx, cy + 43], [cx + 74, cy + 28]], 0.45);
    washPoly(ellipsePts(cx, cy, 86, 35, 0, 28), PAL.porcelainWhite, 255, 0.25);
    washPoly(ellipsePts(cx, cy + 2, 74, 27, 0, 26), PAL.curryRed, 255, 0.25);
    washPoly(ellipsePts(cx + 8, cy, 60, 20, -6, 22), PAL.curryGold, 220, 0.3);
    washPoly(ellipsePts(cx - 18, cy + 2, 22, 11, -12, 14), "#a84214", 242, 0.3);
    washPoly(ellipsePts(cx + 22, cy + 5, 18, 9, 15, 14), "#ba561c", 242, 0.3);
    washPoly(ellipsePts(cx + 4, cy - 6, 12, 5, -24, 10), PAL.greensBright, 248, 0.25);
    washPoly(ellipsePts(cx + 16, cy - 9, 10, 4.5, 18, 10), PAL.greensDark, 248, 0.25);
    brush.set("techPen", PAL.bulbCore, 1.15);
    brush.spline([[cx - 32, cy - 8], [cx - 6, cy - 12], [cx + 20, cy - 7]], 0.5);
    washPoly([[cx + 52, cy - 6], [cx + 114, cy - 34], [cx + 120, cy - 22], [cx + 60, cy + 4]], PAL.creamGlow, 252, 0.15);

    // 2. Vintage Floral Oval Platter of Crispy Golden Fried Ikan Kembung
    const fx = 885, fy = 780;
    softShadow(fx - 8, fy + 22, 124, 52, 10);
    washPoly(ellipsePts(fx, fy, 122, 50, 10, 28), PAL.porcelainWhite, 255, 0.25);
    brush.noFill(); brush.set("rotring", PAL.turqRich, 1.15);
    drawPoly(ellipsePts(fx, fy, 108, 42, 10, 28), 0.25);

    const drawFriedFish = (x, y, rot) => {
      push();
      translate(x, y); rotate(rot);
      const body = [[-64, 0], [-32, -16], [16, -15], [48, -4], [68, -14], [60, 0], [68, 14], [48, 4], [16, 15], [-32, 16]];
      washPoly(body, PAL.fishCrisp, 254, 0.3);
      washPoly([[-56, -2], [-26, -13], [18, -12], [44, -2], [18, 8], [-28, 8]], PAL.fishGold, 228, 0.3);
      brush.set("rotring", "#4d1e0a", 1.2);
      for (const sx of [-24, -6, 12]) brush.line(sx, -11, sx + 8, 9);
      brush.set("techPen", PAL.amberGlow, 1.05);
      brush.spline([[-34, -9], [0, -10], [28, -5]], 0.5);
      pop();
    };
    drawFriedFish(fx - 12, fy - 12, 8);
    drawFriedFish(fx + 10, fy + 12, 12);
    washPoly(ellipsePts(fx - 56, fy + 16, 12, 9, -15, 12), PAL.greensBright, 248, 0.3);
    washPoly(ellipsePts(fx + 52, fy - 18, 9, 4.5, 25, 10), PAL.crimsonBright, 248, 0.3);

    // 3. Dish of Emerald Stir-Fried Kangkung Belacan
    const gx = 772, gy = 674;
    softShadow(gx - 6, gy + 18, 86, 36, -4);
    washPoly(ellipsePts(gx, gy, 84, 34, -4, 24), PAL.porcelainWhite, 255, 0.25);
    washPoly(ellipsePts(gx, gy + 2, 70, 25, -4, 22), PAL.greensDark, 252, 0.3);
    washPoly(ellipsePts(gx + 6, gy - 2, 56, 18, -6, 20), PAL.greensBright, 218, 0.3);
    brush.noFill();
    for (let k = 0; k < 14; k++) {
      const sx = gx + random(-46, 44), sy = gy + random(-14, 14);
      brush.set("techPen", k % 3 === 0 ? "#85d672" : PAL.greensBright, 1.15);
      brush.spline([[sx, sy], [sx + random(-14, 16), sy + random(-8, 8)], [sx + random(-18, 22), sy + random(-6, 8)]], 0.5);
    }
    for (const [rx, ry] of [[gx - 18, gy - 4], [gx + 16, gy + 4], [gx + 4, gy - 8]]) {
      washPoly(ellipsePts(rx, ry, 5.5, 3.2, 20, 8), PAL.crimsonBright, 248);
    }

    // 4. Beloved Tiny Saucer of Sambal Belacan & Calamansi Lime Beside the Rice Plate
    const sbx = 528, sby = 1020;
    softShadow(sbx - 5, sby + 12, 46, 22, 0);
    washPoly(ellipsePts(sbx, sby, 44, 21, 0, 20), PAL.porcelainWhite, 255, 0.25);
    washPoly(ellipsePts(sbx, sby + 1, 30, 13, 0, 18), PAL.crimsonLush, 252, 0.25);
    washPoly(ellipsePts(sbx + 4, sby, 20, 8, -10, 14), PAL.crimsonBright, 232, 0.25);
    washPoly(ellipsePts(sbx - 18, sby - 2, 10, 7.5, -18, 12), PAL.greensBright, 248, 0.25);
    washPoly(ellipsePts(sbx - 18, sby - 2, 6.5, 4.8, -18, 10), "#d9f57a", 242, 0.25);

    // 5. HERO WAITING PLACE SETTING: STEAMING SNOWY WHITE RICE, MUG, SPOON & FORK!
    const px = 720, py = 964;
    softShadow(px - 14, py + 24, 152, 74, -3);
    washPoly(ellipsePts(px, py, 148, 72, -3, 30), PAL.porcelainWhite, 255, 0.25);
    washPoly(ellipsePts(px - 22, py + 12, 124, 52, -3, 26), PAL.porcelainShade, 52, 0.25);
    brush.noFill();
    brush.set("rotring", PAL.turqRich, 1.45); drawPoly(ellipsePts(px, py, 134, 62, -3, 30), 0.25);
    brush.set("rotring", PAL.saffron, 0.85); drawPoly(ellipsePts(px, py, 125, 56, -3, 28), 0.25);

    const ricePts = [
      [px - 88, py + 6], [px - 68, py - 28], [px - 22, py - 46], [px + 28, py - 44],
      [px + 72, py - 24], [px + 86, py + 8], [px + 54, py + 32], [px, py + 38], [px - 58, py + 30]
    ];
    washPoly(ricePts, "#eadbc6", 255, 0.45);
    washPoly([[px - 74, py + 2], [px - 56, py - 26], [px + 18, py - 42], [px + 68, py - 18], [px + 42, py + 18], [px - 36, py + 20]], "#fffef8", 250, 0.45);
    brush.noFill();
    for (let i = 0; i < 72; i++) {
      const rx = px + random(-68, 68), ry = py + random(-32, 24);
      if (Math.hypot((rx - px) / 76, (ry - py + 4) / 36) > 1) continue;
      brush.set("rotring", ry < py - 4 ? "#ffffff" : "#c7b8a8", random(0.55, 0.95));
      const a = random(180);
      brush.line(rx, ry, rx + cos(a) * 6.5, ry + sin(a) * 4.5);
    }

    // Folded turquoise cloth napkin + gleaming stainless steel spoon & fork
    softShadow(912, 982, 62, 62, 6);
    washPoly([[876, 902], [978, 916], [964, 1044], [858, 1028]], PAL.turqDark, 248, 0.06);
    washPoly([[880, 906], [974, 918], [962, 1038], [862, 1024]], PAL.turqRich, 215, 0.06);
    washPoly([[905, 938], [912, 938], [903, 1024], [895, 1024]], "#cfd8e2", 252, 0.05);
    washPoly(ellipsePts(910, 926, 11.5, 19, 6, 16), "#eff5f9", 255, 0.3);
    brush.set("techPen", "#ffffff", 1.1); brush.line(908, 914, 900, 1020);
    washPoly([[941, 940], [947, 940], [940, 1028], [933, 1028]], "#cfd8e2", 252, 0.05);
    brush.set("techPen", "#eef4f8", 1.2);
    for (const tx of [-6, -2, 2, 6]) brush.line(945 + tx, 914, 944 + tx * 0.55, 942);
    brush.line(939, 941, 950, 942);

    // Classic vintage ceramic mug of warm tea with tiny floral blossom motif
    const mx = 1006, my = 868;
    softShadow(mx - 8, my + 56, 48, 22, 0);
    brush.noFill(); brush.set("techBold", PAL.creamGlow, 2.2);
    brush.spline([[mx + 34, my - 10], [mx + 62, my + 4], [mx + 58, my + 32], [mx + 34, my + 38]], 0.55);
    washPoly([[mx - 38, my - 26], [mx + 38, my - 26], [mx + 34, my + 52], [mx - 34, my + 52]], PAL.creamWarm, 255, 0.15);
    washPoly([[mx - 38, my - 24], [mx - 6, my - 24], [mx - 8, my + 52], [mx - 34, my + 52]], PAL.porcelainShade, 72, 0.15);
    washPoly(ellipsePts(mx, my + 50, 34, 12, 0, 18), PAL.creamWarm, 255, 0.25);
    // Tiny vintage blossom painted on side of mug
    washPoly(ellipsePts(mx + 2, my + 16, 7, 7, 0, 10), PAL.crimsonBright, 165);
    washPoly(ellipsePts(mx + 2, my + 16, 3, 3, 0, 8), PAL.saffronBright, 225);
    washPoly(ellipsePts(mx, my - 26, 38, 14, 0, 20), PAL.porcelainWhite, 255, 0.25);
    washPoly(ellipsePts(mx, my - 25, 31, 10, 0, 18), "#a64c1c", 252, 0.25);
    brush.set("techPen", "#ffffff", 1.15); brush.line(mx + 14, my - 12, mx + 12, my + 44);
  }

  // ===========================================================================
  // LAYER 5: HERO HAND-WOVEN PANDANUS TUDUNG SAJI (TILTED TENDERLY AJAR!)
  // ===========================================================================
  function paintHeroTudungSaji() {
    const TX = 374, TY = 758;
    softShadow(TX + 12, TY + 102, 266, 92, -6);

    push();
    translate(TX, TY);
    rotate(-17);

    washPoly(ellipsePts(0, 62, 244, 72, 0, 32), "#47251a", 255, 0.2);
    washPoly(ellipsePts(28, 56, 192, 50, 0, 26), PAL.amberDeep, 125, 0.25);
    brush.noFill(); brush.set("rotring", "#8c5634", 0.9);
    for (let k = -4; k <= 4; k++) brush.line(k * 44, 24, k * 52, 118);

    const domePt = (u, v) => {
      const rx = 248 * Math.pow(v, 0.78);
      const yBase = -182 + 244 * Math.pow(v, 0.94);
      const ang = (u * 0.5 + 0.5) * 180;
      return [-cos(ang) * rx, yBase + sin(ang) * 72 * v];
    };

    const domeOutline = [];
    for (let i = 0; i <= 14; i++) domeOutline.push(domePt(-1, i / 14));
    for (let i = 1; i <= 24; i++) domeOutline.push(domePt(lerp(-1, 1, i / 24), 1));
    for (let i = 13; i >= 0; i--) domeOutline.push(domePt(1, i / 14));
    washPoly(domeOutline, PAL.creamWarm, 255, 0.15);

    const bands = [
      [0.0, 0.22, PAL.crimsonLush, 250],
      [0.22, 0.36, PAL.saffron, 246],
      [0.36, 0.62, PAL.turqRich, 248],
      [0.62, 0.78, PAL.crimsonRich, 250],
      [0.78, 0.92, PAL.saffron, 246],
      [0.92, 1.0, PAL.turqDark, 252]
    ];
    for (const [v0, v1, col, op] of bands) {
      const strip = [];
      for (let i = 0; i <= 22; i++) strip.push(domePt(lerp(-1, 1, i / 22), v0));
      for (let i = 22; i >= 0; i--) strip.push(domePt(lerp(-1, 1, i / 22), v1));
      washPoly(strip, col, op, 0.12);
      glazePoly(strip, col, 130, 0.08, "in", 0.5, 0.15, 0.12);
    }

    for (let i = 0; i < 10; i++) {
      const u0 = lerp(-0.96, 0.96, i / 10), u1 = lerp(-0.96, 0.96, (i + 1) / 10), um = (u0 + u1) * 0.5;
      washPoly([domePt(um, 0.38), domePt(u1, 0.49), domePt(um, 0.60), domePt(u0, 0.49)], i % 2 === 0 ? PAL.creamGlow : PAL.saffronBright, 244, 0.02);
      washPoly([domePt(um, 0.44), domePt(lerp(um, u1, 0.48), 0.49), domePt(um, 0.54), domePt(lerp(um, u0, 0.48), 0.49)], PAL.crimsonBright, 246, 0.02);
    }
    for (let i = 0; i < 14; i++) {
      const u0 = lerp(-0.98, 0.98, i / 14), u1 = lerp(-0.98, 0.98, (i + 1) / 14), um = (u0 + u1) * 0.5;
      washPoly([domePt(u0, 0.77), domePt(um, 0.63), domePt(u1, 0.77)], i % 2 === 0 ? PAL.creamWarm : PAL.turqBright, 238, 0.02);
    }
    for (let i = 0; i < 18; i++) {
      if (i % 2 === 0) {
        const u0 = lerp(-0.98, 0.98, i / 18), u1 = lerp(-0.98, 0.98, (i + 1) / 18);
        washPoly([domePt(u0, 0.80), domePt(u1, 0.80), domePt(u1, 0.90), domePt(u0, 0.90)], PAL.crimsonLush, 230, 0.02);
      }
    }

    // Three-Strip Technicolor warm-amber lamp glow (right) & nocturnal cobalt shadow (left)!
    const leftShadow = [];
    for (let i = 0; i <= 14; i++) leftShadow.push(domePt(-1, i / 14));
    for (let i = 14; i >= 0; i--) leftShadow.push(domePt(-0.20, i / 14));
    washPoly(leftShadow, PAL.cobaltDeep, 108, 0.2);

    const rightGlow = [];
    for (let i = 0; i <= 12; i++) rightGlow.push(domePt(0.16, lerp(0.06, 0.92, i / 12)));
    for (let i = 12; i >= 0; i--) rightGlow.push(domePt(0.88, lerp(0.06, 0.92, i / 12)));
    washPoly(rightGlow, PAL.amberGlow, 98, 0.25);

    brush.noFill(); brush.noWash();
    brush.set("rotring", "#2b1210", 0.72);
    for (let r = 1; r < 14; r++) {
      const ring = [];
      for (let i = 0; i <= 20; i++) ring.push(domePt(lerp(-1, 1, i / 20), r / 14));
      brush.spline(ring, 0.25);
    }
    for (let c = -9; c <= 9; c++) {
      const rib = [];
      for (let r = 0; r <= 10; r++) rib.push(domePt(c / 9.5, r / 10));
      brush.set("rotring", c > 1 ? "#5c2c18" : "#1c0e1a", 0.65);
      brush.spline(rib, 0.2);
    }

    const rimPts = [];
    for (let i = 0; i <= 26; i++) rimPts.push(domePt(lerp(-1, 1, i / 26), 1.0));
    brush.set("techBold", "#4a2212", 2.4); brush.spline(rimPts, 0.25);
    brush.set("techPen", PAL.saffronBright, 1.35); brush.spline(rimPts.slice(12, 26), 0.25);
    brush.set("rotring", "#1d0c06", 1.1);
    for (let i = 1; i < 25; i++) {
      const p = rimPts[i];
      brush.line(p[0] - 4, p[1] - 7, p[0] + 4, p[1] + 7);
    }

    washPoly(ellipsePts(0, -182, 26, 12, 0, 16), PAL.crimsonRich, 255, 0.2);
    brush.noFill();
    brush.set("techBold", PAL.saffron, 1.5);
    brush.spline([[-14, -184], [-12, -214], [0, -222], [12, -214], [14, -184]], 0.55);
    brush.set("rotring", PAL.mahoganyBlack, 1.15);
    brush.spline([[-14, -184], [-12, -214], [0, -222], [12, -214], [14, -184]], 0.55);
    pop();
  }

  // ===========================================================================
  // LAYER 6: FEATHERY RISING GOLDEN STEAM WISPS & WARM LAMP MOTES (NO LOOPS!)
  // ===========================================================================
  function paintSteamAndBloom() {
    // Delicate non-crossing upward S-curve steam plumes rising lazily from curry, rice & warm tea!
    const steamSpecs = [
      [638, 718, 175, -14], [662, 712, 205, 18], [682, 720, 155, -10],
      [700, 912, 168, -16], [724, 906, 198, 16], [748, 914, 150, -12],
      [776, 650, 130, 14], [1006, 834, 125, -12]
    ];
    for (const [sx, sy, h, sway] of steamSpecs) {
      // Soft wispy overlapping steam puffs + delicate fading spline
      for (let k = 0; k < 12; k++) {
        const t = k / 11;
        const px = sx + sin(t * 210) * sway;
        const py = sy - t * h;
        const rad = 6 + t * 14;
        const op = round(26 * sin(t * 180));
        if (op > 4) washPoly(ellipsePts(px, py, rad, rad * 1.4, 0, 12), PAL.creamGlow, op, 0.4);
      }
      const pts = [];
      for (let k = 0; k <= 8; k++) {
        const t = k / 8;
        pts.push([sx + sin(t * 210) * sway, sy - t * h]);
      }
      brush.noFill(); brush.noWash();
      brush.set("2H", "#fff6d8", 0.52);
      brush.spline(pts, 0.65);
    }

    // Soft golden Technicolor bloom around pendant bulb & warm floating dust motes!
    brush.noFill(); brush.noWash();
    brush.set("spray", PAL.amberGlow, 1.4);
    for (let i = 0; i < 65; i++) {
      const a = random(360), r = random(18, 195);
      const bx = 612 + cos(a) * r, by = 136 + sin(a) * r * 0.7;
      brush.line(bx, by, bx + random(-5, 5), by + random(-5, 5));
    }
    brush.noStroke();
    for (let i = 0; i < 28; i++) {
      brush.wash(PAL.bulbCore, random(85, 175));
      brush.circle(random(320, 920), random(205, 610), random(1.8, 3.6));
    }
    brush.noWash();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(10001);
    noiseSeed(10001);
    background("#110f24");

    paintKitchenSanctuary();
    paintTeakChair(480, 392, 1);
    paintTeakChair(918, 412, -1);
    paintDiningTable();
    paintHomeCookedDishes();
    paintHeroTudungSaji();
    paintSteamAndBloom();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
