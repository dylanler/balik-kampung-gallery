(function () {
  // Scene 028: Squeezing Into the Orange Bas Sekolah (Naik Bas Sekolah Oren)
  // Style: Retro Studio Cel-Animation Frame (inspired by BrushArena ref 056.js)

  const C = {
    ground: "#E8DDC8",
    sky: "#73B6DE",
    skyPale: "#C2E3F4",
    cloud: "#FAF4E6",
    treeMid: "#498445",
    treeDark: "#2A592F",
    treeLight: "#82B65F",
    trunk: "#614A3A",
    road: "#6C707A",
    busOrange: "#EC8C24",
    busLight: "#F9B14C",
    busShade: "#BE6312",
    busCream: "#F7EFE0",
    celInk: "#1F252E",
    glass: "#9DD3E8",
    chrome: "#E1E7EE",
    tire: "#1E232B",
    skin1: "#D69A6E",
    skin2: "#B97D52",
    skin3: "#E5B48F"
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

  function celPoly(pts, fillCol, outlineW = 1.4, outlineCol = C.celInk) {
    resetBrush();
    if (fillCol) brush.wash(fillCol, 255);
    brush.beginShape(0);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(CLOSE);
    resetBrush();

    if (outlineW > 0) {
      brush.set("rotring", outlineCol, outlineW);
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length];
        const mx = (a[0] + b[0]) * 0.5 + random(-1.2, 1.2);
        const my = (a[1] + b[1]) * 0.5 + random(-1.2, 1.2);
        brush.spline([a, [mx, my], b], 0.12);
      }
      resetBrush();
    }
  }

  function drawWatercolorBackground() {
    // === LUSH STUDIO GHIBLI PAINTERLY WATERCOLOUR TAMAN BACKDROP ===
    resetBrush();
    brush.fill(C.sky, 165);
    brush.fillBleed(0.35, "out");
    brush.fillTexture(0.45, 0.25);
    brush.rect(-40, -40, 1280, 560);
    brush.fill(C.skyPale, 138);
    brush.rect(-40, 260, 1280, 320);

    // Towering warm sunlit cumulus clouds
    brush.fill(C.cloud, 190);
    brush.fillBleed(0.3, "out");
    for (const [cx, cy, r] of [
      [260, 215, 118], [365, 232, 92], [175, 245, 86],
      [760, 165, 132], [880, 190, 98], [665, 198, 90], [1020, 225, 86]
    ]) brush.circle(cx, cy, r);
    resetBrush();

    // Distant hazy blue-green hill ridge
    brush.field("waves");
    brush.fill("#6D9B8E", 132);
    brush.fillBleed(0.28, "out");
    brush.fillTexture(0.5, 0.2);
    brush.beginShape(0.6);
    brush.vertex(-30, 560);
    for (let x = 0; x <= 1240; x += 120) brush.vertex(x, 468 - noise(x * 0.004, 1.2) * 140);
    brush.vertex(1240, 620);
    brush.vertex(-30, 620);
    brush.endShape(CLOSE);
    resetBrush();

    // Sunlit pastel Malaysian Taman terrace houses softly washed along roadside!
    const houses = [
      { x: 18, y: 492, w: 235, h: 178, wall: "#F4E2C6", roof: "#C76042" },
      { x: 254, y: 504, w: 215, h: 166, wall: "#D1E4CE", roof: "#B8553F" },
      { x: 848, y: 496, w: 220, h: 174, wall: "#F5E6D0", roof: "#C76042" },
      { x: 1068, y: 505, w: 175, h: 165, wall: "#DCE6EE", roof: "#B55A44" }
    ];
    for (const hs of houses) {
      resetBrush();
      brush.fill(hs.wall, 195);
      brush.fillBleed(0.16, "out");
      brush.fillTexture(0.38, 0.2);
      brush.rect(hs.x, hs.y + 42, hs.w, hs.h - 42);
      brush.fill(hs.roof, 205);
      brush.polygon([
        [hs.x - 10, hs.y + 44], [hs.x + 18, hs.y], [hs.x + hs.w - 18, hs.y], [hs.x + hs.w + 10, hs.y + 44]
      ]);
      brush.fill("#566A78", 135);
      brush.rect(hs.x + 28, hs.y + 66, 56, 44);
      brush.rect(hs.x + 114, hs.y + 66, 56, 44);
      resetBrush();
    }

    // Organic curved painterly watercolor Rain-Tree trunks & overarching branches (NO boxy edge bars!)
    resetBrush();
    brush.fill(C.trunk, 175);
    brush.fillBleed(0.18, "out");
    // Left arching rain-tree trunk & boughs
    brush.polygon([[-25, 685], [22, 685], [14, 380], [82, 240], [52, 224], [-18, 355]]);
    brush.polygon([[10, 365], [145, 225], [126, 206], [-4, 330]]);
    // Right arching rain-tree trunk & boughs
    brush.polygon([[1176, 680], [1228, 680], [1218, 360], [1124, 215], [1152, 202], [1192, 340]]);
    brush.polygon([[1184, 345], [1052, 212], [1072, 196], [1196, 316]]);
    resetBrush();

    // Lush overarching emerald Angsana foliage canopy with warm golden rim dapples!
    brush.field("waves");
    const drawCanopy = (blobs, col, alpha) => {
      resetBrush();
      brush.fill(col, alpha);
      brush.fillBleed(0.34, "out");
      brush.fillTexture(0.55, 0.35);
      for (const [bx, by, br] of blobs) brush.circle(bx, by, br);
      resetBrush();
    };
    drawCanopy([
      [68, 95, 175], [250, 72, 152], [412, 118, 122], [135, 240, 128],
      [1130, 105, 180], [945, 82, 150], [790, 125, 118], [1078, 248, 134]
    ], C.treeDark, 155);
    drawCanopy([
      [42, 68, 140], [220, 56, 126], [375, 102, 98], [970, 68, 128], [1145, 86, 145], [825, 108, 96]
    ], C.treeMid, 170);
    drawCanopy([
      [165, 148, 76], [330, 150, 68], [890, 148, 74], [1035, 162, 80]
    ], C.treeLight, 155);

    // Grassy verge & sunlit Malaysian asphalt taman road
    resetBrush();
    brush.fill("#568B49", 185);
    brush.fillBleed(0.24, "out");
    brush.rect(-30, 646, 1260, 72);
    brush.fill(C.road, 218);
    brush.fillBleed(0.18, "in");
    brush.fillTexture(0.45, 0.25);
    brush.polygon([[-30, 700], [1230, 686], [1230, 1230], [-30, 1230]]);

    // Warm golden afternoon sunlight dapples falling through canopy onto tarmac
    brush.fill("#EDD192", 105);
    brush.fillBleed(0.32, "out");
    for (const [dx, dy, dr] of [[155, 1052, 98], [450, 1124, 118], [875, 1088, 112], [1095, 995, 92]]) {
      brush.circle(dx, dy, dr);
    }
    resetBrush();

    // Dashed white Malaysian road markings
    brush.wash("#F5F0E4", 190);
    brush.polygon([[12, 1052], [212, 1022], [220, 1046], [16, 1078]]);
    brush.polygon([[348, 998], [568, 966], [575, 988], [355, 1020]]);
    brush.polygon([[942, 914], [1156, 884], [1162, 904], [948, 934]]);
    resetBrush();
  }

  function drawCrispFlankLetters(word, x0, y0, cw, ch, gap, skewY, col) {
    // Crisp solid cel-painted vector letters for "BAS SEKOLAH" (never p5 text(), never blurry!)
    const sw = cw * 0.26;
    const drawSeg = (x, y, px1, py1, px2, py2, w) => {
      const dx = px2 - px1, dy = py2 - py1;
      const len = Math.hypot(dx, dy) || 1;
      const nx = (-dy / len) * (w / 2), ny = (dx / len) * (w / 2);
      celPoly([
        [x + px1 + nx, y + py1 + ny], [x + px2 + nx, y + py2 + ny],
        [x + px2 - nx, y + py2 - ny], [x + px1 - nx, y + py1 - ny]
      ], col, 0);
    };
    const G = {
      B: [[0, 0, 0, 1], [0, 0, 0.72, 0], [0.72, 0, 0.88, 0.22], [0.88, 0.22, 0.72, 0.48], [0, 0.48, 0.78, 0.48], [0.78, 0.48, 0.94, 0.74], [0.94, 0.74, 0.76, 1], [0, 1, 0.76, 1]],
      A: [[0.06, 1, 0.5, 0], [0.5, 0, 0.94, 1], [0.22, 0.66, 0.78, 0.66]],
      S: [[0.9, 0.14, 0.66, 0], [0.66, 0, 0.24, 0], [0.24, 0, 0.08, 0.22], [0.08, 0.22, 0.24, 0.46], [0.24, 0.46, 0.76, 0.54], [0.76, 0.54, 0.92, 0.78], [0.92, 0.78, 0.72, 1], [0.72, 1, 0.24, 1], [0.24, 1, 0.08, 0.84]],
      E: [[0.1, 0, 0.1, 1], [0.1, 0, 0.9, 0], [0.1, 0.48, 0.76, 0.48], [0.1, 1, 0.92, 1]],
      K: [[0.1, 0, 0.1, 1], [0.9, 0, 0.14, 0.52], [0.26, 0.44, 0.92, 1]],
      O: [[0.2, 0, 0.8, 0], [0.8, 0, 0.94, 0.25], [0.94, 0.25, 0.94, 0.75], [0.94, 0.75, 0.8, 1], [0.8, 1, 0.2, 1], [0.2, 1, 0.06, 0.75], [0.06, 0.75, 0.06, 0.25], [0.06, 0.25, 0.2, 0]],
      L: [[0.12, 0, 0.12, 1], [0.12, 1, 0.92, 1]],
      H: [[0.1, 0, 0.1, 1], [0.9, 0, 0.9, 1], [0.1, 0.5, 0.9, 0.5]],
      " ": []
    };
    for (let i = 0; i < word.length; i++) {
      const segs = G[word[i]] || [];
      const gx = x0 + i * (cw + gap);
      const gy = y0 + i * skewY;
      for (const [x1, y1, x2, y2] of segs) {
        drawSeg(gx, gy, x1 * cw, y1 * ch, x2 * cw, y2 * ch, sw);
      }
    }
  }

  function drawWindowKid(cx, cy, s, skin, style, waving) {
    // Expressive cel-animated primary schoolkids leaning joyfully out of the open louvered windows!
    celPoly([
      [cx - 26 * s, cy + 40 * s], [cx - 20 * s, cy + 8 * s],
      [cx + 20 * s, cy + 8 * s], [cx + 26 * s, cy + 40 * s]
    ], "#FAF8F2", 1.1);
    if (style === "pinafore") {
      celPoly([[cx - 14 * s, cy + 10 * s], [cx - 6 * s, cy + 10 * s], [cx - 7 * s, cy + 40 * s], [cx - 16 * s, cy + 40 * s]], "#1E4A8C", 0.8);
      celPoly([[cx + 6 * s, cy + 10 * s], [cx + 14 * s, cy + 10 * s], [cx + 16 * s, cy + 40 * s], [cx + 7 * s, cy + 40 * s]], "#1E4A8C", 0.8);
    }
    resetBrush();
    brush.wash(skin, 255); brush.circle(cx, cy - 10 * s, 20 * s);
    brush.set("rotring", C.celInk, 1.15); brush.circle(cx, cy - 10 * s, 20 * s);
    resetBrush();

    if (style === "tudung") {
      celPoly([
        [cx - 22 * s, cy - 8 * s], [cx - 14 * s, cy - 34 * s], [cx + 14 * s, cy - 34 * s],
        [cx + 22 * s, cy - 8 * s], [cx + 26 * s, cy + 26 * s], [cx, cy + 34 * s], [cx - 26 * s, cy + 26 * s]
      ], "#FAF8F2", 1.1);
      resetBrush();
      brush.wash(skin, 255); brush.circle(cx, cy - 10 * s, 14 * s);
      resetBrush();
    } else {
      celPoly([
        [cx - 21 * s, cy - 12 * s], [cx - 16 * s, cy - 33 * s], [cx + 16 * s, cy - 33 * s],
        [cx + 21 * s, cy - 12 * s], [cx + 6 * s, cy - 22 * s], [cx - 8 * s, cy - 18 * s]
      ], "#1E1C22", 1.0);
    }
    // Rosy cheeks, cheerful eyes & big grin!
    resetBrush();
    brush.wash("#E8867A", 125);
    brush.circle(cx - 10 * s, cy - 4 * s, 4 * s);
    brush.circle(cx + 10 * s, cy - 4 * s, 4 * s);
    brush.set("rotring", C.celInk, 1.1);
    brush.circle(cx - 6 * s, cy - 12 * s, 2.2 * s);
    brush.circle(cx + 6 * s, cy - 12 * s, 2.2 * s);
    brush.spline([[cx - 7 * s, cy - 2 * s], [cx, cy + 4 * s], [cx + 7 * s, cy - 2 * s]], 0.5);
    resetBrush();

    if (waving) {
      celPoly([
        [cx + 18 * s, cy + 20 * s], [cx + 42 * s, cy - 16 * s],
        [cx + 50 * s, cy - 8 * s], [cx + 26 * s, cy + 28 * s]
      ], skin, 1.0);
      resetBrush();
      brush.wash(skin, 255); brush.circle(cx + 47 * s, cy - 18 * s, 8 * s);
      brush.set("rotring", C.celInk, 1.0); brush.circle(cx + 47 * s, cy - 18 * s, 8 * s);
      resetBrush();
    }
  }

  function drawCrispTire(cx, cy, rx, ry) {
    // Solid recessed wheel-well shadow + crisp oval rubber tire + gleaming hubcap (perfectly aligned!)
    const makeOval = (ox, oy, a, b, step = 18) => {
      const pts = [];
      for (let ang = 0; ang < 360; ang += step) pts.push([ox + cos(ang) * a, oy + sin(ang) * b]);
      return pts;
    };
    // Tire sidewall depth (left thickness)
    celPoly(makeOval(cx - rx * 0.24, cy, rx, ry), "#14181F", 1.3);
    // Main front tire face
    celPoly(makeOval(cx, cy, rx, ry), C.tire, 1.5);
    // Silver wheel rim
    celPoly(makeOval(cx, cy, rx * 0.54, ry * 0.54), C.chrome, 1.15);
    // Hubcap shadow & center lug
    celPoly(makeOval(cx + 2, cy, rx * 0.26, ry * 0.26), "#6E7785", 0.9);
  }

  function drawHeroBasSekolahCel() {
    // 1. Hard-edged dark indigo cel cast shadow on sunlit asphalt road
    celPoly([
      [148, 868], [468, 982], [1048, 858], [964, 804], [240, 816]
    ], "#2D3442", 0);

    // 2. Far front-left tire tucked properly underneath front bumper!
    drawCrispTire(236, 872, 36, 56);

    // 3. Main Bus Roof Cap (bright sunlit cel highlight)
    celPoly([[235, 362], [538, 304], [992, 404], [964, 434], [520, 352], [198, 405]], C.busLight, 1.5);
    celPoly([[470, 342], [568, 326], [620, 344], [522, 362]], C.busCream, 1.1);
    celPoly([[698, 372], [788, 360], [835, 376], [744, 390]], C.busCream, 1.1);

    // 4. Right Side Flank Panel (x: 516..1014)
    celPoly([[520, 352], [992, 404], [1014, 795], [516, 916]], C.busOrange, 1.6);
    // Hard-edged single cel shadow tone on lower flank skirt
    celPoly([[518, 742], [1011, 666], [1014, 795], [516, 916]], C.busShade, 0);
    // Bold regulatory cream & black stripes
    celPoly([[518, 692], [1009, 632], [1010, 654], [518, 718]], C.busCream, 1.0);
    celPoly([[518, 718], [1010, 654], [1011, 668], [518, 734]], C.celInk, 0.8);

    // Dark recessed wheel-arch cutouts + crisp aligned right-side wheels drawn ON TOP of flank!
    const drawWheelArch = (wx, wy, rx, ry) => {
      const arch = [[wx - rx - 10, wy + 24]];
      for (let a = 180; a <= 360; a += 18) arch.push([wx + cos(a) * (rx + 10), wy + sin(a) * (ry + 12)]);
      arch.push([wx + rx + 10, wy + 24]);
      celPoly(arch, "#14181F", 1.3);
      drawCrispTire(wx, wy + 18, rx, ry);
    };
    drawWheelArch(636, 868, 52, 72);
    drawWheelArch(918, 804, 44, 62);

    // 5. Front Face of Boxy Amber-Orange Bas Sekolah (x: 156..520)
    celPoly([[198, 405], [520, 352], [516, 916], [156, 845], [166, 608]], C.busOrange, 1.65);
    celPoly([[198, 405], [520, 352], [520, 412], [192, 456]], C.busLight, 0);
    celPoly([[158, 766], [516, 822], [516, 916], [156, 845]], C.busShade, 0);

    // Front black destination sign ("BAS") with crisp yellow block letters
    celPoly([[246, 408], [462, 376], [460, 416], [244, 444]], C.celInk, 1.2);
    drawCrispFlankLetters("BAS", 308, 398, 26, 22, 12, -3.5, "#F9DC5C");

    // Split Panoramic Windshield + Smiling Pakcik Driver at steering wheel!
    celPoly([[188, 466], [336, 448], [332, 622], [176, 616]], C.glass, 1.45);
    celPoly([[352, 446], [504, 428], [502, 628], [348, 624]], C.glass, 1.45);
    // Crisp cel windshield diagonal reflections
    celPoly([[206, 466], [250, 460], [216, 614], [186, 612]], "#ECF9FC", 0);
    celPoly([[376, 444], [418, 439], [386, 622], [356, 620]], "#ECF9FC", 0);
    // Pakcik Driver inside right-hand-drive cabin (warm smiling tan face, neat hair & retro shades!)
    celPoly([[392, 624], [404, 586], [456, 586], [468, 624]], "#3A6482", 1.1);
    resetBrush();
    brush.wash(C.skin2, 255); brush.circle(428, 562, 23);
    brush.set("rotring", C.celInk, 1.15); brush.circle(428, 562, 23);
    resetBrush();
    // Neat hair cap polygon (never full circle wash!)
    celPoly([[405, 558], [412, 538], [444, 538], [451, 558], [440, 548], [416, 548]], "#1F1D22", 0.9);
    // Retro driver sunglasses, mustache & friendly grin
    resetBrush();
    brush.wash("#1F252E", 255);
    brush.rect(412, 556, 13, 7); brush.rect(431, 556, 13, 7);
    resetBrush();
    brush.set("rotring", C.celInk, 1.1);
    brush.line(425, 559, 431, 559);
    brush.spline([[419, 571], [428, 576], [437, 571]], 0.5);
    // Big bus steering wheel + wipers
    brush.set("rotring", C.celInk, 2.2);
    brush.arc(428, 620, 36, 195, 345);
    brush.set("rotring", C.celInk, 1.7);
    brush.line(238, 616, 298, 558);
    brush.line(412, 622, 474, 562);
    resetBrush();

    // Front radiator grille, classic round chrome headlights, amber turn indicators & bumper
    celPoly([[218, 694], [442, 720], [440, 804], [214, 774]], C.celInk, 1.3);
    for (let i = 1; i <= 4; i++) {
      const t = i / 5;
      resetBrush();
      brush.set("pen", C.chrome, 1.35);
      brush.line(lerp(218, 214, t) + 10, lerp(694, 774, t), lerp(442, 440, t) - 10, lerp(720, 804, t));
      resetBrush();
    }
    for (const [hx, hy, hr] of [[186, 726, 22], [476, 766, 26]]) {
      resetBrush();
      brush.wash(C.chrome, 255); brush.circle(hx, hy, hr + 5);
      brush.wash("#FFF8D6", 255); brush.circle(hx, hy, hr);
      brush.wash("#FFFFFF", 255); brush.circle(hx - 5, hy - 5, hr * 0.42);
      brush.set("rotring", C.celInk, 1.35); brush.circle(hx, hy, hr + 5);
      resetBrush();
    }
    // Amber indicator lights above headlights
    celPoly([[174, 678], [202, 682], [200, 698], [172, 694]], "#F7D348", 1.1);
    celPoly([[460, 712], [496, 718], [494, 734], [458, 728]], "#F7D348", 1.1);
    // Chunky front bumper + Malaysian black number plate
    celPoly([[140, 814], [526, 876], [526, 926], [138, 858]], "#2C333F", 1.6);
    celPoly([[140, 814], [526, 876], [526, 892], [140, 828]], "#566070", 0);
    celPoly([[278, 845], [386, 862], [386, 896], [278, 878]], "#181C22", 1.1);
    resetBrush();
    brush.set("pen", "#FFFFFF", 1.4);
    brush.line(292, 864, 372, 877);
    resetBrush();

    // Retro side mirror
    resetBrush();
    brush.set("rotring", C.celInk, 2.0);
    brush.line(184, 480, 128, 494);
    brush.line(180, 560, 128, 558);
    resetBrush();
    celPoly([[116, 486], [142, 486], [140, 566], [114, 566]], "#2C333F", 1.3);

    // 6. Folding Door + 4 Wide-Open Louvered Side Windows with Grinning Waving Schoolkids!
    celPoly([[540, 424], [616, 434], [616, 774], [538, 788]], "#D4751B", 1.4);
    celPoly([[550, 444], [606, 452], [606, 594], [548, 592]], C.glass, 1.2);
    resetBrush();
    brush.set("rotring", C.celInk, 1.3);
    brush.line(578, 430, 578, 780);
    resetBrush();

    const winDefs = [
      { x0: 632, x1: 716, yt0: 438, yt1: 448, yb0: 590, yb1: 586, kid: { skin: C.skin1, style: "boy", wave: true } },
      { x0: 728, x1: 808, yt0: 450, yt1: 458, yb0: 585, yb1: 581, kid: { skin: C.skin3, style: "tudung", wave: false } },
      { x0: 818, x1: 896, yt0: 460, yt1: 468, yb0: 580, yb1: 576, kid: { skin: C.skin2, style: "pinafore", wave: true } },
      { x0: 906, x1: 982, yt0: 470, yt1: 478, yb0: 575, yb1: 572, kid: { skin: C.skin1, style: "boy", wave: false } }
    ];
    for (let i = 0; i < winDefs.length; i++) {
      const w = winDefs[i];
      celPoly([[w.x0, w.yt0], [w.x1, w.yt1], [w.x1, w.yb1], [w.x0, w.yb0]], "#243442", 1.45);
      drawWindowKid((w.x0 + w.x1) * 0.5, (w.yt0 + w.yb0) * 0.5 + 14, lerp(0.95, 0.72, i / 3), w.kid.skin, w.kid.style, w.kid.wave);
      // Horizontal aluminum window safety bar
      resetBrush();
      brush.set("pen", C.chrome, 1.35);
      const bY1 = lerp(w.yb0, w.yt0, 0.24), bY2 = lerp(w.yb1, w.yt1, 0.24);
      brush.line(w.x0 + 2, bY1, w.x1 - 2, bY2);
      brush.set("rotring", C.celInk, 1.4);
      brush.beginShape(0);
      brush.vertex(w.x0, w.yt0); brush.vertex(w.x1, w.yt1);
      brush.vertex(w.x1, w.yb1); brush.vertex(w.x0, w.yb0);
      brush.endShape(CLOSE);
      resetBrush();
    }

    // 7. Razor-sharp solid cel-ink "BAS SEKOLAH" flank lettering!
    drawCrispFlankLetters("BAS SEKOLAH", 632, 628, 22, 33, 10, -4.4, C.celInk);
  }

  function drawCelSpeedLines() {
    resetBrush();
    brush.set("marker", "#FAF5E8", 1.35);
    for (let i = 0; i < 8; i++) {
      const sy = 445 + i * 44;
      brush.line(1018 + random(6, 28), sy, 1188 + random(-14, 8), sy - 16);
    }
    brush.set("cpencil", "#F5EFE0", 1.5);
    brush.field("curved");
    for (let i = 0; i < 6; i++) brush.flowLine(998 + i * 10, 420 + i * 52, 95 + random(42), -18 + i * 6);
    brush.noField();
    // Playful anime dust cloud puff behind rear wheel
    brush.wash("#F2EAD8", 215);
    brush.circle(1022, 838, 28);
    brush.circle(1058, 828, 35);
    brush.circle(1102, 816, 24);
    brush.set("rotring", "#877D6B", 1.0);
    brush.spline([[1004, 852], [1044, 812], [1092, 804], [1128, 822]], 0.55);
    resetBrush();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(2814);
    noiseSeed(2814);
    background(C.ground);

    drawWatercolorBackground();
    drawHeroBasSekolahCel();
    drawCelSpeedLines();

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
