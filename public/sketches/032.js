(function () {
  // Scene 032: 50-Sen Haul at the Kedai Runcit (Jajan 50 Sen di Kedai Runcit)
  // Style: Nostalgic Museum-Diorama Display Box (BA #052 inspired)

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function plane(points, col, alpha = 255, wc = false) {
    brush.noStroke();
    brush.noWash();
    brush.noFill();
    brush.noHatch();
    if (wc) {
      brush.fill(col, alpha);
      brush.fillBleed(0.14, "out");
      brush.fillTexture(0.32, 0.20);
    } else {
      brush.wash(col, alpha);
    }
    brush.beginShape(0);
    for (const [x, y] of points) brush.vertex(x, y);
    brush.endShape(CLOSE);
    brush.noFill();
    brush.noWash();
  }

  function boxRect(x, y, w, h, col, alpha = 255, wc = false) {
    plane([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], col, alpha, wc);
  }

  function ink(points, col = "#2a1e1c", weight = 0.55) {
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.set("rotring", col, weight);
    brush.spline(points, 0.45);
  }

  function seg(x1, y1, x2, y2, col = "#2a1e1c", weight = 0.5) {
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.set("rotring", col, weight);
    brush.line(x1, y1, x2, y2);
  }

  function drawIceGemJar(cx, baseY, w, h, lidCol) {
    const xL = cx - w / 2, xR = cx + w / 2, yTop = baseY - h;
    // Rich warm contact shadow on counter
    plane([
      [xL - 14, baseY + 2], [xR + 22, baseY - 2],
      [xR + 32, baseY + 20], [xL - 4, baseY + 24]
    ], "#1e1312", 165, true);

    // Translucent warm glass jar silhouette
    plane([
      [xL + 8, yTop + 34], [xR - 8, yTop + 34], [xR, yTop + 56],
      [xR, baseY - 12], [xR - 14, baseY + 5], [xL + 14, baseY + 5],
      [xL, baseY - 12], [xL, yTop + 56]
    ], "#ede3cf", 222);

    // Cylindrical depth shading along left/right glass walls
    boxRect(xL + 2, yTop + 54, 18, h - 62, "#8f8172", 70);
    boxRect(xR - 22, yTop + 54, 20, h - 62, "#544943", 95);

    // Packed layers of golden round Ice Gem biscuits topped with pastel icing crowns!
    const icingCols = ["#f27a98", "#67B882", "#f7dc5e", "#faf6ee", "#f29452"];
    for (let r = 0; r < 7; r++) {
      const py = baseY - 15 - r * 26;
      if (py < yTop + 68) break;
      const count = 4 + (r % 2);
      for (let c = 0; c < count; c++) {
        const px = lerp(xL + 22, xR - 22, (c + 0.5) / count) + random(-5, 5);
        const by = py + random(-3, 3);
        brush.noStroke();
        brush.wash("#d99c4a", 248);
        brush.circle(px, by + 5, 13.5, 0.14);
        brush.wash("#9e6526", 205);
        brush.circle(px, by + 7, 10, 0.12);
        brush.noWash();
        seg(px - 10, by + 5, px + 10, by + 5, "#6b431d", 0.34);

        const ic = icingCols[(r * 5 + c * 3) % icingCols.length];
        plane([
          [px - 10, by + 2], [px - 6, by - 7], [px, by - 14.5],
          [px + 6, by - 7], [px + 10, by + 2]
        ], ic, 250);
        // Tiny sunlit highlight dot on icing tip
        brush.noStroke();
        brush.wash("#ffffff", 150);
        brush.circle(px - 2, by - 7, 2.5, 0);
        brush.noWash();
        seg(px - 8, by + 1, px, by - 13.5, "#3f2e2b", 0.32);
        seg(px, by - 13.5, px + 8, by + 1, "#3f2e2b", 0.32);
      }
    }

    // Glossy curved vertical glass reflections
    plane([[xL + 16, yTop + 58], [xL + 29, yTop + 58], [xL + 24, baseY - 16], [xL + 13, baseY - 16]], "#fffbf2", 140);
    plane([[xR - 27, yTop + 64], [xR - 21, yTop + 64], [xR - 23, baseY - 20], [xR - 29, baseY - 20]], "#fffbf2", 90);

    // Classic Malaysian bold red fluted plastic screw-top lid with subtle 3D rim!
    plane([[xL + 6, yTop], [xR - 6, yTop], [xR - 2, yTop + 38], [xL + 2, yTop + 38]], lidCol, 255);
    plane([[xL + 10, yTop + 3], [xR - 10, yTop + 3], [xR - 10, yTop + 14], [xL + 10, yTop + 14]], "#f67872", 190);
    for (let rx = xL + 14; rx <= xR - 14; rx += 11) {
      seg(rx, yTop + 4, rx, yTop + 35, "#7d1c22", 0.45);
    }

    ink([
      [xL + 6, yTop], [xR - 6, yTop], [xR - 2, yTop + 38], [xR, yTop + 56],
      [xR, baseY - 12], [xR - 14, baseY + 5], [xL + 14, baseY + 5],
      [xL, baseY - 12], [xL, yTop + 56], [xL + 2, yTop + 38], [xL + 6, yTop]
    ], "#231918", 0.72);
    seg(xL + 4, yTop + 38, xR - 4, yTop + 38, "#231918", 0.7);
  }

  function drawSnackPacket(cx, cy, w, h, tiltDeg, mainCol, bandCol, motif) {
    const rad = tiltDeg * Math.PI / 180;
    const ca = Math.cos(rad), sa = Math.sin(rad);
    const P = (lx, ly) => [cx + lx * ca - ly * sa, cy + lx * sa + ly * ca];

    plane([P(-w / 2 + 12, -h / 2 + 15), P(w / 2 + 12, -h / 2 + 15), P(w / 2 + 16, h / 2 + 15), P(-w / 2 + 10, h / 2 + 15)], "#1e1312", 150, true);

    const body = [
      P(-w * 0.48, -h * 0.5), P(w * 0.48, -h * 0.5),
      P(w * 0.45, -h * 0.42), P(w * 0.52, 0), P(w * 0.46, h * 0.42),
      P(w * 0.49, h * 0.5), P(-w * 0.49, h * 0.5),
      P(-w * 0.46, h * 0.42), P(-w * 0.52, 0), P(-w * 0.45, -h * 0.42)
    ];
    plane(body, mainCol, 255);
    // Warm sunlit pillow highlight & shaded right edge
    plane([P(-w * 0.40, -h * 0.36), P(w * 0.16, -h * 0.36), P(w * 0.18, h * 0.34), P(-w * 0.38, h * 0.34)], "#fff4d8", 72, true);
    plane([P(w * 0.22, -h * 0.40), P(w * 0.48, -h * 0.40), P(w * 0.48, h * 0.42), P(w * 0.24, h * 0.42)], "#2c1614", 48);

    // Bold diagonal graphic banner
    plane([P(-w * 0.48, -h * 0.16), P(w * 0.48, -h * 0.26), P(w * 0.48, h * 0.04), P(-w * 0.48, h * 0.14)], bandCol, 248);

    if (motif === "rings") {
      // Iconic Super Ring orange-golden cheese puffs!
      const ringCoords = [[-24, 28], [6, 36], [30, 20], [-8, 56], [24, 56]];
      for (const [rx, ry] of ringCoords) {
        const c = P(rx, ry);
        brush.noStroke();
        brush.wash("#ffae32", 255);
        brush.circle(c[0], c[1], 14.5, 0.12);
        brush.wash(mainCol, 255);
        brush.circle(c[0], c[1], 5.5, 0.1);
        brush.noWash();
        brush.set("rotring", "#5e2508", 0.42);
        brush.circle(c[0], c[1], 14.5, 0.12);
      }
      const sPts = [];
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const r = i % 2 === 0 ? 35 : 18;
        sPts.push(P(Math.cos(a) * r, -16 + Math.sin(a) * r * 0.72));
      }
      plane(sPts, "#f5d442", 245);
    } else {
      const star = [];
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const r = i % 2 === 0 ? 38 : 22;
        star.push(P(Math.cos(a) * r, 18 + Math.sin(a) * r * 0.78));
      }
      plane(star, "#f4c430", 248);
      for (let k = -2; k <= 2; k++) {
        ink([P(-24, 16 + k * 6), P(-6, 12 + k * 6), P(12, 20 + k * 6), P(26, 14 + k * 6)], "#7c3f0e", 0.55);
      }
    }

    for (let t = -0.44; t <= 0.44; t += 0.08) {
      const a1 = P(w * t, -h * 0.5), a2 = P(w * t, -h * 0.43);
      const b1 = P(w * t, h * 0.43), b2 = P(w * t, h * 0.5);
      seg(a1[0], a1[1], a2[0], a2[1], "#2a1e1c", 0.35);
      seg(b1[0], b1[1], b2[0], b2[1], "#2a1e1c", 0.35);
    }
    ink(body.concat([body[0]]), "#241918", 0.72);
  }

  function drawHawFlakesRoll(x, y, len, r, tiltDeg) {
    const rad = tiltDeg * Math.PI / 180;
    const ca = Math.cos(rad), sa = Math.sin(rad);
    const P = (lx, ly) => [x + lx * ca - ly * sa, y + lx * sa + ly * ca];

    plane([P(0, -r), P(len, -r), P(len, r), P(0, r)], "#D93842", 255);
    plane([P(len * 0.18, -r), P(len * 0.82, -r), P(len * 0.82, r), P(len * 0.18, r)], "#f4e5c8", 235);
    plane([P(len * 0.32, -r + 4), P(len * 0.68, -r + 4), P(len * 0.68, r - 4), P(len * 0.32, r - 4)], "#D93842", 235);
    const endC = P(len, 0);
    brush.noStroke();
    brush.wash("#a83b2e", 255);
    brush.circle(endC[0], endC[1], r * 0.92, 0.1);
    brush.noWash();
    ink([P(0, -r), P(len, -r), P(len, r), P(0, r), P(0, -r)], "#2b1918", 0.6);
  }

  function drawCoin(cx, cy, r, col, rimCol) {
    brush.noStroke();
    brush.wash("#221716", 135);
    brush.circle(cx + 3, cy + 4, r, 0.1);
    brush.wash(col, 255);
    brush.circle(cx, cy, r, 0.12);
    brush.wash("#fff8dc", 145);
    brush.circle(cx - r * 0.25, cy - r * 0.25, r * 0.42, 0.1);
    brush.noWash();
    brush.set("rotring", rimCol, 0.55);
    brush.circle(cx, cy, r, 0.1);
    brush.circle(cx, cy, r * 0.72, 0.1);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(3252);
    noiseSeed(3252);
    background("#111c21");
    brush.noField();

    // 1. DARK MUSEUM VITRINE CABINET SURROUND
    boxRect(0, 0, 1200, 1200, "#111c21");
    boxRect(44, 42, 1112, 1100, "#243036");
    boxRect(82, 74, 1036, 1024, "#4e3c38");
    boxRect(104, 102, 992, 944, "#382c2b");

    // 2. WARM CURVED KEDAI RUNCIT CYCLORAMA BACKDROP
    plane([
      [114, 114], [1086, 114], [1086, 725],
      [920, 706], [600, 698], [280, 706], [114, 725]
    ], "#47342e");
    // Soft warm amber diorama backdrop glow (centered behind the counter!)
    plane([[165, 135], [1035, 135], [1035, 680], [165, 680]], "#8c5c42", 125, true);
    plane([[280, 160], [920, 160], [940, 650], [260, 650]], "#d4986c", 105, true);
    plane([[380, 180], [820, 180], [860, 630], [340, 630]], "#f0bf8a", 72, true);

    // Warm wooden sundry shop back-wall shelves (with varied authentic Malaysian stock!)
    const bgShelves = [235, 365, 495, 615];
    for (let s = 0; s < bgShelves.length; s++) {
      const sy = bgShelves[s];
      boxRect(120, sy, 960, 14, "#38241f", 230);
      let sx = 142;
      while (sx < 1035) {
        // Leave central warm breathing archway space behind the smiling uncle (x: 470..735, y: 310..620)
        if (s >= 1 && sx > 445 && sx < 735) { sx = 740; continue; }
        const kind = (Math.floor(sx / 43) + s * 2) % 5;
        if (kind === 0 || kind === 3) {
          // Iconic green Milo tin with bright golden badge!
          const tw = 52, th = 76;
          boxRect(sx, sy - th, tw, th, "#266e43", 205, true);
          boxRect(sx + 6, sy - th + 20, tw - 12, 22, "#e8bc52", 175);
          boxRect(sx + 2, sy - th - 5, tw - 4, 7, "#c9b898", 180);
          sx += tw + 14;
        } else if (kind === 1) {
          // Classic condensed milk can (cream + cobalt blue band)
          const tw = 38, th = 56;
          boxRect(sx, sy - th, tw, th, "#e6ddc8", 185);
          boxRect(sx, sy - th + 16, tw, 20, "#3C72B8", 175);
          sx += tw + 10;
        } else if (kind === 2) {
          // Dark Malaysian kicap / soy sauce bottle with red label
          const tw = 24, th = 86;
          boxRect(sx + 7, sy - th, 10, 26, "#241918", 190);
          boxRect(sx, sy - th + 26, tw, th - 26, "#2c1e1b", 205);
          boxRect(sx + 3, sy - 42, tw - 6, 22, "#D93842", 165);
          sx += tw + 16;
        } else {
          // Tall vintage red/gold square biscuit tin (Khong Guan vibe!)
          const tw = 64, th = 72;
          boxRect(sx, sy - th, tw, th, "#b8443c", 180, true);
          boxRect(sx + 10, sy - th + 16, tw - 20, 28, "#f0c864", 160);
          sx += tw + 14;
        }
      }
    }

    // HEARTWARMING SMILING KEDAI RUNCIT UNCLE softly illuminated behind the counter!
    // Warm sunlit halo behind uncle
    plane([[465, 310], [725, 310], [740, 695], [450, 695]], "#ecc18f", 75, true);
    // Uncle's shoulders & classic pale striped polo shirt
    plane([[486, 515], [546, 488], [642, 488], [702, 515], [716, 705], [472, 705]], "#6d8892", 205, true);
    // Uncle's warm friendly head, hair, round spectacles & gentle smile!
    plane([[552, 412], [568, 376], [620, 376], [636, 412], [632, 466], [608, 492], [580, 492], [556, 466]], "#c98b66", 225, true);
    plane([[550, 408], [564, 370], [624, 370], [638, 408], [622, 394], [566, 394]], "#382c2a", 220);
    // Thin spectacles & warm crinkled smile in delicate rotring lines!
    brush.noFill();
    brush.noWash();
    brush.set("rotring", "#3a2824", 0.45);
    brush.circle(576, 428, 12, 0);
    brush.circle(612, 428, 12, 0);
    seg(588, 428, 600, 428, "#3a2824", 0.42);
    ink([[576, 460], [594, 472], [612, 460]], "#5c3326", 0.55);

    // Classic Malaysian red tear-off wall calendar hanging on the left pillar!
    boxRect(376, 395, 58, 84, "#f4e5c8", 215);
    boxRect(376, 395, 58, 28, "#D93842", 230);
    seg(388, 444, 422, 444, "#2c2220", 0.6);
    seg(394, 462, 416, 462, "#D93842", 0.55);

    // Hanging colorful plastic strips of 50-sen snacks framing left & right edges!
    const stripCols = ["#F07D24", "#D93842", "#67B882", "#3C72B8", "#f4c430"];
    for (const sx of [162, 224, 962, 1022]) {
      seg(sx, 114, sx, 558, "#5c4438", 0.5);
      for (let k = 0; k < 6; k++) {
        const py = 140 + k * 64;
        const sc = stripCols[(k + Math.floor(sx)) % stripCols.length];
        boxRect(sx - 21, py, 42, 52, sc, 210, true);
        boxRect(sx - 14, py + 14, 28, 13, "#f4e5c8", 165);
      }
    }

    // Iconic Kedai Runcit Hanging Wire-Basket Cash Pulley suspended right beside uncle!
    seg(712, 114, 712, 344, "#e6c49a", 0.65);
    plane([[672, 344], [752, 344], [740, 404], [684, 404]], "#c4945c", 165);
    for (let wx = 682; wx <= 742; wx += 15) seg(wx, 344, wx, 404, "#5c3e26", 0.45);
    for (let wy = 358; wy <= 398; wy += 13) seg(676, wy, 746, wy, "#5c3e26", 0.45);
    // Tiny green RM1 note peeking out of the cash pulley basket!
    plane([[692, 330], [728, 326], [732, 348], [696, 350]], "#67B882", 215);

    // 3. SOFT SUBTLE DIORAMA SPOTLIGHT RAYS & COOL CABINET CORNER VIGNETTE
    brush.noFill();
    brush.noWash();
    brush.set("spray", "#fae0b4", 2.2);
    for (let i = 0; i < 16; i++) {
      const x = 405 + i * 24;
      brush.line(x, 122, x + (x - 600) * 0.35, 700);
    }
    brush.set("spray", "#1d282e", 3.6);
    for (let i = 0; i < 14; i++) {
      brush.line(118, 140 + i * 40, 195, 165 + i * 38);
      brush.line(1005, 165 + i * 38, 1082, 140 + i * 40);
    }

    // 4. FOREGROUND WOODEN KEDAI RUNCIT COUNTER (Warm Preserved Stage)
    plane([[114, 700], [1086, 700], [1086, 1044], [114, 1044]], "#865138");
    plane([[114, 700], [1086, 700], [1086, 956], [114, 956]], "#ad6e4a", 168, true);
    // Warm top spotlight pool on center counter!
    plane([[250, 712], [935, 712], [980, 946], [210, 946]], "#e2a470", 72, true);
    boxRect(114, 962, 972, 82, "#573326", 245);
    seg(114, 701, 1086, 701, "#d89f72", 0.85);
    seg(114, 962, 1086, 962, "#2a1a16", 0.9);
    for (let i = 0; i < 65; i++) {
      const x = random(130, 1040), y = random(720, 950);
      seg(x, y, x + random(24, 95), y + random(-2, 2), i % 2 ? "#693c28" : "#d4996a", 0.28);
    }

    // 5. HERO FOREGROUND MALAYSIAN 50-SEN SNACKS!
    drawIceGemJar(282, 848, 168, 286, "#D93842");
    drawIceGemJar(460, 820, 154, 260, "#c82d38");
    drawSnackPacket(936, 762, 138, 186, 11, "#e8b43c", "#6c361d", "noodles");
    drawSnackPacket(835, 814, 168, 224, 6, "#3C72B8", "#D93842", "noodles");
    drawSnackPacket(652, 836, 194, 248, -7, "#F07D24", "#602a8c", "rings");
    drawHawFlakesRoll(188, 892, 132, 21, -8);
    drawHawFlakesRoll(210, 922, 136, 22, 3);

    // Blue-and-white twisted milky candies
    const candies = [[410, 902, -16], [478, 926, 12], [536, 908, -8]];
    for (const [cx, cy, ang] of candies) {
      const r = ang * Math.PI / 180, ca = Math.cos(r), sa = Math.sin(r);
      const Q = (lx, ly) => [cx + lx * ca - ly * sa, cy + lx * sa + ly * ca];
      plane([Q(-36, -12), Q(-22, 0), Q(-36, 12)], "#e8eef5", 245);
      plane([Q(36, -12), Q(22, 0), Q(36, 12)], "#e8eef5", 245);
      plane([Q(-22, -11), Q(22, -11), Q(22, 11), Q(-22, 11)], "#f4f6fa", 255);
      plane([Q(-12, -11), Q(12, -11), Q(12, 11), Q(-12, 11)], "#3C72B8", 235);
      plane([Q(-4, -11), Q(4, -11), Q(4, 11), Q(-4, 11)], "#D93842", 225);
      ink([Q(-22, -11), Q(22, -11), Q(22, 11), Q(-22, 11), Q(-22, -11)], "#241c1c", 0.48);
    }

    // Gleaming Malaysian 10-sen, 20-sen & 50-sen coins!
    drawCoin(430, 868, 18, "#d4dce2", "#4c5660");
    drawCoin(465, 882, 15, "#e5bc54", "#6e4e14");
    drawCoin(514, 872, 20, "#dce3e8", "#4c5660");
    drawCoin(760, 928, 17, "#e5bc54", "#6e4e14");
    drawCoin(798, 938, 14, "#d4dce2", "#4c5660");

    // 6. DIORAMA INNER GLASS TRIM & SUBTLE GLASS PANE REFLECTION
    ink([[118, 126], [116, 390], [120, 620], [134, 712]], "#5e4e52", 0.65);
    ink([[1082, 126], [1084, 390], [1080, 620], [1066, 712]], "#5e4e52", 0.65);
    seg(114, 106, 1086, 106, "#cc9b7c", 0.85);
    seg(114, 1044, 1086, 1044, "#241f22", 0.9);
    seg(106, 106, 106, 1048, "#282224", 1.0);
    seg(1094, 106, 1094, 1048, "#282224", 1.0);

    plane([[918, 118], [948, 118], [824, 710], [802, 710]], "#f8e4c8", 22, true);
    plane([[962, 118], [974, 118], [860, 685], [852, 685]], "#f8e4c8", 16, true);

    // 7. HEAVY MUSEUM CABINET OUTER BEZEL & LOWER-RIGHT SPECIMEN LABEL CARD
    boxRect(0, 0, 1200, 44, "#101a20");
    boxRect(0, 1140, 1200, 60, "#101a20");
    boxRect(0, 0, 44, 1200, "#101a20");
    boxRect(1156, 0, 44, 1200, "#101a20");
    boxRect(44, 44, 1112, 30, "#1a2329");
    boxRect(44, 74, 38, 1066, "#192228");
    boxRect(1118, 74, 38, 1066, "#172127");
    boxRect(82, 1096, 1036, 44, "#1b2429");
    seg(82, 75, 1118, 75, "#9c786a", 0.45);
    seg(1118, 75, 1118, 1096, "#8c6d62", 0.35);

    // Cream museum specimen label card in lower-right rim (pure vector rules, no text()!)
    plane([[785, 1062], [1082, 1062], [1082, 1126], [785, 1126]], "#141d22");
    plane([[790, 1056], [1086, 1056], [1086, 1118], [790, 1118]], "#d6bea2");
    plane([[797, 1063], [1079, 1063], [1079, 1111], [797, 1111]], "#f4e5c8");
    seg(806, 1070, 1070, 1070, "#b89b7a", 0.25);
    seg(814, 1082, 956, 1082, "#463732", 0.65);
    seg(972, 1082, 1062, 1082, "#7e5d4c", 0.5);
    seg(814, 1094, 912, 1094, "#6a5850", 0.42);
    seg(924, 1094, 1032, 1094, "#6a5850", 0.42);
    seg(814, 1103, 868, 1103, "#9c7c68", 0.35);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
