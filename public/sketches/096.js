(function () {
  // Scene 096: Tucking In With a Well-Loved Bantal Busuk
  // Style: Gongbi Fine-Fibre Silk Wash (ref 002.js)
  const SILK = "#e3d3b3";
  const INK = "#1c1518";
  const WOOD = "#4a2c24";
  const WOOD_MID = "#6b4336";
  const NIGHT_DEEP = "#1b2842";
  const NIGHT_MID = "#2c446b";
  const MOON_BLUE = "#8faac9";
  const MOON_PALE = "#dbe6f0";
  const ROSE_FADE = "#d99aa6";
  const ROSE_DEEP = "#a35e6e";
  const CREAM_SHEET = "#eee8dc";
  const WARM_GLOW = "#f4dfb8";

  const FIBRE_IN = [
    "#f9f6ef", "#f9f6ef", "#f1eadc", "#f1eadc", "#e4dac8",
    "#dbe4ee", "#c5d6e6", "#eccdd3", "#dba4ae"
  ];
  const FIBRE_OUT = [
    "#fbf8f1", "#fbf8f1", "#f0e9da", "#dfe7f0", "#cbd9e6", "#ecd0d5"
  ];

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function cr(p0, p1, p2, p3, t) {
    const t2 = t * t, t3 = t2 * t;
    return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
  }

  function smoothClosed(pts, n = 6) {
    const out = [], L = pts.length;
    for (let i = 0; i < L; i++) {
      const p0 = pts[(i - 1 + L) % L], p1 = pts[i], p2 = pts[(i + 1) % L], p3 = pts[(i + 2) % L];
      for (let k = 0; k < n; k++) {
        const t = k / n;
        out.push([cr(p0[0], p1[0], p2[0], p3[0], t), cr(p0[1], p1[1], p2[1], p3[1], t)]);
      }
    }
    return out;
  }

  function inPoly(poly, x, y) {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  }

  function polyShape(pts) {
    brush.beginShape(0);
    for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
    brush.endShape(CLOSE);
  }

  function glaze(pts, col, op, bleed = 0.06) {
    brush.noStroke();
    brush.noHatch();
    brush.noWash();
    brush.fill(col, op);
    brush.fillBleed(bleed);
    brush.fillTexture(0.24, 0.14);
    polyShape(pts);
    brush.noFill();
  }

  function opaque(pts, col, op = 255) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, op);
    polyShape(pts);
    brush.noWash();
  }

  function outline(pts, name, col, w) {
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.set(name, col, w);
    polyShape(pts);
  }

  // Soft delicate cotton-fuzz fibre (honoring ref 002.js's gossamer mohair halo!)
  function fibre(x, y, ang, len, col, w) {
    brush.noFill();
    brush.noWash();
    brush.set("rotring", col, w);
    if (random() < 0.3) {
      const a2 = ang + random(-24, 24);
      const mx = x + cos(ang) * len * 0.54, my = y + sin(ang) * len * 0.54;
      brush.spline([[x, y], [mx, my], [mx + cos(a2) * len * 0.46, my + sin(a2) * len * 0.46]], 0.5);
    } else {
      brush.line(x, y, x + cos(ang) * len, y + sin(ang) * len);
    }
  }

  function edgeFibres(poly, step, l0, l1, pal, spread) {
    const n = poly.length;
    for (let i = 0; i < n; i++) {
      const a = poly[i], b = poly[(i + 1) % n];
      const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
      if (d < 0.1) continue;
      let nx = dy / d, ny = -dx / d;
      const mx = (a[0] + b[0]) * 0.5, my = (a[1] + b[1]) * 0.5;
      if (inPoly(poly, mx + nx * 3, my + ny * 3)) { nx = -nx; ny = -ny; }
      const base = atan2(ny, nx);
      const cnt = floor(d / step + random());
      for (let k = 0; k < cnt; k++) {
        const t = random(), back = random(0, 3);
        const x = a[0] + dx * t - nx * back, y = a[1] + dy * t - ny * back;
        const len = random() < 0.12 ? random(l1, l1 * 1.35) : random(l0, l1);
        fibre(x, y, base + random(-spread, spread), len, random(pal), random(0.32, 0.58));
      }
    }
  }

  function drawSilkGround() {
    brush.noStroke();
    brush.noHatch();
    brush.noWash();
    brush.fillBleed(0.45);
    brush.fillTexture(0.42, 0.08);
    brush.fill("#cbb286", 24);
    brush.circle(120, 140, 320, 0.4);
    brush.circle(1110, 1080, 340, 0.4);
    brush.fill("#d6c29b", 18);
    brush.circle(460, 620, 420, 0.3);
    brush.noFill();

    brush.set("2H", "#d1be98", 0.52);
    for (let y = 8; y < 1200; y += 12) brush.line(-10, y + random(-0.7, 0.7), 1210, y + random(-0.7, 0.7));
    brush.set("2H", "#d5c4a0", 0.46);
    for (let x = 10; x < 1200; x += 16) brush.line(x + random(-0.7, 0.7), -10, x + random(-0.7, 0.7), 1210);
  }

  function drawMoonlitWindow() {
    const wx = 636, wy = 104, ww = 442, wh = 478;

    // Soft cast frame shadow on silk wall
    opaque([[wx - 12, wy - 10], [wx + ww + 22, wy - 10], [wx + ww + 22, wy + wh + 24], [wx - 12, wy + wh + 24]], "#bfa984", 125);

    // Classic timber window casing
    opaque([[wx - 18, wy - 16], [wx + ww + 18, wy - 16], [wx + ww + 18, wy + wh + 18], [wx - 18, wy + wh + 18]], WOOD, 248);
    outline([[wx - 18, wy - 16], [wx + ww + 18, wy - 16], [wx + ww + 18, wy + wh + 18], [wx - 18, wy + wh + 18]], "pen", INK, 1.0);

    // Tranquil starry tropical night sky outside
    opaque([[wx, wy], [wx + ww, wy], [wx + ww, wy + wh], [wx, wy + wh]], NIGHT_DEEP, 255);
    glaze([[wx, wy + 150], [wx + ww, wy + 150], [wx + ww, wy + wh], [wx, wy + wh]], NIGHT_MID, 145, 0.12);
    glaze([[wx + 24, wy + 295], [wx + ww - 24, wy + 295], [wx + ww - 24, wy + wh], [wx + 24, wy + wh]], "#496890", 80, 0.16);

    // Soft glowing crescent moon & peaceful tropical stars
    brush.noStroke();
    brush.wash("#e6eef6", 35); brush.circle(wx + 286, wy + 108, 76);
    brush.wash("#edf3f8", 55); brush.circle(wx + 286, wy + 108, 46);
    brush.wash("#fbf6e4", 245); brush.circle(wx + 286, wy + 108, 26);
    brush.wash(NIGHT_DEEP, 252); brush.circle(wx + 296, wy + 100, 22);
    brush.noWash();

    for (const [sx, sy] of [[wx + 86, wy + 68], [wx + 156, wy + 114], [wx + 216, wy + 62], [wx + 372, wy + 78], [wx + 345, wy + 178], [wx + 132, wy + 186], [wx + 238, wy + 164]]) {
      brush.noStroke();
      brush.wash("#faf5e6", 225);
      brush.circle(sx, sy, random(1.8, 3.1));
    }
    brush.noWash();

    // Lush silhouetted palm fronds swaying outside the louvers
    const pbx = wx + ww + 8, pby = wy + wh - 42;
    for (const [tx, ty] of [[wx + 225, wy + 255], [wx + 188, wy + 336], [wx + 282, wy + 204], [wx + 312, wy + 382]]) {
      brush.noFill(); brush.noWash();
      const mx = lerp(pbx, tx, 0.52), my = lerp(pby, ty, 0.44) - 24;
      brush.set("pen", "#0e1526", 1.35);
      brush.spline([[pbx, pby], [mx, my], [tx, ty]], 0.55);
      for (let i = 1; i < 11; i++) {
        const t = i / 11, s = 1 - t;
        const px = s * s * pbx + 2 * s * t * mx + t * t * tx;
        const py = s * s * pby + 2 * s * t * my + t * t * ty;
        brush.set("rotring", "#101a2e", 0.85);
        brush.line(px, py, px - 10, py + 26);
      }
    }

    // Horizontal nako glass louver lines
    brush.set("rotring", "#7c9ab8", 0.5);
    for (let ly = wy + 32; ly < wy + wh - 12; ly += 32) brush.line(wx + 4, ly, wx + ww - 4, ly);

    // Classic Malaysian geometric wrought-iron window grilles
    brush.set("pen", "#161c28", 1.05);
    const cols = 4, rows = 4, cw = ww / cols, ch = wh / rows;
    for (let c = 1; c < cols; c++) brush.line(wx + c * cw, wy, wx + c * cw, wy + wh);
    for (let r = 1; r < rows; r++) brush.line(wx, wy + r * ch, wx + ww, wy + r * ch);
    brush.set("rotring", "#1d2433", 0.78);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = wx + (c + 0.5) * cw, cy = wy + (r + 0.5) * ch;
        const dw = cw * 0.28, dh = ch * 0.28;
        brush.line(cx, cy - dh, cx + dw, cy); brush.line(cx + dw, cy, cx, cy + dh);
        brush.line(cx, cy + dh, cx - dw, cy); brush.line(cx - dw, cy, cx, cy - dh);
      }
    }

    // Wooden brass-tipped curtain rod mounted cleanly above window!
    opaque([[wx - 44, wy - 36], [wx + ww + 44, wy - 36], [wx + ww + 44, wy - 26], [wx - 44, wy - 26]], WOOD, 248);
    brush.noStroke(); brush.wash("#c89f54", 245);
    brush.circle(wx - 44, wy - 31, 9); brush.circle(wx + ww + 44, wy - 31, 9);
    brush.noWash();

    // FEATHERED SHEER BILLOWING TROPICAL WHITE CURTAINS (NO HARSH CARTOON OUTLINE!)
    const leftCurtain = smoothClosed([
      [wx - 22, wy - 26], [wx + 124, wy - 26], [wx + 94, wy + 150],
      [wx + 148, wy + 322], [wx + 86, wy + 522], [wx - 36, wy + 516], [wx - 24, wy + 240]
    ], 6);
    const rightCurtain = smoothClosed([
      [wx + ww - 102, wy - 26], [wx + ww + 24, wy - 26], [wx + ww + 26, wy + 250],
      [wx + ww + 12, wy + 524], [wx + ww - 116, wy + 518], [wx + ww - 72, wy + 300], [wx + ww - 134, wy + 145]
    ], 6);

    // Gossamer layered sheer translucent washes (floating in the night breeze!)
    opaque(leftCurtain, "#f5f7f4", 118);
    glaze(leftCurtain, "#eef3f8", 75, 0.14);
    opaque(rightCurtain, "#f5f7f4", 122);
    glaze(rightCurtain, "#eef3f8", 78, 0.14);

    // Whisper-fine flowing vertical fabric drape pleats inside curtains
    brush.noFill(); brush.noWash();
    const lPleats = [
      [[wx + 4, wy - 24], [wx - 10, wy + 165], [wx + 16, wy + 345], [wx - 6, wy + 512]],
      [[wx + 44, wy - 24], [wx + 24, wy + 160], [wx + 58, wy + 338], [wx + 32, wy + 514]],
      [[wx + 88, wy - 24], [wx + 66, wy + 154], [wx + 106, wy + 330], [wx + 68, wy + 516]]
    ];
    const rPleats = [
      [[wx + ww - 76, wy - 24], [wx + ww - 98, wy + 150], [wx + ww - 56, wy + 315], [wx + ww - 88, wy + 514]],
      [[wx + ww - 36, wy - 24], [wx + ww - 56, wy + 158], [wx + ww - 22, wy + 322], [wx + ww - 48, wy + 516]],
      [[wx + ww + 2, wy - 24], [wx + ww - 10, wy + 170], [wx + ww + 8, wy + 340], [wx + ww - 6, wy + 518]]
    ];
    for (const p of [...lPleats, ...rPleats]) {
      brush.set("2H", "#ffffff", 0.55); brush.spline(p, 0.58);
      brush.set("2H", "#9eb0c4", 0.35); brush.spline(p.map(([x, y]) => [x + 5, y]), 0.58);
    }

    // Dreamy silvery-blue moonlight beam slanting diagonally across the bed!
    opaque([[wx + 110, wy + 220], [wx + ww - 105, wy + 210], [655, 960], [185, 865]], MOON_BLUE, 34);
    opaque([[wx + 145, wy + 290], [wx + ww - 135, wy + 280], [595, 922], [275, 850]], "#eef4fa", 28);
  }

  function drawBedAndNightstand() {
    // Subtle warm amber hallway nightlight glow on far-left silk margin
    glaze([[36, 290], [225, 310], [238, 740], [36, 760]], WARM_GLOW, 52, 0.35);

    // Subtle calm silk floor shadow grounding the bed softly
    opaque([[92, 874], [568, 1086], [1082, 964], [1055, 1004], [568, 1126], [80, 916]], "#b5a080", 95);

    // Vintage dark-wood headboard & nightstand
    opaque([[136, 435], [160, 435], [160, 740], [136, 740]], WOOD, 248);
    outline([[136, 435], [160, 435], [160, 740], [136, 740]], "pen", INK, 0.95);
    opaque([[160, 468], [585, 442], [585, 655], [160, 682]], WOOD_MID, 244);
    outline([[160, 468], [585, 442], [585, 655], [160, 682]], "pen", INK, 0.95);
    outline([[190, 496], [552, 474], [552, 622], [190, 646]], "rotring", "#331b15", 0.72);
    brush.set("rotring", WARM_GLOW, 0.85); brush.line(142, 442, 142, 678);

    // Wooden bedside nightstand
    opaque([[58, 608], [160, 594], [196, 630], [90, 648]], WOOD_MID, 246);
    outline([[58, 608], [160, 594], [196, 630], [90, 648]], "pen", INK, 0.9);
    opaque([[90, 648], [196, 630], [196, 785], [90, 804]], WOOD, 246);
    outline([[90, 648], [196, 630], [196, 785], [90, 804]], "pen", INK, 0.9);

    // Adorable retro twin-bell alarm clock (10:15 PM, pure vector lines!)
    const clx = 126, cly = 586;
    brush.noStroke();
    brush.wash("#8faac9", 248); brush.circle(clx - 16, cly - 24, 11); brush.circle(clx + 16, cly - 24, 11);
    brush.wash("#3e5d7a", 252); brush.circle(clx, cly, 26);
    brush.wash("#faf5e8", 252); brush.circle(clx, cly, 21);
    brush.noWash();
    brush.set("rotring", INK, 0.85); brush.circle(clx, cly, 26); brush.circle(clx, cly, 21);
    for (let h = 0; h < 12; h++) {
      const a = h * 30;
      brush.line(clx + cos(a) * 15, cly + sin(a) * 15, clx + cos(a) * 19, cly + sin(a) * 19);
    }
    brush.set("pen", INK, 1.0);
    brush.line(clx, cly, clx - 9, cly - 7);
    brush.line(clx, cly, clx + 13, cly - 1);

    // ---- COZY BED WITH PASTEL CHECKERED COTTON SPREAD ----
    const mattress = [[148, 668], [608, 616], [1074, 772], [1070, 965], [568, 1082], [118, 882]];
    opaque(mattress, CREAM_SHEET, 250);
    glaze(mattress, MOON_PALE, 75, 0.08);
    glaze([[118, 805], [568, 995], [568, 1082], [118, 882]], "#7088a6", 88, 0.08);
    glaze([[568, 995], [1072, 875], [1070, 965], [568, 1082]], "#435c7d", 108, 0.08);

    // Vintage pastel checkered cotton bedsheet grid
    brush.noFill(); brush.noWash();
    for (let i = 1; i < 12; i++) {
      const f = i / 12;
      brush.set("rotring", i % 2 === 0 ? "#9bb2c9" : "#d8b4bc", 0.52);
      brush.line(lerp(148, 608, f), lerp(668, 616, f), lerp(568, 1072, f), lerp(992, 872, f));
    }
    for (let j = 1; j < 10; j++) {
      const f = j / 10;
      brush.set("rotring", j % 2 === 0 ? "#9bb2c9" : "#d8b4bc", 0.52);
      brush.line(lerp(148, 568, f), lerp(668, 992, f), lerp(608, 1072, f), lerp(616, 872, f));
    }
    // Delicate projected moonlight window-grille shadows falling softly across the sheets!
    brush.set("2H", "#7c94b2", 0.55);
    for (const dx of [0, 108, 216]) {
      brush.line(235 + dx, 710, 445 + dx, 845);
      brush.line(335 + dx, 678, 220 + dx, 815);
    }
    outline(mattress, "rotring", "#566373", 0.85);

    // Soft sleeping pillow tucked behind
    const pillow = smoothClosed([[215, 654], [365, 594], [525, 602], [552, 668], [412, 725], [228, 706]], 6);
    opaque(pillow, "#f6f2e8", 250);
    glaze(pillow, MOON_PALE, 62, 0.08);
    glaze([[225, 682], [412, 725], [550, 668], [472, 692], [312, 702]], "#8faac9", 64, 0.1);
    outline(pillow, "rotring", "#687a8c", 0.75);

    // SOFTLY DRAPED FOLDED INDIGO-AND-ROSE BATIK BLANKET across foot of bed (soft natural fabric folds!)
    const blanketTop = smoothClosed([
      [486, 822], [635, 756], [798, 686], [936, 728], [1072, 776], [912, 868], [732, 954], [608, 892]
    ], 5);
    const blanketDrop = smoothClosed([
      [732, 954], [912, 868], [1072, 776], [1076, 870], [1068, 962], [898, 1008], [728, 1048], [724, 998]
    ], 4);
    const blanketFrontLip = smoothClosed([
      [486, 822], [608, 892], [732, 954], [728, 1048], [568, 1082], [468, 1034], [476, 926]
    ], 4);
    opaque(blanketTop, "#2f4469", 248);
    glaze(blanketTop, "#4c6a99", 90, 0.1);
    opaque(blanketDrop, "#1c2b48", 252);
    opaque(blanketFrontLip, "#243658", 250);
    // Soft moonlit blanket fabric fold creases draping over mattress corner
    brush.noFill(); brush.noWash();
    brush.set("rotring", "#6885ad", 0.65);
    brush.spline([[538, 838], [678, 886], [728, 952], [726, 1038]], 0.5);
    brush.spline([[764, 718], [912, 768], [952, 848], [946, 982]], 0.5);

    // Woven rose-and-cream batik floral border band running cleanly across the folded blanket
    const borderStrip = [[512, 810], [826, 692], [866, 706], [554, 832]];
    opaque(borderStrip, ROSE_DEEP, 215);
    brush.noFill(); brush.noWash();
    brush.set("rotring", WARM_GLOW, 0.72);
    brush.line(512, 810, 826, 692);
    brush.line(554, 832, 866, 706);

    // Delicate hand-drawn batik blossom & vine motifs across the draped blanket top
    const bMotifs = [
      [665, 832], [778, 782], [892, 748], [748, 886], [868, 838], [972, 796], [625, 892]
    ];
    for (const [mx, my] of bMotifs) {
      brush.noStroke();
      brush.wash(ROSE_FADE, 155);
      for (let p = 0; p < 5; p++) {
        const a = p * 72 + 18;
        brush.circle(mx + cos(a) * 13, my + sin(a) * 9, 6.8);
      }
      brush.wash(WARM_GLOW, 195); brush.circle(mx, my, 4.8);
      brush.noWash();
      brush.set("rotring", "#7e9abf", 0.55);
      brush.spline([[mx - 24, my + 8], [mx - 10, my - 10], [mx + 14, my + 12], [mx + 26, my - 6]], 0.55);
    }
    outline(blanketTop, "rotring", "#172238", 0.88);
    outline(blanketDrop, "rotring", "#121b2e", 0.88);
    outline(blanketFrontLip, "rotring", "#172238", 0.85);
  }

  // ===========================================================================
  // HERO: THE WELL-LOVED FADED-FLORAL BANTAL BUSUK (VELVETY GONGBI COTTON HALO)
  // ===========================================================================
  function drawBantalBusuk() {
    const bolsterPts = smoothClosed([
      [288, 742], [358, 704], [462, 706], [538, 720],
      [626, 694], [728, 678], [786, 704],
      [796, 756], [766, 802], [672, 820], [568, 816],
      [482, 838], [368, 846], [286, 812], [268, 778]
    ], 7);

    // Soft cool moonlight shadow beneath bolster
    glaze(bolsterPts.map(([x, y]) => [x - 8, y + 20]), "#485d7a", 95, 0.16);

    // Luminous thin translucent mineral washes for soft, faded, cherished cotton bolster
    opaque(bolsterPts, "#f5f0e5", 250);
    glaze(bolsterPts, "#f0e2d0", 78, 0.06);
    glaze([
      [285, 795], [460, 802], [655, 782], [788, 756],
      [764, 806], [670, 822], [482, 840], [362, 846], [284, 814]
    ], MOON_BLUE, 92, 0.1);
    glaze([[300, 742], [440, 712], [530, 726], [420, 766], [295, 776]], WARM_GLOW, 68, 0.12);

    // Softly pleated ruffled bolster ends (authentic Malaysian cinched cotton bolster!)
    const leftFrill = smoothClosed([[282, 746], [244, 734], [224, 766], [230, 806], [258, 818], [286, 804]], 5);
    const rightFrill = smoothClosed([[782, 704], [820, 690], [842, 720], [836, 758], [808, 786], [774, 786]], 5);
    opaque(leftFrill, "#ebe2d2", 248);
    glaze(leftFrill, ROSE_FADE, 58, 0.07);
    outline(leftFrill, "rotring", "#8c7d74", 0.65);

    opaque(rightFrill, "#ebe2d2", 248);
    glaze(rightFrill, MOON_BLUE, 64, 0.07);
    outline(rightFrill, "rotring", "#7a8594", 0.65);

    // Pleat lines fanning outward from the cinched drawstring ends + floppy faded ribbon ties!
    brush.noFill(); brush.noWash();
    brush.set("rotring", "#9a8a80", 0.55);
    for (const [fx, fy] of [[248, 748], [238, 774], [244, 798]]) brush.line(276, 776, fx, fy);
    for (const [fx, fy] of [[816, 706], [828, 734], [818, 766]]) brush.line(784, 744, fx, fy);

    brush.set("rotring", ROSE_DEEP, 0.9);
    brush.spline([[282, 744], [274, 776], [284, 806]], 0.4);
    brush.spline([[274, 776], [248, 798], [218, 830]], 0.55);
    brush.spline([[274, 776], [240, 768], [212, 786]], 0.55);
    brush.spline([[782, 704], [790, 744], [774, 786]], 0.4);
    brush.spline([[790, 744], [824, 754], [858, 776]], 0.55);
    brush.spline([[790, 744], [822, 724], [856, 726]], 0.55);

    // Faded 1990s floral cotton print sprigs lovingly worn pale on the bolster
    for (const [fx, fy] of [[365, 768], [462, 754], [552, 772], [648, 746], [724, 738], [418, 814], [612, 798]]) {
      brush.noStroke();
      brush.wash(ROSE_FADE, 140);
      for (let p = 0; p < 5; p++) {
        const a = p * 72 + fx;
        brush.circle(fx + cos(a) * 10.5, fy + sin(a) * 8.5, 5.8);
      }
      brush.wash(WARM_GLOW, 175); brush.circle(fx, fy, 4.0);
      brush.wash("#9ab39e", 125); brush.circle(fx + 14, fy + 8, 5.2); brush.circle(fx - 13, fy + 9, 4.6);
      brush.noWash();
    }

    // Gentle hugged waist creases
    brush.set("rotring", "#a3988e", 0.68);
    brush.spline([[498, 718], [526, 758], [546, 812]], 0.5);
    brush.spline([[538, 722], [556, 764], [574, 814]], 0.5);
    brush.spline([[330, 746], [358, 782], [350, 836]], 0.5);
    brush.spline([[702, 694], [690, 744], [696, 804]], 0.5);

    outline(bolsterPts, "rotring", "#948b82", 0.68);

    // SIGNATURE VELVETY GONGBI COTTON-NAP FIBRES (SOFT, FINE & LUMINOUS LIKE REF 002.JS!)
    for (let k = 0; k < 2100; k++) {
      const x = random(268, 802), y = random(674, 850);
      if (!inPoly(bolsterPts, x, y)) continue;
      const ang = (noise(x * 0.015, y * 0.015) - 0.5) * 240 + random(-28, 28);
      fibre(x, y, ang, random(5, 13), random(FIBRE_IN), random(0.32, 0.58));
    }
    edgeFibres(bolsterPts, 1.8, 5, 14, FIBRE_OUT, 50);
    edgeFibres(bolsterPts, 5.0, 12, 22, ["#fbf8f1", "#dfe7f0", "#ecd0d5"], 42);
    edgeFibres(leftFrill, 2.5, 5, 13, FIBRE_OUT, 50);
    edgeFibres(rightFrill, 2.5, 5, 13, FIBRE_OUT, 50);
  }

  function drawSeal() {
    const x = 96, y = 1044, s = 48, c = "#b23a48";
    brush.noFill(); brush.noWash(); brush.noHatch();
    brush.set("pen", c, 2.2); brush.rect(x, y, s, s);
    brush.set("pen", c, 1.6);
    brush.line(x + 11, y + 12, x + 37, y + 12);
    brush.line(x + 24, y + 12, x + 24, y + 37);
    brush.line(x + 12, y + 24, x + 36, y + 24);
    brush.line(x + 13, y + 36, x + 21, y + 28);
    brush.line(x + 35, y + 36, x + 27, y + 28);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(9611);
    noiseSeed(9611);
    background(SILK);

    drawSilkGround();
    drawMoonlitWindow();
    drawBedAndNightstand();
    drawBantalBusuk();
    drawSeal();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
