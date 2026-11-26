(function () {
  // Scene 037: Sunday Morning Anime on TV2 & NTV7 (Kartun Pagi Ahad di TV)
  // Style: Superflat Kawaii Pop-Wallpaper Graphic (BA #046 inspired — RAZOR-CRISP JET-BLACK OUTLINES!)

  const INK = "#111111";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    // Custom razor-crisp shadowless Murakami Superflat ink pen (zero blurry marker halo!)
    brush.add("superInk", {
      type: "marker",
      weight: 3.4,
      scatter: 0,
      opacity: 255,
      spacing: 0.20,
      pressure: [1, 1, 1],
      markerTip: false,
      noise: 0
    });
  }

  function flat(col, fn) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, 255);
    fn();
    brush.noWash();
  }

  function outline(fn, weight = 1.0) {
    brush.noWash();
    brush.noFill();
    brush.noHatch();
    brush.set("superInk", INK, weight);
    fn();
  }

  function strokeClosed(pts, weight = 1.0) {
    outline(() => {
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length];
        brush.line(a[0], a[1], b[0], b[1]);
      }
    }, weight);
  }

  // Happy upward-curved kawaii smile using explicit downward-dipping spline!
  function drawHappySmile(cx, cy, halfW, dip, weight = 0.85) {
    outline(() => {
      brush.spline([
        [cx - halfW, cy],
        [cx - halfW * 0.45, cy + dip * 0.85],
        [cx, cy + dip],
        [cx + halfW * 0.45, cy + dip * 0.85],
        [cx + halfW, cy]
      ], 0.45);
    }, weight);
  }

  function roundedRectPts(x, y, w, h, r, segs = 5) {
    const pts = [];
    const corners = [
      [x + w - r, y + r, -90, 0],
      [x + w - r, y + h - r, 0, 90],
      [x + r, y + h - r, 90, 180],
      [x + r, y + r, 180, 270]
    ];
    for (const [cx, cy, a0, a1] of corners) {
      for (let i = 0; i <= segs; i++) {
        const a = lerp(a0, a1, i / segs) * Math.PI / 180;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
    }
    return pts;
  }

  function starPts(cx, cy, rOut, rIn, spikes) {
    const pts = [];
    for (let i = 0; i < spikes * 2; i++) {
      const a = (-90 + (i * 180) / spikes) * Math.PI / 180;
      const r = i % 2 === 0 ? rOut : rIn;
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    return pts;
  }

  // Superflat Murakami-style smiling Malaysian Hibiscus (Bunga Raya)!
  function drawKawaiiHibiscus(x, y, s, petalCol) {
    for (let k = 0; k < 5; k++) {
      const a = (-90 + k * 72) * Math.PI / 180;
      const px = x + Math.cos(a) * s * 0.56;
      const py = y + Math.sin(a) * s * 0.56;
      flat(petalCol, () => brush.circle(px, py, s * 0.54, 0));
      outline(() => brush.circle(px, py, s * 0.54, 0), 0.95);
    }
    flat("#F4C244", () => brush.circle(x, y, s * 0.46, 0));
    outline(() => brush.circle(x, y, s * 0.46, 0), 0.95);
    // Joyful kawaii smiling face!
    flat("#ff9ecf", () => {
      brush.circle(x - s * 0.24, y + s * 0.06, s * 0.08, 0);
      brush.circle(x + s * 0.24, y + s * 0.06, s * 0.08, 0);
    });
    flat(INK, () => {
      brush.circle(x - s * 0.14, y - s * 0.07, s * 0.075, 0);
      brush.circle(x + s * 0.14, y - s * 0.07, s * 0.075, 0);
    });
    flat("#ffffff", () => {
      brush.circle(x - s * 0.16, y - s * 0.10, s * 0.026, 0);
      brush.circle(x + s * 0.12, y - s * 0.10, s * 0.026, 0);
    });
    drawHappySmile(x, y + s * 0.06, s * 0.17, s * 0.12, 0.8);
  }

  // Seamless Superflat smiling puffy anime cloud (clean unified silhouette, ZERO inner overlap seams!)
  function drawSmilingCloud(x, y, s, col) {
    const puffs = [[-0.54, 0.12, 0.42], [0, -0.14, 0.55], [0.54, 0.12, 0.42], [-0.22, 0.22, 0.36], [0.22, 0.22, 0.36]];
    // Draw outer black contour puffs slightly larger first, then knock out interior with clean flat pastel fill!
    flat(INK, () => {
      for (const [dx, dy, r] of puffs) brush.circle(x + dx * s, y + dy * s, r * s + 3.6, 0);
      brush.rect(x - s * 0.56, y + s * 0.06, s * 1.12, s * 0.46 + 3.6, "corner");
    });
    flat(col, () => {
      for (const [dx, dy, r] of puffs) brush.circle(x + dx * s, y + dy * s, r * s, 0);
      brush.rect(x - s * 0.54, y + s * 0.04, s * 1.08, s * 0.46, "corner");
    });
    // Happy kawaii cloud face!
    flat("#ff9ecf", () => {
      brush.circle(x - s * 0.32, y + s * 0.14, s * 0.085, 0);
      brush.circle(x + s * 0.32, y + s * 0.14, s * 0.085, 0);
    });
    flat(INK, () => {
      brush.circle(x - s * 0.16, y + s * 0.02, s * 0.062, 0);
      brush.circle(x + s * 0.16, y + s * 0.02, s * 0.062, 0);
    });
    drawHappySmile(x, y + s * 0.10, s * 0.16, s * 0.11, 0.78);
  }

  function drawSparklePop(x, y, r, col) {
    const pts = starPts(x, y, r, r * 0.34, 4);
    flat(col, () => brush.polygon(pts));
    strokeClosed(pts, 0.85);
  }

  function drawPopWallpaper() {
    flat("#EEF6FB", () => brush.rect(0, 0, 1200, 1200, "corner"));

    // Radiating shadowless Sunday-morning pop sunburst stripes behind the TV!
    const rays = 16;
    const rayCols = ["#d9f0fc", "#fff5be", "#ffe0f0", "#dcf9ec"];
    const cx = 600, cy = 430;
    for (let i = 0; i < rays; i++) {
      const a0 = (i * 360 / rays) * Math.PI / 180;
      const a1 = ((i + 1) * 360 / rays) * Math.PI / 180;
      const poly = [
        [cx, cy],
        [cx + Math.cos(a0) * 1050, cy + Math.sin(a0) * 1050],
        [cx + Math.cos(a1) * 1050, cy + Math.sin(a1) * 1050]
      ];
      flat(rayCols[i % rayCols.length], () => brush.polygon(poly));
      outline(() => brush.line(cx, cy, cx + Math.cos(a0) * 1050, cy + Math.sin(a0) * 1050), 0.55);
    }

    const flowers = [
      [194, 128, 44, "#ff9ecf"], [1006, 134, 44, "#E6724C"],
      [298, 294, 34, "#9FE8D0"], [912, 298, 36, "#C7B8FF"],
      [196, 488, 42, "#4EBCE8"], [1004, 474, 42, "#ff9ecf"],
      [252, 654, 36, "#F4C244"], [952, 656, 38, "#9FE8D0"],
      [444, 108, 32, "#C7B8FF"], [758, 112, 34, "#ff9ecf"]
    ];
    for (const [x, y, s, c] of flowers) drawKawaiiHibiscus(x, y, s, c);

    const clouds = [
      [332, 178, 56, "#ffffff"], [868, 180, 56, "#ffffff"],
      [172, 318, 50, "#bfe6ff"], [1028, 324, 50, "#fff39a"],
      [246, 568, 46, "#ffffff"], [958, 562, 46, "#ffffff"]
    ];
    for (const [x, y, s, c] of clouds) drawSmilingCloud(x, y, s, c);

    const sparkles = [
      [600, 72, 30, "#F4C244"], [472, 192, 22, "#ff9ecf"], [730, 194, 22, "#9FE8D0"],
      [268, 404, 24, "#F4C244"], [932, 398, 24, "#4EBCE8"], [144, 610, 20, "#E6724C"],
      [1056, 610, 22, "#C7B8FF"], [348, 692, 20, "#ff9ecf"], [854, 692, 20, "#F4C244"]
    ];
    for (const [x, y, r, c] of sparkles) drawSparklePop(x, y, r, c);

    // Sunlit Malaysian sheer terrace living room curtains framing left & right edges!
    const leftCurtain = [[0, 0], [130, 0], [116, 230], [140, 460], [114, 745], [0, 745]];
    const rightCurtain = [[1200, 0], [1070, 0], [1084, 230], [1060, 460], [1086, 745], [1200, 745]];
    flat("#fff298", () => { brush.polygon(leftCurtain); brush.polygon(rightCurtain); });
    strokeClosed(leftCurtain, 1.1);
    strokeClosed(rightCurtain, 1.1);
    outline(() => {
      brush.line(48, 0, 56, 745);
      brush.line(88, 0, 84, 745);
      brush.line(1152, 0, 1144, 745);
      brush.line(1112, 0, 1116, 745);
    }, 0.85);
  }

  function drawRetroTV() {
    // Teak TV Cabinet
    const cab = [[306, 622], [894, 622], [908, 764], [292, 764]];
    flat("#7C5234", () => brush.polygon(cab));
    flat("#9c6b46", () => {
      brush.rect(328, 644, 252, 100, "corner");
      brush.rect(620, 644, 252, 100, "corner");
    });
    flat("#F4C244", () => {
      brush.circle(556, 694, 9.5, 0);
      brush.circle(644, 694, 9.5, 0);
    });
    strokeClosed(cab, 1.25);
    outline(() => {
      brush.rect(328, 644, 252, 100, "corner");
      brush.rect(620, 644, 252, 100, "corner");
      brush.circle(556, 694, 9.5, 0);
      brush.circle(644, 694, 9.5, 0);
    }, 1.05);

    // Iconic V-Shaped Rabbit-Ear Antennae crowned atop the CRT!
    const antBase = [[548, 224], [652, 224], [636, 198], [564, 198]];
    flat("#9aa6b2", () => brush.polygon(antBase));
    strokeClosed(antBase, 1.15);
    outline(() => {
      brush.line(580, 200, 462, 62);
      brush.line(620, 200, 742, 58);
    }, 1.8);
    flat("#E6724C", () => {
      brush.circle(462, 62, 12.5, 0);
      brush.circle(742, 58, 12.5, 0);
    });
    outline(() => {
      brush.circle(462, 62, 12.5, 0);
      brush.circle(742, 58, 12.5, 0);
      // Cute broadcast signal wave arcs!
      brush.spline([[432, 78], [428, 56], [442, 38]], 0.45);
      brush.spline([[772, 74], [776, 52], [762, 34]], 0.45);
    }, 0.95);

    // Boxy Silver-Grey 90s CRT Television Chassis
    const tvOuter = roundedRectPts(352, 224, 496, 400, 28);
    const tvInner = roundedRectPts(378, 248, 378, 332, 24);
    const screenPts = roundedRectPts(394, 264, 346, 300, 22);
    flat("#cad5e0", () => brush.polygon(tvOuter));
    flat("#363f4d", () => brush.polygon(tvInner));
    flat("#4EBCE8", () => brush.polygon(screenPts));

    // Joyful Superflat Sunday Morning Anime Scene inside the glowing TV screen!
    const animeBurst = starPts(568, 412, 134, 78, 12);
    flat("#F4C244", () => brush.polygon(animeBurst));
    strokeClosed(animeBurst, 0.8);

    // Crisp cartoon white cloud bank nestled cleanly inside the lower TV glass bezel!
    flat(INK, () => {
      brush.circle(456, 514, 42, 0);
      brush.circle(526, 518, 44, 0);
      brush.circle(610, 518, 44, 0);
      brush.circle(678, 514, 40, 0);
    });
    flat("#ffffff", () => {
      brush.circle(456, 514, 38.5, 0);
      brush.circle(526, 518, 40.5, 0);
      brush.circle(610, 518, 40.5, 0);
      brush.circle(678, 514, 36.5, 0);
      brush.rect(424, 516, 286, 44, "corner");
    });

    // Iconic Joyful Blue Robot Cat Hero (Sunday Morning TV2/NTV7 nostalgia!)
    flat("#258be6", () => brush.circle(568, 408, 72, 0));
    outline(() => brush.circle(568, 408, 72, 0), 1.15);
    flat("#ffffff", () => brush.circle(568, 422, 56, 0));
    outline(() => brush.circle(568, 422, 56, 0), 1.0);
    // Big joyful eyes + shiny red nose + huge cheerful smile + yellow bell collar!
    flat("#ffffff", () => {
      brush.circle(552, 382, 18, 0);
      brush.circle(584, 382, 18, 0);
    });
    outline(() => {
      brush.circle(552, 382, 18, 0);
      brush.circle(584, 382, 18, 0);
    }, 1.0);
    flat(INK, () => {
      brush.circle(556, 384, 6.8, 0);
      brush.circle(580, 384, 6.8, 0);
    });
    flat("#ffffff", () => {
      brush.circle(554, 381, 2.5, 0);
      brush.circle(578, 381, 2.5, 0);
    });
    flat("#E6393E", () => {
      brush.circle(568, 402, 11.5, 0);
      brush.rect(514, 466, 108, 14, "corner");
    });
    outline(() => {
      brush.circle(568, 402, 11.5, 0);
      brush.line(568, 414, 568, 444);
      brush.rect(514, 466, 108, 14, "corner");
      // Whiskers
      brush.line(516, 412, 544, 418);
      brush.line(514, 426, 544, 426);
      brush.line(518, 440, 544, 434);
      brush.line(592, 418, 620, 412);
      brush.line(592, 426, 622, 426);
      brush.line(592, 434, 618, 440);
    }, 0.95);
    // Big cheerful upward smile!
    drawHappySmile(568, 434, 34, 18, 1.05);
    flat("#F4C244", () => brush.circle(568, 476, 15, 0));
    outline(() => {
      brush.circle(568, 476, 15, 0);
      brush.line(556, 474, 580, 474);
    }, 0.95);

    // Classic right-side TV dials, speaker grilles & red power button
    flat("#F4C244", () => brush.circle(798, 294, 19, 0));
    flat("#9FE8D0", () => brush.circle(798, 346, 19, 0));
    flat("#E6724C", () => brush.rect(780, 526, 36, 26, "corner"));
    strokeClosed(tvOuter, 1.35);
    strokeClosed(tvInner, 1.15);
    strokeClosed(screenPts, 1.1);
    outline(() => {
      brush.circle(798, 294, 19, 0);
      brush.circle(798, 346, 19, 0);
      brush.line(798, 294, 810, 284);
      brush.line(798, 346, 810, 354);
      brush.rect(780, 526, 36, 26, "corner");
      for (let sy = 394; sy <= 496; sy += 14) brush.line(776, sy, 822, sy);
    }, 1.0);

    // Iconic Malaysian Scalloped White Knitted Lace Doily draped atop the CRT!
    flat(INK, () => {
      brush.rect(414, 210, 372, 22, "corner");
      for (let dx = 434; dx <= 768; dx += 37) brush.circle(dx, 234, 22.5, 0);
    });
    flat("#ffffff", () => {
      brush.rect(418, 214, 364, 18, "corner");
      for (let dx = 434; dx <= 768; dx += 37) brush.circle(dx, 234, 19, 0);
    });
    // Tiny lace eyelet dots across the scalloped doily!
    flat("#4EBCE8", () => {
      for (let dx = 434; dx <= 768; dx += 37) brush.circle(dx, 234, 4.5, 0);
    });
  }

  function drawLivingRoomFloorAndKids() {
    flat("#F2EAD8", () => brush.rect(0, 745, 1200, 455, "corner"));
    outline(() => {
      brush.line(0, 745, 1200, 745);
      for (let tx = 150; tx <= 1050; tx += 150) {
        brush.line(tx, 745, tx + (tx - 600) * 0.45, 1200);
      }
      brush.line(0, 880, 1200, 880);
      brush.line(0, 1045, 1200, 1045);
    }, 0.72);

    // Woven Pandanus Mat (Tikar Mengkuang)
    const mat = [[166, 804], [1034, 804], [1148, 1185], [52, 1185]];
    flat("#f7e5b0", () => brush.polygon(mat));
    flat("#9FE8D0", () => brush.polygon([[166, 804], [1034, 804], [1048, 848], [152, 848]]));
    flat("#ff9ecf", () => brush.polygon([[68, 1132], [1132, 1132], [1148, 1185], [52, 1185]]));
    const dCols = ["#4EBCE8", "#E6724C", "#C7B8FF", "#F4C244"];
    for (let r = 0; r < 3; r++) {
      const my = 895 + r * 82;
      for (let c = 0; c < 6; c++) {
        const mx = 220 + c * 152 + (r % 2) * 32;
        const dPts = [[mx, my - 22], [mx + 32, my], [mx, my + 22], [mx - 32, my]];
        flat(dCols[(r + c) % dCols.length], () => brush.polygon(dPts));
        strokeClosed(dPts, 0.75);
      }
    }
    strokeClosed(mat, 1.35);

    // Striped Throw Cushion on left
    const cushion = roundedRectPts(108, 875, 154, 108, 28);
    flat("#C7B8FF", () => brush.polygon(cushion));
    flat("#F4C244", () => brush.rect(142, 878, 32, 102, "corner"));
    flat("#ff9ecf", () => brush.rect(196, 878, 32, 102, "corner"));
    strokeClosed(cushion, 1.15);

    // Ceramic Mug of Hot Milo on right with green stripe & crisp steam swirls!
    const mx = 972, my = 918;
    outline(() => brush.spline([
      [mx + 42, my + 12], [mx + 68, my + 18], [mx + 68, my + 52], [mx + 42, my + 58]
    ], 0.5), 2.4);
    flat("#ffffff", () => brush.rect(mx - 42, my - 8, 84, 86, "corner"));
    flat("#289454", () => brush.rect(mx - 42, my + 16, 84, 34, "corner"));
    flat("#7C5234", () => brush.polygon([[mx - 38, my - 8], [mx + 38, my - 8], [mx + 34, my + 5], [mx - 34, my + 5]]));
    outline(() => {
      brush.rect(mx - 42, my - 8, 84, 86, "corner");
      brush.line(mx - 42, my + 16, mx + 42, my + 16);
      brush.line(mx - 42, my + 50, mx + 42, my + 50);
      brush.spline([[mx - 16, my - 20], [mx - 26, my - 42], [mx - 10, my - 64]], 0.5);
      brush.spline([[mx + 14, my - 22], [mx + 24, my - 46], [mx + 8, my - 70]], 0.5);
    }, 1.05);

    // KID 1 (Left-Center): Rounded, joyful spiky-haired boy propped happily on elbows!
    // Kicked-up legs & cute bare feet
    const bLegL = [[338, 1110], [388, 1110], [374, 1196], [318, 1196]];
    const bLegR = [[422, 1108], [474, 1108], [488, 1196], [428, 1196]];
    const bShorts = [[330, 1036], [482, 1034], [496, 1134], [312, 1138]];
    const bTorso = roundedRectPts(326, 902, 162, 146, 26);
    flat("#f2c6a0", () => { brush.polygon(bLegL); brush.polygon(bLegR); });
    strokeClosed(bLegL, 1.15);
    strokeClosed(bLegR, 1.15);
    flat("#4EBCE8", () => brush.polygon(bShorts));
    strokeClosed(bShorts, 1.2);
    // Curved arms propped comfortably on elbows
    flat("#f2c6a0", () => {
      brush.circle(322, 926, 24, 0);
      brush.circle(494, 922, 24, 0);
    });
    outline(() => { brush.circle(322, 926, 24, 0); brush.circle(494, 922, 24, 0); }, 1.1);
    flat("#E6724C", () => brush.polygon(bTorso));
    // Cute stripe across back of Sunday tee!
    flat("#fff39a", () => brush.rect(329, 956, 156, 22, "corner"));
    strokeClosed(bTorso, 1.25);

    // Boy's ears + sculpted spiky anime hair!
    flat("#f2c6a0", () => { brush.circle(346, 868, 16, 0); brush.circle(468, 866, 16, 0); });
    outline(() => { brush.circle(346, 868, 16, 0); brush.circle(468, 866, 16, 0); }, 1.1);
    const boyHair = [
      [348, 864], [334, 816], [368, 800], [382, 766], [412, 788],
      [446, 764], [456, 800], [490, 814], [472, 866], [458, 906], [358, 908]
    ];
    flat("#221e28", () => brush.polygon(boyHair));
    strokeClosed(boyHair, 1.25);

    // KID 2 (Right-Center): Adorable little sister with twin pigtails in mint-green tee!
    const gLegL = [[664, 1110], [714, 1110], [704, 1196], [648, 1196]];
    const gLegR = [[746, 1112], [798, 1112], [814, 1196], [756, 1196]];
    const gSkirt = [[654, 1036], [804, 1040], [824, 1138], [640, 1134]];
    const gTorso = roundedRectPts(650, 902, 158, 146, 26);
    flat("#f2c6a0", () => { brush.polygon(gLegL); brush.polygon(gLegR); });
    strokeClosed(gLegL, 1.15);
    strokeClosed(gLegR, 1.15);
    flat("#ff9ecf", () => brush.polygon(gSkirt));
    strokeClosed(gSkirt, 1.2);
    flat("#f2c6a0", () => {
      brush.circle(644, 924, 22, 0);
      brush.circle(814, 926, 22, 0);
    });
    outline(() => { brush.circle(644, 924, 22, 0); brush.circle(814, 926, 22, 0); }, 1.1);
    flat("#9FE8D0", () => brush.polygon(gTorso));
    flat("#ffffff", () => brush.circle(729, 974, 22, 0));
    flat("#ff9ecf", () => brush.circle(729, 974, 12, 0));
    strokeClosed(gTorso, 1.25);

    // Twin bouncy pigtails with yellow hair ties!
    flat("#221e28", () => {
      brush.circle(646, 842, 32, 0);
      brush.circle(812, 842, 32, 0);
      brush.circle(729, 848, 64, 0);
    });
    outline(() => {
      brush.circle(646, 842, 32, 0);
      brush.circle(812, 842, 32, 0);
      brush.circle(729, 848, 64, 0);
    }, 1.2);
    flat("#F4C244", () => {
      brush.circle(674, 842, 13, 0);
      brush.circle(784, 842, 13, 0);
    });
    outline(() => {
      brush.circle(674, 842, 13, 0);
      brush.circle(784, 842, 13, 0);
    }, 1.0);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(3746);
    noiseSeed(3746);
    background("#EEF6FB");
    brush.noField();

    drawPopWallpaper();
    drawRetroTV();
    drawLivingRoomFloorAndKids();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
