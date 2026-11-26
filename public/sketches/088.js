(function () {
  // Scene 088: Red-Lid Jars of Kuih Raya, Murukku & Kapit (Balang Kuih Raya, Murukku & Kuih Kapit)
  // Style: Rose-Engine Engraved Commemorative Stamp (ref 057.js)

  const BLUE = "#063E70";
  const PAPER = "#FFFCF1";
  const CARMINE = "#BA2548";
  const GOLD_TINT = "#E8B03C";
  const GREEN_TINT = "#2E7D4E";
  const UMBER = "#6E4224";
  const C = Math.cos;
  const S = Math.sin;
  const PI2 = Math.PI * 2;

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

  function pen(c = BLUE, w = 0.22) {
    brush.noFill();
    brush.noWash();
    brush.set("rotring", c, w);
  }

  function shape(pts, col, outline = false, curve = 0, outCol = BLUE, outW = 0.7) {
    resetBrush();
    brush.wash(col, 255);
    if (outline) brush.set("rotring", outCol, outW);
    brush.beginShape(curve);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(true);
    brush.noWash();
  }

  function ellipsePts(x, y, a, b, n = 80) {
    return Array.from({ length: n }, (_, i) => [x + a * C((i * PI2) / n), y + b * S((i * PI2) / n)]);
  }

  function rectInk(x, y, w, h, c) {
    shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c);
  }

  function teeth(x, y, w, h, n, m) {
    const p = [];
    function side(sx, sy, dx, dy, num) {
      const len = Math.hypot(dx, dy);
      for (let i = 0; i < num; i++) {
        for (let j = 0; j < 8; j++) {
          const t = j / 8;
          const u = (i + t) / num;
          const d = 8.2 * Math.sqrt(Math.max(0, 1 - ((t - 0.5) / 0.35) ** 2));
          p.push([sx + dx * u - (dy / len) * d, sy + dy * u + (dx / len) * d]);
        }
      }
    }
    side(x, y, w, 0, n);
    side(x + w, y, 0, h, m);
    side(x + w, y + h, -w, 0, n);
    side(x, y + h, 0, -h, m);
    return p;
  }

  const GLYPH = {
    M: ["0200", "0051", "5110", "1012"],
    A: ["0250", "5012", "0111"],
    L: ["0002", "0212"],
    Y: ["0051", "1051", "5152"],
    S: ["1000", "0001", "0111", "1112", "1202"],
    I: ["0010", "5052", "0212"],
    "6": ["1000", "0002", "0212", "1211", "1101"],
    "0": ["0010", "1012", "1202", "0200"],
    "5": ["1000", "0001", "0111", "1112", "1202"],
    E: ["1000", "0002", "0111", "0212"],
    N: ["0200", "0012", "1210"],
    " ": []
  };

  function lettering(word, x, y, w, h, col, weight) {
    const adv = w / word.length;
    pen(col, weight);
    for (let i = 0; i < word.length; i++) {
      const segs = GLYPH[word[i]] || [];
      for (const s of segs) {
        const xx = (n) => x + adv * i + (n === "5" ? 0.5 : +n) * adv * 0.68;
        brush.line(xx(s[0]), y + +s[1] * (h / 2), xx(s[2]), y + +s[3] * (h / 2));
      }
    }
  }

  function plaque(x, y, w, h, str, tw, th, borderCol = BLUE) {
    const p = [
      [x + 12, y], [x + w - 12, y], [x + w, y + h / 2],
      [x + w - 12, y + h], [x + 12, y + h], [x, y + h / 2]
    ];
    shape(p, PAPER, true, 0, borderCol, 0.78);
    pen(borderCol, 0.2);
    brush.line(x + 16, y + 5, x + w - 16, y + 5);
    brush.line(x + 16, y + h - 5, x + w - 16, y + h - 5);
    lettering(str, x + (w - tw) / 2 + 3, y + (h - th) / 2, tw, th, borderCol, 0.85);
  }

  function drawEnvelopeAndUnderStamp() {
    background("#DCDCD7");

    pen("#C8C9C3", 0.12);
    for (let i = 0; i < 620; i++) {
      const x = random(1200);
      const y = random(1200);
      brush.line(x, y, x + random(3, 12), y + random(-1.2, 1.2));
    }

    push();
    translate(855, 790);
    rotate(11);
    shape(teeth(-206, -218, 412, 436, 18, 19), PAPER);
    rectInk(-184, -195, 368, 390, CARMINE);
    pen(PAPER, 0.28);
    for (let j = 0; j < 9; j++) {
      brush.spline(ellipsePts(0, 0, 102 + j * 6, 136 + j * 5, 64).concat([[102 + j * 6, 0]]), 0.4);
    }
    for (let j = -168; j <= 168; j += 8) {
      brush.line(j, 170, j + 8, 184);
      brush.line(j, -184, j + 8, -170);
    }
    lettering("50", 66, 120, 82, 38, PAPER, 1.25);
    pop();
  }

  function drawMainStampBodyAndRoseEngine() {
    const sx = 136, sy = 134, sw = 836, sh = 856;
    const cx = 554, cy = 562;
    const rx = 342, ry = 324;

    const edge = teeth(sx, sy, sw, sh, 34, 35);
    shape(edge.map(([x, y]) => [x + 4, y + 6]), "#C1C1BB");
    shape(edge, PAPER);

    rectInk(168, 168, 772, 788, BLUE);
    rectInk(174, 174, 760, 776, PAPER);
    rectInk(180, 180, 748, 764, CARMINE);
    rectInk(193, 193, 722, 738, PAPER);

    pen(PAPER, 0.2);
    for (let x = 183; x < 922; x += 7) {
      brush.line(x, 182, x + 5, 191);
      brush.line(x, 933, x + 5, 942);
    }
    for (let y = 196; y < 928; y += 7) {
      brush.line(182, y, 191, y + 5);
      brush.line(917, y, 926, y + 5);
    }

    // Hypnotic rose-engine wavy guilloché corner filigree surrounding central oval
    for (let y = 204; y <= 920; y += 6.2) {
      const col = floor(y / 6.2) % 3 === 0 ? CARMINE : BLUE;
      pen(col, 0.2);
      let pts = [];
      for (let x = 200; x <= 908; x += 8) {
        const yy = y + 3.2 * S((x - 196) * 0.055 + y * 0.075);
        if (((x - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2 > 1.0) {
          pts.push([x, yy]);
        } else {
          if (pts.length > 1) brush.spline(pts, 0.45);
          pts = [];
        }
      }
      if (pts.length > 1) brush.spline(pts, 0.45);
    }

    pen(BLUE, 0.9);
    brush.spline(ellipsePts(cx, cy, rx, ry, 96).concat([[cx + rx, cy]]), 0.4);
    pen(CARMINE, 0.35);
    brush.spline(ellipsePts(cx, cy, rx - 6, ry - 6, 96).concat([[cx + rx - 6, cy]]), 0.4);
    pen(BLUE, 0.48);
    brush.spline(ellipsePts(cx, cy, rx - 12, ry - 12, 96).concat([[cx + rx - 12, cy]]), 0.4);

    pen(BLUE, 0.2);
    for (let i = 0; i < 180; i++) {
      const a = (i * PI2) / 180;
      brush.line(
        cx + (rx - 10) * C(a), cy + (ry - 10) * S(a),
        cx + (rx - 4) * C(a + 0.01), cy + (ry - 4) * S(a + 0.01)
      );
    }
  }

  function drawJar(jx, jy, jw, jh, treatKind) {
    // Classic clear cylindrical Malaysian festive cookie jar packed BRIMMING FULL!
    const halfW = jw / 2;
    const topY = jy - jh;
    const lidH = 34;

    // Warm paper-tinted glass cylinder body
    shape(
      [
        [jx - halfW, topY + lidH],
        [jx + halfW, topY + lidH],
        [jx + halfW, jy - 8],
        [jx + halfW - 10, jy],
        [jx - halfW + 10, jy],
        [jx - halfW, jy - 8]
      ],
      "#FBF5E2",
      false,
      0.1
    );

    if (treatKind === "murukku") {
      // Brimming overlapping organic coils of crunchy golden-spiced Murukku!
      const coils = [
        [jx - 26, jy - 24, 24], [jx + 22, jy - 26, 25], [jx - 2, jy - 44, 24],
        [jx - 28, jy - 68, 25], [jx + 26, jy - 70, 24], [jx + 2, jy - 90, 24],
        [jx - 24, jy - 114, 24], [jx + 24, jy - 116, 25], [jx - 2, jy - 138, 24],
        [jx - 25, jy - 160, 23], [jx + 23, jy - 162, 23], [jx, jy - 178, 22]
      ];
      for (const [mx, my, mr] of coils) {
        shape(ellipsePts(mx, my, mr, mr * 0.9, 24), "#EAB444", true, 0.3, UMBER, 0.42);
        pen(UMBER, 0.44);
        const sPts = [];
        for (let k = 0; k <= 24; k++) {
          const t = k / 24;
          const a = t * 880;
          const r = 3 + t * (mr - 3);
          sPts.push([mx + r * cos(a), my + r * 0.9 * sin(a)]);
        }
        brush.spline(sPts, 0.5);
      }
    } else if (treatKind === "tart") {
      // Packed brimming full with golden buttery Tart Nenas (pineapple tarts) & amber jam jewels!
      for (let row = 0; row < 6; row++) {
        const y = jy - 22 - row * 33;
        const cols = row % 2 === 0 ? [-38, 0, 38] : [-20, 20];
        for (const ox of cols) {
          const tx = jx + ox + random(-3, 3);
          const ty = y + random(-2, 2);
          shape(ellipsePts(tx, ty, 22, 15, 22), "#F2CC66", true, 0.3, UMBER, 0.45);
          shape(ellipsePts(tx, ty - 2, 11, 7.5, 18), "#C86418", true, 0.3, BLUE, 0.32);
          pen(PAPER, 0.28);
          brush.line(tx - 6, ty - 6, tx + 6, ty + 2);
          brush.line(tx + 6, ty - 6, tx - 6, ty + 2);
        }
      }
    } else if (treatKind === "kapit") {
      // Tightly stacked overlapping fans of crispy folded triangular Kuih Kapit (Love Letters)!
      for (let row = 0; row < 6; row++) {
        const y = jy - 18 - row * 33;
        for (let col = -1; col <= 1; col++) {
          const kx = jx + col * 28 + (row % 2 === 0 ? -4 : 6);
          const flip = (row + col) % 2 === 0 ? 1 : -1;
          const tri = [
            [kx - 28 * flip, y + 13],
            [kx + 28 * flip, y + 13],
            [kx + 5 * flip, y - 27]
          ];
          shape(tri, (row + col) % 2 === 0 ? "#EBBF6E" : "#DFAA54", true, 0.14, UMBER, 0.46);
          pen(UMBER, 0.24);
          brush.line(kx - 14 * flip, y + 11, kx + 4 * flip, y - 14);
          brush.line(kx + 12 * flip, y + 11, kx - 4 * flip, y - 14);
          brush.line(kx - 18 * flip, y + 1, kx + 18 * flip, y + 1);
        }
      }
    } else if (treatKind === "bangkit") {
      // Brimming mix of floral snowy-white Kuih Bangkit & glossy chocolate Almond London!
      for (let row = 0; row < 6; row++) {
        const y = jy - 22 - row * 31;
        const cols = row % 2 === 0 ? [-34, 0, 34] : [-18, 18];
        for (let ci = 0; ci < cols.length; ci++) {
          const bx = jx + cols[ci] + random(-3, 3);
          const by = y + random(-2, 2);
          const isAlmond = (row + ci) % 2 === 0;
          if (isAlmond) {
            shape(ellipsePts(bx, by, 18, 13, 20), "#6B3820", true, 0.3, BLUE, 0.42);
            pen("#F0D9B0", 0.3);
            brush.line(bx - 8, by - 4, bx + 7, by - 2);
            brush.line(bx - 6, by + 2, bx + 8, by + 3);
          } else {
            shape(ellipsePts(bx, by, 17, 15, 20), "#F6F0E4", true, 0.3, BLUE, 0.42);
            shape(ellipsePts(bx, by, 4.2, 4.2, 12), CARMINE, false);
          }
        }
      }
    }

    // Crisp engraved clear glass cylinder walls, shoulder curve & burin glass reflections
    pen(BLUE, 0.8);
    brush.line(jx - halfW, topY + lidH + 8, jx - halfW, jy - 8);
    brush.line(jx + halfW, topY + lidH + 8, jx + halfW, jy - 8);
    brush.spline([[jx - halfW, jy - 8], [jx - halfW + 10, jy], [jx + halfW - 10, jy], [jx + halfW, jy - 8]], 0.3);
    brush.spline([[jx - halfW, topY + lidH + 8], [jx - halfW + 10, topY + lidH], [jx + halfW - 10, topY + lidH], [jx + halfW, topY + lidH + 8]], 0.25);

    // Cylindrical glass shading & crisp white vertical gleam line
    pen(BLUE, 0.24);
    for (let y = topY + lidH + 14; y < jy - 10; y += 6) {
      brush.line(jx - halfW + 3, y, jx - halfW + 10, y);
      brush.line(jx + halfW - 10, y, jx + halfW - 3, y);
    }
    pen(PAPER, 0.9);
    brush.line(jx - halfW + 13, topY + lidH + 16, jx - halfW + 13, jy - 16);

    // ICONIC BRIGHT SCARLET SCREW-ON PLASTIC LID with molded vertical grip ribs!
    const lidW = jw + 8;
    const lidPts = [
      [jx - lidW / 2, topY + 5],
      [jx - lidW / 2 + 6, topY],
      [jx + lidW / 2 - 6, topY],
      [jx + lidW / 2, topY + 5],
      [jx + lidW / 2, topY + lidH],
      [jx - lidW / 2, topY + lidH]
    ];
    shape(lidPts, CARMINE, true, 0.08, BLUE, 0.72);

    pen(PAPER, 0.28);
    for (let rx = jx - lidW / 2 + 7; rx <= jx + lidW / 2 - 7; rx += 7.5) {
      brush.line(rx, topY + 5, rx, topY + lidH - 4);
    }
    pen(BLUE, 0.36);
    brush.line(jx - lidW / 2, topY + lidH - 5, jx + lidW / 2, topY + lidH - 5);
  }

  function drawCentralKuihTableEngraving() {
    const cx = 554, cy = 562;

    // 1. Sunlit living-room sheer curtain drapery engraved with gentle burin pleats
    pen(BLUE, 0.16);
    for (let x = 258; x <= 850; x += 13) {
      const dx = (x - cx) / 326;
      if (Math.abs(dx) >= 0.96) continue;
      const span = 308 * Math.sqrt(1 - dx * dx);
      const yTop = cy - span + 8;
      const yBot = Math.min(cy + span - 8, 682);
      if (yBot > yTop) brush.line(x, yTop, x + 5 * S(x * 0.05), yBot);
    }

    // Subtle engraved glass carafe of Sirap Bandung peeking softly behind the center jars!
    shape([[518, 340], [588, 340], [596, 465], [510, 465]], "#F7DDE4", true, 0.12, BLUE, 0.42);
    shape([[528, 326], [578, 326], [582, 342], [524, 342]], PAPER, true, 0.08, BLUE, 0.45);
    pen(CARMINE, 0.22);
    for (let y = 374; y < 448; y += 7) brush.line(518, y, 588, y);

    // 2. Teak coffee tabletop & rich scalloped embroidered white lace runner!
    const tableY = 678;
    shape([[252, tableY], [856, tableY], [826, 738], [282, 738]], "#EFE4CC", true, 0.05, BLUE, 0.55);

    const lace = [[272, tableY + 4], [836, tableY + 4]];
    for (let x = 824; x >= 284; x -= 24) {
      lace.push([x, tableY + 78 + 11 * Math.abs(S(x * 0.08))]);
    }
    shape(lace, PAPER, true, 0.25, BLUE, 0.58);

    // Intaglio floral eyelet embroidery along scalloped lace runner
    pen(BLUE, 0.24);
    for (let x = 296; x <= 812; x += 26) {
      brush.circle(x, tableY + 46, 5.5, 0.2);
      brush.line(x - 10, tableY + 26, x, tableY + 15);
      brush.line(x, tableY + 15, x + 10, tableY + 26);
      brush.line(x - 10, tableY + 62, x, tableY + 72);
      brush.line(x, tableY + 72, x + 10, tableY + 62);
    }

    // 3. FOUR ICONIC RED-LID KUIH JARS PACKED BRIMMING FULL!
    drawJar(350, 686, 118, 226, "murukku");
    drawJar(756, 686, 118, 224, "bangkit");
    drawJar(484, 704, 132, 248, "tart");
    drawJar(624, 704, 130, 244, "kapit");

    // 4. Crisp emerald-green Duit Raya packet & scarlet Ang Pow resting on lace runner
    const duitPts = [[362, 738], [462, 728], [472, 782], [372, 792]];
    shape(duitPts, GREEN_TINT, true, 0.04, BLUE, 0.65);
    pen(PAPER, 0.38);
    brush.line(372, 746, 454, 738);
    brush.line(416, 750, 428, 760);
    brush.line(428, 760, 416, 770);
    brush.line(416, 770, 404, 760);
    brush.line(404, 760, 416, 750);

    const angPts = [[640, 728], [740, 738], [730, 792], [630, 782]];
    shape(angPts, CARMINE, true, 0.04, BLUE, 0.65);
    pen(GOLD_TINT, 0.55);
    brush.circle(685, 760, 14, 0.2);
    brush.line(676, 760, 694, 760);
    brush.line(685, 751, 685, 769);
  }

  function drawStampPlaquesAndCancellation() {
    plaque(376, 204, 356, 56, "MALAYSIA", 262, 29, BLUE);
    plaque(448, 860, 212, 58, "60 SEN", 142, 30, CARMINE);

    for (const fx of [404, 704]) {
      shape(ellipsePts(fx, 889, 20, 20, 32), BLUE);
      pen(PAPER, 0.34);
      for (let k = 0; k < 6; k++) {
        const a = (k * PI2) / 6;
        brush.spline(
          [
            [fx + 3 * C(a), 889 + 3 * S(a)],
            [fx + 12 * C(a + 0.22), 889 + 12 * S(a + 0.22)],
            [fx + 16 * C(a), 889 + 16 * S(a)],
            [fx + 4 * C(a - 0.2), 889 + 4 * S(a - 0.2)]
          ],
          0.45
        );
      }
    }

    push();
    translate(790, 245);
    rotate(-12);
    pen("#343434", 0.62); brush.arc(0, 20, 56, 12, 342);
    pen("#343434", 0.36); brush.arc(0, 20, 42, 24, 325);
    brush.line(-38, 12, 38, 12);
    brush.line(-38, 28, 38, 28);

    for (let j = 0; j < 4; j++) {
      pen("#343434", 0.62 + random(0.15));
      let pts = [];
      for (let x = 66; x < 430; x += 5) {
        if ((x + 17 * j) % 98 < 7) {
          if (pts.length > 1) brush.spline(pts, 0.45);
          pts = [];
          continue;
        }
        pts.push([x, j * 14 + 8.5 * S(x * 0.044) + 0.6 * S(x * 0.3 + j)]);
      }
      if (pts.length > 1) brush.spline(pts, 0.45);
    }
    pop();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(8808);
    noiseSeed(8808);

    drawEnvelopeAndUnderStamp();
    drawMainStampBodyAndRoseEngine();
    drawCentralKuihTableEngraving();
    drawStampPlaquesAndCancellation();

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
