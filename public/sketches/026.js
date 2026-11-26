(function () {
  // Scene 026: Morning Perhimpunan & Jalur Gemilang (Perhimpunan Pagi & Negaraku)
  // Style: Horizontal Sandstone Narrative Frieze (inspired by BrushArena ref 024.js)

  const P = {
    wall: "#CFAA73",
    sand: "#D9B984",
    bare: "#E3C899",
    shadow: "#B58B57",
    umber: "#493129",
    red: "#C93832",
    rose: "#C87354",
    blue: "#1E4A8C",
    skyBlue: "#5D97C4",
    skyPale: "#9CC2D6",
    turquoise: "#3C8A8C",
    gold: "#E8B735",
    goldDark: "#B2864E",
    green: "#4E7858",
    white: "#F2EBD5",
    cream: "#E6DAC0",
    black: "#2E2926",
    skin1: "#C47A53",
    skin2: "#D89A6F",
    skin3: "#A8623E"
  };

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

  function form(pts, pigment, edge = P.umber, curve = 0, weight = 0.48) {
    resetBrush();
    if (pigment) {
      brush.fill(pigment, 240);
      brush.fillBleed(0.05, "in");
      brush.fillTexture(0.42, 0.22);
    }
    if (edge) brush.set("pen", edge, weight);
    else brush.noStroke();
    brush.beginShape(curve);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(CLOSE);
    resetBrush();
  }

  function flat(pts, pigment, alpha = 255) {
    resetBrush();
    brush.wash(pigment, alpha);
    brush.beginShape(0);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(CLOSE);
    resetBrush();
  }

  function slab(x, y, w, h, pigment, alpha = 255) {
    resetBrush();
    brush.wash(pigment, alpha);
    brush.rect(x, y, w, h);
    resetBrush();
  }

  function trace(pts, pigment = P.umber, weight = 0.45, curve = 0) {
    resetBrush();
    brush.set("pen", pigment, weight);
    if (curve > 0) brush.spline(pts, curve);
    else {
      for (let i = 1; i < pts.length; i++) {
        brush.line(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]);
      }
    }
    resetBrush();
  }

  function seal(x, y, r, pigment, edge = P.umber, weight = 0.38) {
    resetBrush();
    brush.wash(pigment, 250);
    if (edge) brush.set("pen", edge, weight);
    brush.circle(x, y, r, 0.04);
    resetBrush();
  }

  function drawSandstoneWall() {
    slab(-10, -10, 1220, 1220, P.wall);
    slab(82, 86, 1036, 1028, P.sand, 170);

    // Subtle weathered sandstone plaster mottling
    const cols = ["#E8CD9F", "#A67C4E", "#F0D8AC", "#BE9760"];
    for (let i = 0; i < 120; i++) {
      const x = random(-60, 1180), y = random(15, 1175);
      const l = random(24, 185), h = random(3, 22);
      flat([
        [x, y], [x + l * 0.42, y - h * 0.25], [x + l, y + h * 0.2],
        [x + l * 0.82, y + h], [x + l * 0.2, y + h * 0.82]
      ], cols[i % 4], random(14, 42));
    }

    // Fine horizontal sandstone tooth grain
    resetBrush();
    brush.set("2H", "#B8905E", 0.28);
    for (let i = 0; i < 240; i++) {
      const x = random(16, 1184), y = random(16, 1184), l = random(4, 14);
      brush.line(x, y, x + l, y + random(-1.2, 1.2));
    }
    resetBrush();
  }

  function drawFriezeFrameAndBands() {
    // Top polychrome diagonal tile frieze (echoing ref 024.js's iconic tomb register top border!)
    slab(82, 88, 1036, 15, P.red, 232);
    slab(82, 104, 1036, 9, P.white, 232);
    slab(82, 114, 1036, 36, P.goldDark, 140);
    for (let i = 0; i < 27; i++) {
      const x = 83 + i * 38.2;
      const c = [P.blue, P.white, P.red, P.turquoise][i % 4];
      flat([[x + 1, 116], [x + 28, 116], [x + 36, 148], [x + 9, 148]], c, 238);
      trace([[x + 1, 116], [x + 9, 148]], P.umber, 0.36);
      trace([[x + 28, 116], [x + 36, 148]], P.umber, 0.36);
    }

    // Upper Bunga Raya (Malaysian Hibiscus) stylized lotus band (y: 152..210)
    for (let i = 0; i < 15; i++) {
      const x = 122 + i * 68;
      const c = i % 2 === 0 ? P.red : P.gold;
      flat([
        [x - 16, 198], [x - 10, 174], [x, 182], [x + 10, 174], [x + 16, 198], [x, 206]
      ], c, 235);
      trace([[x - 16, 198], [x - 10, 174], [x, 182], [x + 10, 174], [x + 16, 198], [x, 206], [x - 16, 198]], P.umber, 0.38);
      trace([[x, 204], [x, 166]], P.umber, 0.38);
      seal(x, 164, 3.8, P.blue, null);
      if (i < 14) trace([[x + 34, 176], [x + 34, 200]], P.green, 0.65);
    }

    // Divider register bands separating the 3 narrative stories!
    // Band A (under hibiscus, y: 212..234)
    slab(82, 212, 1036, 14, P.blue, 232);
    slab(82, 226, 1036, 8, P.white, 230);

    // Band B (between Flag Sky Register and School Building Register, y: 470..496)
    slab(82, 470, 1036, 14, P.red, 232);
    slab(82, 484, 1036, 12, P.white, 230);

    // Band C (between School Building Register and Perhimpunan Students Register, y: 726..752)
    slab(82, 726, 1036, 14, P.turquoise, 232);
    slab(82, 740, 1036, 12, P.white, 230);

    // Bottom songket chevron & polychrome base register (y: 1034..1114)
    slab(82, 1034, 1036, 14, P.blue, 232);
    slab(82, 1048, 1036, 38, P.sand, 220);
    for (let i = 0; i < 12; i++) {
      const x = 128 + i * 85;
      flat([[x - 24, 1082], [x, 1054], [x + 24, 1082]], i % 2 === 0 ? P.red : P.gold, 235);
      trace([[x - 24, 1082], [x, 1054], [x + 24, 1082]], P.umber, 0.42);
      flat([[x - 11, 1082], [x, 1068], [x + 11, 1082]], P.sand, 240);
      seal(x, 1050, 3.2, P.blue, null);
    }
    slab(82, 1086, 1036, 11, P.white, 232);
    slab(82, 1097, 1036, 17, P.red, 232);

    // Master ruled dark-umber register dividers & vertical frame lines
    const ruleYs = [88, 104, 114, 150, 212, 226, 234, 470, 484, 496, 726, 740, 752, 1034, 1048, 1086, 1097, 1114];
    for (const y of ruleYs) trace([[82, y], [1118, y]], P.umber, 0.58);
    trace([[82, 88], [82, 1114]], P.umber, 0.72);
    trace([[1118, 88], [1118, 1114]], P.umber, 0.72);
  }

  function drawStar14(cx, cy, rOut, rIn, col) {
    const pts = [];
    for (let i = 0; i < 28; i++) {
      const a = i * (360 / 28) - 90;
      const r = i % 2 === 0 ? rOut : rIn;
      pts.push([cx + cos(a) * r, cy + sin(a) * r]);
    }
    flat(pts, col, 255);
  }

  function drawUpperFlagRegister() {
    // UPPER REGISTER (y: 235..469): Radiant Jalur Gemilang unfurling over cerulean zigzag breeze ribbons!
    slab(84, 235, 1032, 234, "#D4C29B", 130);

    // Iconic cerulean zigzag morning-breeze ribbons (direct homage to ref 024.js's zigzag water motif!)
    for (let j = 0; j < 5; j++) {
      const baseY = 264 + j * 44;
      const crest = [];
      for (let i = 0; i <= 44; i++) {
        crest.push([86 + (1028 * i) / 44, baseY + (i % 2 ? -6.5 : 5.5)]);
      }
      flat(crest.concat(crest.slice().reverse().map(([x, yp]) => [x, yp + 9])), P.skyBlue, 185);
      trace(crest, "#36689E", 0.36);
      trace(crest.map(([x, yp]) => [x, yp + 12]), P.white, 0.38);
    }

    // Rising 7:30 AM Golden Morning Sun Emblem on left (cx: 245, cy: 350)
    const sx = 238, sy = 352;
    for (let a = 0; a < 360; a += 22.5) {
      trace([[sx + cos(a) * 56, sy + sin(a) * 56], [sx + cos(a) * 86, sy + sin(a) * 86]], P.gold, 0.85);
    }
    form(Array.from({ length: 24 }, (_, i) => [sx + cos(i * 15) * 48, sy + sin(i * 15) * 48]), P.gold, P.umber, 0.2, 0.6);
    seal(sx, sy, 32, "#F7D96A", P.umber, 0.35);

    // Two symbolic Malaysian heritage emblem columns flanking sun & pole (like ref 024.js script columns!)
    const drawEmblemCol = (cx) => {
      trace([[cx - 26, 254], [cx - 26, 452]], P.goldDark, 0.45);
      trace([[cx + 26, 254], [cx + 26, 452]], P.goldDark, 0.45);
      // 1. Open school book glyph
      flat([[cx - 16, 280], [cx, 286], [cx + 16, 280], [cx + 16, 300], [cx, 306], [cx - 16, 300]], P.white, 240);
      trace([[cx - 16, 280], [cx, 286], [cx + 16, 280], [cx + 16, 300], [cx, 306], [cx - 16, 300], [cx - 16, 280]], P.umber, 0.42);
      trace([[cx, 286], [cx, 306]], P.umber, 0.4);
      // 2. Hibiscus / 5-petal star emblem
      seal(cx, 344, 14, P.red, P.umber, 0.42);
      seal(cx, 344, 5, P.gold, null);
      // 3. Bell / Negaraku musical chime glyph
      flat([[cx - 14, 412], [cx - 9, 386], [cx + 9, 386], [cx + 14, 412]], P.gold, 240);
      trace([[cx - 14, 412], [cx - 9, 386], [cx + 9, 386], [cx + 14, 412], [cx - 14, 412]], P.umber, 0.44);
      seal(cx, 418, 4, P.umber, null);
    };
    drawEmblemCol(385);
    drawEmblemCol(462);

    // Tall Gleaming White Flagpole & Heroic Unfurled Jalur Gemilang!
    const poleX = 542;
    slab(poleX - 6, 246, 12, 224, P.white, 250);
    trace([[poleX - 6, 246], [poleX - 6, 470]], P.umber, 0.65);
    trace([[poleX + 6, 246], [poleX + 6, 470]], P.umber, 0.65);
    // Golden flagpole finial orb
    seal(poleX, 246, 10, P.gold, P.umber, 0.55);

    // Waving Jalur Gemilang (x: 548..1045, y: 264..446) — 14 bold crimson & cream stripes!
    const fx0 = 548, fw = 492, fy0 = 266, fh = 178;
    const waveY = (u) => sin(u * 290) * 11;
    const stripeH = fh / 14;

    for (let s = 0; s < 14; s++) {
      const col = s % 2 === 0 ? P.red : P.white;
      const pts = [];
      for (let i = 0; i <= 14; i++) {
        const u = i / 14;
        pts.push([fx0 + u * fw, fy0 + s * stripeH + waveY(u)]);
      }
      for (let i = 14; i >= 0; i--) {
        const u = i / 14;
        pts.push([fx0 + u * fw, fy0 + (s + 1) * stripeH + waveY(u)]);
      }
      flat(pts, col, 246);
    }

    // Royal-blue canton (upper-left, 8 stripes high, 46% width)
    const cw = fw * 0.46, ch = stripeH * 8;
    const cantonPts = [];
    for (let i = 0; i <= 8; i++) {
      const u = (i / 8) * 0.46;
      cantonPts.push([fx0 + u * fw, fy0 + waveY(u)]);
    }
    for (let i = 8; i >= 0; i--) {
      const u = (i / 8) * 0.46;
      cantonPts.push([fx0 + u * fw, fy0 + ch + waveY(u)]);
    }
    flat(cantonPts, P.blue, 250);

    // Golden Crescent Moon & 14-point Federal Star!
    const moonX = fx0 + cw * 0.36, moonY = fy0 + ch * 0.5 + waveY(0.18);
    seal(moonX, moonY, 31, P.gold, null);
    seal(moonX + 10, moonY, 25, P.blue, null);
    drawStar14(fx0 + cw * 0.68, fy0 + ch * 0.5 + waveY(0.32), 23, 10, P.gold);

    // Crisp dark-umber frieze outline around whole waving flag
    const flagTop = [], flagBot = [];
    for (let i = 0; i <= 14; i++) {
      const u = i / 14;
      flagTop.push([fx0 + u * fw, fy0 + waveY(u)]);
      flagBot.push([fx0 + u * fw, fy0 + fh + waveY(u)]);
    }
    trace(flagTop, P.umber, 0.72);
    trace(flagBot, P.umber, 0.72);
    trace([[fx0, fy0], [fx0, fy0 + fh]], P.umber, 0.72);
    trace([[fx0 + fw, fy0 + waveY(1)], [fx0 + fw, fy0 + fh + waveY(1)]], P.umber, 0.72);
  }

  function crispForm(pts, pigment, edge = P.umber, weight = 0.52) {
    flat(pts, pigment, 248);
    if (edge) trace([...pts, pts[0]], edge, weight);
  }

  function drawMiddleSchoolRegister() {
    // MIDDLE REGISTER (y: 497..725): Symmetrical Malaysian Sekolah Kebangsaan corridor arches & wooden podium!
    slab(84, 497, 1032, 228, "#DFC495", 145);

    // Classic pitched terracotta school roof spanning left and right wings
    crispForm([[104, 558], [134, 514], [1066, 514], [1096, 558]], P.red, P.umber, 0.62);
    for (let rx = 148; rx <= 1052; rx += 32) {
      trace([[rx, 516], [rx - 8, 556]], "#8A2B26", 0.34);
    }

    // Cream sandstone school facade & repeating symmetrical corridor arches
    crispForm([[112, 558], [1088, 558], [1088, 722], [112, 722]], P.cream, P.umber, 0.6);

    // 6 symmetrical open school corridor bays framing the central podium
    const archCenters = [172, 294, 416, 784, 906, 1028];
    for (const ax of archCenters) {
      const arch = [[ax - 44, 720], [ax - 44, 608]];
      for (let a = 180; a >= 0; a -= 20) arch.push([ax + cos(a) * 44, 608 - sin(a) * 32]);
      arch.push([ax + 44, 720]);
      flat(arch, "#5F4C3C", 232);
      slab(ax - 28, 606, 56, 54, P.skyPale, 185);
      for (let ly = 614; ly <= 654; ly += 10) trace([[ax - 26, ly], [ax + 26, ly]], P.umber, 0.32);
      slab(ax - 44, 678, 88, 42, P.white, 245);
      trace([[ax - 44, 678], [ax + 44, 678]], P.umber, 0.5);
      trace(arch, P.umber, 0.58);
    }

    // Hibiscus hedge shrubs flanking central assembly steps
    for (const hx of [482, 718]) {
      crispForm([[hx - 34, 722], [hx - 28, 682], [hx, 670], [hx + 28, 682], [hx + 34, 722]], P.green, P.umber, 0.5);
      seal(hx - 13, 692, 6, P.red, P.umber, 0.32);
      seal(hx + 11, 686, 6, P.red, P.umber, 0.32);
      seal(hx, 704, 5.5, P.gold, P.umber, 0.32);
    }

    // Center Flagpole Base Continuation & Wooden Perhimpunan Podium
    slab(536, 497, 12, 226, P.white, 255);
    trace([[536, 497], [536, 723]], P.umber, 0.58);
    trace([[548, 497], [548, 723]], P.umber, 0.58);
    // Halyard rope held by young Prefect raising the Jalur Gemilang!
    trace([[552, 498], [558, 650], [568, 668]], P.umber, 0.38);
    crispForm([[512, 704], [572, 704], [578, 723], [506, 723]], P.white, P.umber, 0.55);

    // Prefect silhouette beside flagpole pulling halyard rope
    crispForm([[558, 674], [578, 674], [580, 722], [556, 722]], P.blue, P.umber, 0.42);
    crispForm([[558, 646], [578, 646], [579, 676], [557, 676]], "#96C4DF", P.umber, 0.42);
    seal(568, 634, 11, P.skin1, P.umber, 0.42);
    flat([[558, 628], [568, 620], [578, 628], [578, 633], [558, 633]], P.black, 250);

    // Wooden school assembly rostrum / podium with crimson velvet cloth & golden school crest
    crispForm([[598, 620], [674, 620], [668, 722], [604, 722]], "#8F5A32", P.umber, 0.62);
    crispForm([[610, 628], [662, 628], [658, 692], [614, 692]], P.red, P.umber, 0.46);
    seal(636, 660, 14, P.gold, P.umber, 0.44);
    trace([[616, 620], [620, 594], [630, 590]], P.black, 0.68);
    seal(632, 590, 3.8, P.black, null);

    // Dignified Guru Besar standing behind podium
    crispForm([[614, 620], [616, 588], [656, 588], [658, 620]], P.blue, P.umber, 0.5);
    crispForm([[632, 588], [640, 588], [638, 616], [634, 616]], P.red, null, 0);
    seal(636, 572, 15, P.skin2, P.umber, 0.46);
    flat([[622, 564], [636, 552], [652, 564], [650, 570], [622, 570]], P.black, 250);
  }

  function drawFriezeSchoolchild(cx, baseY, variant, facingRight) {
    // Crisp sandstone-fresco profile Malaysian primary schoolchild standing proudly for Negaraku!
    push();
    translate(cx, baseY);
    const dir = facingRight ? 1 : -1;
    scale(dir, 1);

    const skin = [P.skin1, P.skin2, P.skin3][variant % 3];
    const isTudung = (variant % 3 === 0);
    const isPinafore = (variant % 3 === 1);

    // Crisp white Bata canvas shoes & folded white socks on assembly baseline
    crispForm([[-18, -16], [10, -16], [22, -4], [22, 0], [-20, 0]], P.white, P.umber, 0.52);
    crispForm([[-16, -42], [-2, -42], [-2, -16], [-16, -16]], P.white, P.umber, 0.44);
    crispForm([[2, -42], [14, -42], [14, -16], [2, -16]], P.white, P.umber, 0.44);

    if (!isTudung) {
      crispForm([[-15, -92], [-2, -92], [-2, -42], [-15, -42]], skin, P.umber, 0.46);
      crispForm([[1, -92], [14, -92], [14, -42], [1, -42]], skin, P.umber, 0.46);
    }

    if (isTudung) {
      // Malaysian Baju Kurung: rich turquoise kain + crisp white kurung + white school tudung!
      crispForm([[-24, -104], [24, -104], [28, -14], [-28, -14]], P.turquoise, P.umber, 0.56);
      trace([[-8, -102], [-10, -16]], "#205456", 0.38);
      trace([[8, -102], [10, -16]], "#205456", 0.38);
      crispForm([[-23, -182], [22, -182], [28, -82], [-27, -82]], P.white, P.umber, 0.56);
      crispForm([[-26, -220], [-6, -242], [18, -236], [25, -214], [28, -164], [0, -152], [-28, -164]], P.white, P.umber, 0.56);
      crispForm([[2, -226], [20, -222], [24, -206], [19, -192], [2, -194]], skin, P.umber, 0.48);
    } else if (isPinafore) {
      // Crisp white collared blouse + rich royal-navy pinafore dress!
      crispForm([[-22, -184], [22, -184], [26, -132], [-24, -132]], P.white, P.umber, 0.54);
      crispForm([[-22, -144], [22, -144], [30, -68], [-30, -68]], P.blue, P.umber, 0.58);
      crispForm([[-14, -184], [-4, -184], [-6, -144], [-16, -144]], P.blue, P.umber, 0.46);
      crispForm([[6, -184], [15, -184], [15, -144], [6, -144]], P.blue, P.umber, 0.46);
      trace([[-10, -140], [-14, -70]], "#10284F", 0.36);
      trace([[10, -140], [14, -70]], "#10284F", 0.36);
      crispForm([[-18, -228], [16, -228], [24, -208], [18, -190], [-12, -190]], skin, P.umber, 0.5);
      crispForm([[-22, -226], [-8, -242], [16, -238], [20, -224], [-4, -220], [-12, -196], [-24, -202]], P.black, P.umber, 0.52);
      crispForm([[-24, -214], [-34, -196], [-26, -172], [-18, -196]], P.black, P.umber, 0.46);
      seal(-23, -214, 4.4, P.red, P.umber, 0.32);
    } else {
      // Primary schoolboy in crisp white collared shirt, royal-navy shorts, red tie & velvet songkok!
      crispForm([[-22, -118], [22, -118], [24, -68], [-24, -68]], P.blue, P.umber, 0.56);
      crispForm([[-22, -184], [22, -184], [23, -116], [-23, -116]], P.white, P.umber, 0.56);
      crispForm([[12, -176], [19, -176], [20, -138], [15, -130], [11, -138]], P.red, P.umber, 0.4);
      crispForm([[-18, -226], [16, -226], [24, -206], [18, -190], [-12, -190]], skin, P.umber, 0.5);
      if (variant % 6 === 2) {
        crispForm([[-20, -224], [-18, -248], [18, -248], [20, -224]], P.black, P.umber, 0.56);
      } else {
        crispForm([[-22, -222], [-14, -242], [14, -242], [21, -224], [6, -222], [-12, -212]], P.black, P.umber, 0.52);
      }
    }

    // Arm standing neatly straight at attention (with hand resting gently over heart!)
    crispForm([[-8, -174], [6, -174], [10, -142], [20, -156], [24, -148], [8, -130], [-6, -134]], isTudung ? P.white : skin, P.umber, 0.46);
    if (!isTudung) {
      crispForm([[-10, -176], [8, -176], [8, -150], [-10, -150]], P.white, P.umber, 0.44);
    }

    // Iconic tomb-frieze frontal eye drawn cleanly on side-profile face
    flat([[8, -213], [14, -216], [20, -213], [14, -210]], P.white, 255);
    trace([[8, -213], [14, -216], [20, -213], [14, -210], [8, -213]], P.umber, 0.36);
    seal(15, -213, 2.3, P.black, null);
    trace([[9, -220], [15, -221], [20, -219]], P.umber, 0.38);

    pop();
  }

  function drawLowerStudentsRegister() {
    // LOWER BROAD REGISTER (y: 753..1033): Orderly assembly rows standing tall singing Negaraku!
    slab(84, 753, 1032, 280, "#DFC597", 150);

    // Subtle painted assembly-square spacing lines on the ground
    slab(84, 1004, 1032, 29, "#BFA072", 215);
    trace([[84, 1004], [1116, 1004]], P.umber, 0.45);

    // 9 dignified Malaysian schoolchildren facing inward toward the center flagpole line!
    const leftXs = [152, 260, 368, 476];
    for (let i = 0; i < leftXs.length; i++) {
      drawFriezeSchoolchild(leftXs[i], 1016, i, true);
    }
    // Center flag-guard / head prefect holding ceremonial school banner pole
    drawFriezeSchoolchild(596, 1016, 2, true);
    // Right row facing left toward the flag
    const rightXs = [722, 830, 938, 1046];
    for (let i = 0; i < rightXs.length; i++) {
      drawFriezeSchoolchild(rightXs[i], 1016, i + 4, false);
    }
  }

  function drawWeatheredLosses() {
    // Small organic weathered patches of bare pale sandstone showing through (signature ref 024.js detail!)
    const patches = [
      [112, 134, 24, 12], [1072, 142, 26, 9], [685, 224, 20, 10],
      [182, 476, 22, 11], [1018, 482, 34, 12], [92, 622, 14, 38],
      [1086, 635, 24, 14], [320, 734, 20, 10], [892, 742, 22, 11],
      [148, 976, 26, 14], [764, 1042, 22, 10], [992, 1096, 30, 12]
    ];
    for (const [x, y, w, h] of patches) {
      const outline = [];
      for (let i = 0; i < 10; i++) {
        const a = 36 * i, r = random(0.58, 1.16);
        outline.push([x + cos(a) * w * r * 0.56, y + sin(a) * h * r * 0.62]);
      }
      flat(outline, P.sand, 250);
      trace([outline[4], outline[5], outline[6]], P.bare, 0.34);
    }
    // Fine plaster cracks in corners
    trace([[1108, 380], [1096, 396], [1099, 415], [1086, 428]], "#A58055", 0.28);
    trace([[94, 962], [106, 970], [112, 984], [126, 992]], "#A58055", 0.28);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(2608);
    noiseSeed(2608);
    background(P.wall);

    drawSandstoneWall();
    drawFriezeFrameAndBands();
    drawUpperFlagRegister();
    drawMiddleSchoolRegister();
    drawLowerStudentsRegister();
    drawWeatheredLosses();

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
