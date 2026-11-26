(function () {
  // Scene 023: Lawan Pemadam Flag Eraser Battles (Lawan Pemadam Bendera)
  // Style: Twin-Stamp Intaglio Flag Print (inspired by BrushArena ref 016.js)

  const PRUSSIAN = "#052E6E";
  const CARMINE = "#BA0C38";
  const FLAG_RED = "#CC2E36";
  const FLAG_GOLD = "#E8B72A";
  const WOOD_WARM = "#B8824A";
  const CANCEL_BLACK = "#16181D";
  const PAPER_WHITE = "#FCF9F0";
  const PAPER_CREAM = "#F4EFE1";
  const ENV_GREY = "#DFE3E9";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);

    brush.add("burin", {
      type: "default",
      weight: 0.42,
      scatter: 0.09,
      sharpness: 0.72,
      grain: 26,
      opacity: 235,
      spacing: 0.25,
      pressure: [0.85, 1.0, 0.85],
      noise: 0.22
    });

    brush.add("cancelInk", {
      type: "default",
      weight: 1.2,
      scatter: 0.24,
      sharpness: 0.42,
      grain: 52,
      opacity: 215,
      spacing: 0.32,
      pressure: [0.85, 1.05, 0.8],
      noise: 0.55
    });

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

  // Vector engraved Roman serif glyphs (zero p5 text() calls!)
  const GLYPHS = {
    A: [[[0, 1], [0.5, 0], [1, 1]], [[0.2, 0.66], [0.8, 0.66]]],
    B: [[[0.1, 0], [0.1, 1]], [[0.1, 0], [0.7, 0], [0.9, 0.18], [0.84, 0.44], [0.6, 0.5], [0.1, 0.5]], [[0.6, 0.5], [0.92, 0.58], [0.94, 0.86], [0.7, 1], [0.1, 1]]],
    D: [[[0.12, 0], [0.12, 1]], [[0.12, 0], [0.64, 0], [0.94, 0.24], [0.94, 0.76], [0.64, 1], [0.12, 1]]],
    E: [[[0.12, 0], [0.12, 1]], [[0.12, 0], [0.92, 0]], [[0.12, 0.5], [0.74, 0.5]], [[0.12, 1], [0.94, 1]]],
    H: [[[0.12, 0], [0.12, 1]], [[0.88, 0], [0.88, 1]], [[0.12, 0.5], [0.88, 0.5]]],
    I: [[[0.5, 0], [0.5, 1]], [[0.24, 0], [0.76, 0]], [[0.24, 1], [0.76, 1]]],
    K: [[[0.14, 0], [0.14, 1]], [[0.9, 0], [0.16, 0.52], [0.92, 1]]],
    L: [[[0.14, 0], [0.14, 1], [0.92, 1]]],
    M: [[[0.08, 1], [0.12, 0], [0.5, 0.64], [0.88, 0], [0.92, 1]]],
    N: [[[0.12, 1], [0.12, 0], [0.88, 1], [0.88, 0]]],
    O: [[[0.5, 0], [0.86, 0.14], [0.96, 0.5], [0.86, 0.86], [0.5, 1], [0.14, 0.86], [0.04, 0.5], [0.14, 0.14], [0.5, 0]]],
    P: [[[0.14, 0], [0.14, 1]], [[0.14, 0], [0.74, 0], [0.94, 0.18], [0.94, 0.4], [0.72, 0.55], [0.14, 0.55]]],
    R: [[[0.14, 0], [0.14, 1]], [[0.14, 0], [0.74, 0], [0.92, 0.18], [0.92, 0.38], [0.7, 0.53], [0.14, 0.53]], [[0.56, 0.53], [0.95, 1]]],
    S: [[[0.9, 0.16], [0.68, 0], [0.28, 0], [0.1, 0.18], [0.14, 0.38], [0.5, 0.5], [0.86, 0.62], [0.92, 0.84], [0.68, 1], [0.26, 1], [0.08, 0.84]]],
    T: [[[0.5, 0], [0.5, 1]], [[0.06, 0], [0.94, 0]]],
    W: [[[0.04, 0], [0.24, 1], [0.5, 0.38], [0.76, 1], [0.96, 0]]],
    Y: [[[0.08, 0], [0.5, 0.5], [0.92, 0]], [[0.5, 0.5], [0.5, 1]]],
    "0": [[[0.5, 0], [0.85, 0.16], [0.92, 0.5], [0.85, 0.84], [0.5, 1], [0.15, 0.84], [0.08, 0.5], [0.15, 0.16], [0.5, 0]]],
    "1": [[[0.26, 0.2], [0.54, 0], [0.54, 1]], [[0.26, 1], [0.82, 1]]],
    "2": [[[0.12, 0.24], [0.3, 0.04], [0.66, 0], [0.88, 0.18], [0.86, 0.38], [0.58, 0.6], [0.1, 1], [0.94, 1]]],
    "5": [[[0.88, 0], [0.2, 0], [0.14, 0.44], [0.56, 0.38], [0.88, 0.54], [0.92, 0.78], [0.68, 1], [0.26, 1], [0.1, 0.86]]],
    "8": [[[0.5, 0.48], [0.18, 0.34], [0.18, 0.14], [0.5, 0], [0.82, 0.14], [0.82, 0.34], [0.5, 0.48], [0.14, 0.66], [0.16, 0.88], [0.5, 1], [0.84, 0.88], [0.86, 0.66], [0.5, 0.48]]],
    "9": [[[0.86, 0.34], [0.58, 0.54], [0.22, 0.46], [0.12, 0.24], [0.34, 0.02], [0.68, 0.02], [0.88, 0.24], [0.88, 0.72], [0.62, 1], [0.22, 0.96]]],
    ":": [[[0.45, 0.28], [0.55, 0.28], [0.55, 0.38], [0.45, 0.38]], [[0.45, 0.68], [0.55, 0.68], [0.55, 0.78], [0.45, 0.78]]],
    "·": [[[0.45, 0.45], [0.55, 0.45], [0.55, 0.55], [0.45, 0.55]]],
    " ": []
  };

  function drawEngravedText(str, cx, cy, charW, charH, spacing, col, weight) {
    const n = str.length;
    const totalW = n * charW + (n - 1) * spacing;
    const startX = cx - totalW / 2;
    const topY = cy - charH / 2;

    for (let i = 0; i < n; i++) {
      const strokes = GLYPHS[str[i].toUpperCase()] || [];
      const gx = startX + i * (charW + spacing);
      for (let pass = 0; pass < 2; pass++) {
        const ox = pass * 1.1;
        resetBrush();
        brush.set("rotring", col, pass === 0 ? weight : weight * 0.6);
        for (const st of strokes) {
          if (st.length < 2) continue;
          const pts = st.map(([nx, ny]) => [gx + nx * charW + ox, topY + ny * charH]);
          if (pts.length === 2) brush.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
          else brush.spline(pts, 0.22);
        }
      }
    }
    resetBrush();
  }

  function makePerforatedVertices(w, h, toothPitch, notchR) {
    const pts = [];
    const hw = w / 2, hh = h / 2;
    const pad = toothPitch * 0.55;
    const nx = Math.max(4, Math.round((w - 2 * pad) / toothPitch));
    const ny = Math.max(4, Math.round((h - 2 * pad) / toothPitch));
    const stepX = (w - 2 * pad) / nx;
    const stepY = (h - 2 * pad) / ny;

    pts.push([-hw + 4, -hh]);
    for (let i = 0; i < nx; i++) {
      const cx = -hw + pad + (i + 0.5) * stepX;
      for (let a = 0; a <= 180; a += 36) pts.push([cx - notchR * cos(a), -hh + notchR * sin(a)]);
    }
    pts.push([hw - 4, -hh], [hw, -hh + 4]);
    for (let i = 0; i < ny; i++) {
      const cy = -hh + pad + (i + 0.5) * stepY;
      for (let a = 0; a <= 180; a += 36) pts.push([hw - notchR * sin(a), cy - notchR * cos(a)]);
    }
    pts.push([hw, hh - 4], [hw - 4, hh]);
    for (let i = nx - 1; i >= 0; i--) {
      const cx = -hw + pad + (i + 0.5) * stepX;
      for (let a = 0; a <= 180; a += 36) pts.push([cx + notchR * cos(a), hh - notchR * sin(a)]);
    }
    pts.push([-hw + 4, hh], [-hw, hh - 4]);
    for (let i = ny - 1; i >= 0; i--) {
      const cy = -hh + pad + (i + 0.5) * stepY;
      for (let a = 0; a <= 180; a += 36) pts.push([-hw + notchR * sin(a), cy + notchR * cos(a)]);
    }
    pts.push([-hw, -hh + 4]);
    return pts;
  }

  function drawPoly(pts) {
    brush.beginShape(0);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(CLOSE);
  }

  function drawEnvelopeGround() {
    resetBrush();
    brush.fill("#D1D7E0", 58);
    brush.fillBleed(0.4, "out");
    brush.fillTexture(0.32, 0.1);
    brush.rect(60, 70, 520, 470);
    brush.rect(660, 680, 500, 500);
    brush.fill("#EFF2F7", 65);
    brush.rect(630, 30, 530, 480);
    brush.rect(40, 640, 490, 520);
    resetBrush();

    // Laid-paper fiber grain
    brush.set("2H", "#C4CBD6", 0.38);
    for (let i = 0; i < 72; i++) {
      const x = random(25, 1175), y = random(25, 1175), len = random(35, 115);
      const a = random([-14, 18, 76]);
      brush.line(x, y, x + cos(a) * len, y + sin(a) * len);
    }

    // Diagonal envelope flap crease upper-left
    brush.set("2H", "#BDC5D1", 0.65);
    brush.line(0, 310, 340, 0);
    brush.set("2H", "#F4F6FA", 0.55);
    brush.line(0, 315, 345, 0);
    resetBrush();
  }

  function drawStampBase(w, h, toothPitch, notchR) {
    const pts = makePerforatedVertices(w, h, toothPitch, notchR);
    // Layered cast shadow onto envelope
    for (const [ox, oy, alpha] of [[14, 16, 34], [9, 11, 56], [4, 5, 82]]) {
      push();
      translate(ox, oy);
      resetBrush();
      brush.wash("#949DAC", alpha);
      drawPoly(pts);
      pop();
    }
    resetBrush();
    brush.set("2H", "#CCC6B8", 0.36);
    brush.wash(PAPER_WHITE, 255);
    drawPoly(pts);
    resetBrush();

    brush.fill(PAPER_CREAM, 38);
    brush.fillBleed(0.14, "in");
    brush.rect(-w * 0.44, -h * 0.44, w * 0.88, h * 0.88);
    resetBrush();
  }

  function drawCarmineRivalStamp() {
    push();
    translate(285, 818);
    rotate(-14);

    const w = 446, h = 516;
    drawStampBase(w, h, 30, 8.5);

    const pw = 362, ph = 432;
    resetBrush();
    brush.set("rotring", CARMINE, 0.55);
    brush.rect(-pw / 2, -ph / 2, pw, ph);
    brush.set("burin", CARMINE, 0.78);
    brush.rect(-pw / 2 + 8, -ph / 2 + 8, pw - 16, ph - 16);
    brush.set("rotring", CARMINE, 0.38);
    brush.rect(-pw / 2 + 15, -ph / 2 + 15, pw - 30, ph - 30);

    // Hatched carmine border band
    resetBrush();
    brush.hatchStyle("rotring", CARMINE, 0.32);
    brush.hatch(4.5, 45, { rand: 0.04 });
    brush.rect(-pw / 2 + 15, -ph / 2 + 15, 34, ph - 30);
    brush.rect(pw / 2 - 49, -ph / 2 + 15, 34, ph - 30);
    brush.rect(-pw / 2 + 49, -ph / 2 + 15, pw - 98, 34);
    brush.rect(-pw / 2 + 49, ph / 2 - 49, pw - 98, 34);
    resetBrush();

    // Inner rival-flag vignette (engraved Rising Sun / St George stripes peeking out!)
    const vx = -pw / 2 + 54, vy = -ph / 2 + 54, vw = pw - 108, vh = ph - 108;
    brush.set("rotring", CARMINE, 0.5);
    brush.rect(vx, vy, vw, vh);
    brush.set("rotring", CARMINE, 0.28);
    for (let y = vy + 6; y < vy + vh - 4; y += 5.5) brush.line(vx + 3, y, vx + vw - 3, y);
    // Carmine sun disc on rival flag eraser
    resetBrush();
    brush.wash(CARMINE, 232);
    brush.circle(-58, 12, 42);
    resetBrush();
    brush.set("burin", PAPER_WHITE, 0.55);
    for (let dy = -34; dy <= 34; dy += 6.5) {
      const span = sqrt(Math.max(0, 39 * 39 - dy * dy));
      if (span > 4) brush.line(-58 - span, 12 + dy, -58 + span, 12 + dy);
    }
    resetBrush();

    // Corner value medallions ("20")
    for (const [cx, cy] of [[-pw / 2 + 34, -ph / 2 + 34], [-pw / 2 + 34, ph / 2 - 34]]) {
      resetBrush();
      brush.wash(PAPER_WHITE, 255);
      brush.circle(cx, cy, 28);
      resetBrush();
      brush.set("burin", CARMINE, 0.62);
      brush.circle(cx, cy, 28, 0.04);
      brush.set("rotring", CARMINE, 0.36);
      brush.circle(cx, cy, 23, 0.03);
      drawEngravedText("20", cx, cy + 1, 12, 18, 3, CARMINE, 0.62);
    }

    // Vertical left border label
    push();
    translate(-pw / 2 + 32, 0);
    rotate(-90);
    resetBrush();
    brush.wash(PAPER_WHITE, 255);
    brush.rect(-78, -14, 156, 28);
    resetBrush();
    brush.set("rotring", CARMINE, 0.44);
    brush.rect(-78, -14, 156, 28);
    drawEngravedText("SEKOLAH", 0, 0, 11, 14, 4, CARMINE, 0.45);
    pop();

    pop();
  }

  function drawGuillocheRosette(cx, cy, r, col) {
    resetBrush();
    brush.wash(PAPER_WHITE, 255);
    brush.circle(cx, cy, r);
    resetBrush();
    brush.hatchStyle("rotring", col, 0.28);
    brush.hatch(4.4, 45, { rand: 0.02 });
    brush.circle(cx, cy, r - 2);
    brush.hatch(4.4, -45, { rand: 0.02 });
    brush.circle(cx, cy, r - 2);
    resetBrush();

    brush.set("burin", col, 0.58);
    brush.circle(cx, cy, r, 0.03);
    brush.set("rotring", col, 0.36);
    brush.circle(cx, cy, r - 5, 0.02);
    for (let a = 0; a < 360; a += 45) {
      const px = cx + cos(a) * r * 0.56, py = cy + sin(a) * r * 0.56;
      const nx = -sin(a) * r * 0.22, ny = cos(a) * r * 0.22;
      brush.spline([[cx, cy], [cx + cos(a) * r * 0.32 + nx, cy + sin(a) * r * 0.32 + ny], [px, py]], 0.5);
      brush.spline([[cx, cy], [cx + cos(a) * r * 0.32 - nx, cy + sin(a) * r * 0.32 - ny], [px, py]], 0.5);
    }
    resetBrush();
    brush.wash(PAPER_WHITE, 255);
    brush.circle(cx, cy, 5.5);
    resetBrush();
    brush.set("burin", col, 0.5);
    brush.circle(cx, cy, 5.5);
    resetBrush();
  }

  function drawValueCartouche(cx, cy, valStr) {
    const rx = 56, ry = 42;
    const oval = (a0, b0) => {
      const pts = [];
      for (let a = 0; a < 360; a += 15) pts.push([cx + cos(a) * a0, cy + sin(a) * b0]);
      return pts;
    };
    resetBrush();
    brush.hatchStyle("rotring", PRUSSIAN, 0.34);
    brush.hatch(4.4, 45, { rand: 0.02 });
    brush.rect(cx - rx - 8, cy - ry - 8, rx * 2 + 16, ry * 2 + 16);
    brush.hatch(4.4, -45, { rand: 0.02 });
    brush.rect(cx - rx - 8, cy - ry - 8, rx * 2 + 16, ry * 2 + 16);
    resetBrush();

    brush.wash(PAPER_WHITE, 255);
    drawPoly(oval(rx, ry));
    resetBrush();

    brush.set("burin", PRUSSIAN, 0.78);
    drawPoly(oval(rx, ry));
    brush.set("rotring", PRUSSIAN, 0.42);
    drawPoly(oval(rx - 7, ry - 6));

    brush.set("rotring", PRUSSIAN, 0.24);
    for (let y = cy - ry + 11; y <= cy + ry - 11; y += 5.2) {
      const t = (y - cy) / (ry - 8);
      const hs = (rx - 9) * sqrt(Math.max(0, 1 - t * t));
      brush.line(cx - hs, y, cx + hs, y);
    }
    resetBrush();
    brush.wash(PAPER_WHITE, 232);
    brush.rect(cx - 34, cy - 22, 68, 44);
    resetBrush();
    drawEngravedText(valStr, cx, cy + 1, 22, 32, 8, PRUSSIAN, 0.85);
  }

  function drawStar14(cx, cy, rOuter, rInner, col) {
    const pts = [];
    for (let i = 0; i < 28; i++) {
      const a = i * (360 / 28) - 90;
      const r = i % 2 === 0 ? rOuter : rInner;
      pts.push([cx + cos(a) * r, cy + sin(a) * r]);
    }
    resetBrush();
    brush.wash(col, 255);
    drawPoly(pts);
    resetBrush();
  }

  function drawEraser3D(cx, cy, rotDeg, w, h, thick, isMalaysia) {
    push();
    translate(cx, cy);
    rotate(rotDeg);

    const hw = w / 2, hh = h / 2;

    // 3D rubber side thickness faces (lower-right bevel showing chunky eraser slab!)
    const dx = 12, dy = thick;
    const rightSide = [[hw, -hh], [hw + dx, -hh + dy], [hw + dx, hh + dy], [hw, hh]];
    const botSide = [[-hw, hh], [hw, hh], [hw + dx, hh + dy], [-hw + dx, hh + dy]];

    resetBrush();
    brush.wash("#E9E2D0", 255);
    drawPoly(botSide);
    brush.wash("#D5CCB8", 255);
    drawPoly(rightSide);
    resetBrush();

    // Engraved parallel shading lines along rubber side thickness
    brush.hatchStyle("rotring", PRUSSIAN, 0.36);
    brush.hatch(3.6, 82, { rand: 0.03 });
    drawPoly(botSide);
    brush.hatch(3.2, 20, { rand: 0.03 });
    drawPoly(rightSide);
    resetBrush();

    // Top paper-sleeve / printed flag face!
    resetBrush();
    brush.wash(PAPER_WHITE, 255);
    brush.rect(-hw, -hh, w, h);
    resetBrush();

    // Slight cream sleeve margin around flag artwork (like authentic Malaysian kedai buku flag erasers!)
    const pad = 8;
    const fx = -hw + pad, fy = -hh + pad, fw = w - pad * 2, fh = h - pad * 2;

    if (isMalaysia) {
      // Iconic Jalur Gemilang — 14 crisp alternating crimson & cream stripes!
      const nStripes = 14;
      const sh = fh / nStripes;
      for (let i = 0; i < nStripes; i++) {
        if (i % 2 === 0) {
          resetBrush();
          brush.wash(FLAG_RED, 235);
          brush.rect(fx, fy + i * sh, fw, sh);
          // Engraved horizontal intaglio texture inside red stripes
          brush.set("rotring", "#7D1422", 0.25);
          brush.line(fx, fy + (i + 0.5) * sh, fx + fw, fy + (i + 0.5) * sh);
          resetBrush();
        }
      }
      // Deep Prussian-blue canton (upper-left, 8 stripes high)
      const cw = fw * 0.48, ch = sh * 8;
      resetBrush();
      brush.wash(PRUSSIAN, 248);
      brush.rect(fx, fy, cw, ch);
      // Engraved blue hatching inside canton
      brush.set("rotring", "#031C47", 0.28);
      for (let y = fy + 4; y < fy + ch - 2; y += 4.5) brush.line(fx + 2, y, fx + cw - 2, y);
      resetBrush();

      // Golden Crescent Moon & 14-point Federal Star!
      const moonCx = fx + cw * 0.38, moonCy = fy + ch * 0.5;
      resetBrush();
      brush.wash(FLAG_GOLD, 255);
      brush.circle(moonCx, moonCy, ch * 0.33);
      brush.wash(PRUSSIAN, 255);
      brush.circle(moonCx + ch * 0.11, moonCy, ch * 0.27);
      resetBrush();
      drawStar14(fx + cw * 0.67, moonCy, ch * 0.23, ch * 0.1, FLAG_GOLD);
    } else {
      // Rival Brazil-inspired retro flag eraser (emerald diamond & cobalt globe engraved!)
      resetBrush();
      brush.wash("#2E734E", 232);
      brush.rect(fx, fy, fw, fh);
      brush.hatchStyle("rotring", PRUSSIAN, 0.28);
      brush.hatch(4.5, 0, { rand: 0.02 });
      brush.rect(fx, fy, fw, fh);
      resetBrush();
      // Yellow lozenge diamond
      const dia = [[0, fy + 8], [fx + fw - 10, 0], [0, fy + fh - 8], [fx + 10, 0]];
      brush.wash(FLAG_GOLD, 245);
      drawPoly(dia);
      resetBrush();
      // Cobalt center sphere with white equatorial band
      brush.wash(PRUSSIAN, 250);
      brush.circle(0, 0, fh * 0.27);
      resetBrush();
      brush.set("burin", PAPER_WHITE, 0.9);
      brush.spline([[-fh * 0.25, -2], [0, -6], [fh * 0.25, 3]], 0.4);
      resetBrush();
    }

    // Crisp rubber eraser exposed white tip on left end (sleeved flag eraser authenticity!)
    resetBrush();
    brush.wash("#F2EDE0", 255);
    brush.rect(-hw, -hh, 24, h);
    brush.set("rotring", PRUSSIAN, 0.34);
    brush.line(-hw + 24, -hh, -hw + 24, hh);
    resetBrush();

    // Master intaglio burin outlines of 3D eraser
    brush.set("burin", PRUSSIAN, 0.95);
    brush.rect(-hw, -hh, w, h);
    drawPoly(botSide);
    drawPoly(rightSide);
    brush.set("rotring", PRUSSIAN, 0.48);
    brush.rect(fx, fy, fw, fh);
    resetBrush();

    pop();
  }

  function drawMainVignette() {
    // Arched central intaglio vignette: x in [-258..258], y in [-254..242]
    const vx = 258, topY = -254, archY = -92, botY = 242;
    const archPts = [[-vx, botY], [-vx, archY]];
    for (let a = 180; a >= 0; a -= 6) {
      archPts.push([cos(a) * vx, archY - sin(a) * (archY - topY)]);
    }
    archPts.push([vx, botY]);

    // Crosshatched top spandrels
    resetBrush();
    brush.hatchStyle("rotring", PRUSSIAN, 0.34);
    brush.hatch(4.6, 45, { rand: 0.03 });
    brush.rect(-268, -262, 536, 172);
    brush.hatch(4.6, -45, { rand: 0.03 });
    brush.rect(-268, -262, 536, 172);
    resetBrush();

    // Clear arched window
    brush.wash(PAPER_WHITE, 255);
    drawPoly(archPts);
    resetBrush();

    // Parallel engraved sky lines with luminous halo behind the mid-flip Malaysian eraser!
    for (let y = topY + 12; y <= 65; y += 5.2) {
      let xLim = vx - 12;
      if (y < archY) {
        const t = (archY - y) / (archY - topY);
        if (t >= 0.98) continue;
        xLim = (vx - 12) * sqrt(Math.max(0, 1 - t * t));
      }
      resetBrush();
      brush.set("rotring", PRUSSIAN, y < -60 ? 0.28 : 0.34);
      // Leave radiant clean oval halo around flying eraser center (-10, -45)
      let inSeg = false, sX = -xLim;
      for (let x = -xLim; x <= xLim; x += 6) {
        const dHalo = dist((x + 8) * 0.72, y + 48, 0, 0);
        const blocked = dHalo < 118;
        if (!blocked && !inSeg) { inSeg = true; sX = x; }
        else if (blocked && inSeg) {
          inSeg = false;
          if (x - sX > 8) brush.line(sX, y, x - 2, y);
        }
      }
      if (inSeg && xLim - sX > 8) brush.line(sX, y, xLim, y);
    }
    resetBrush();

    // Scratched honey-brown classroom wooden desk plane across lower vignette (y: 44..234)
    const desk = [[-vx + 10, 46], [vx - 10, 46], [vx - 10, botY - 8], [-vx + 10, botY - 8]];
    brush.fill(WOOD_WARM, 62);
    brush.fillBleed(0.08, "in");
    brush.fillTexture(0.35, 0.2);
    drawPoly(desk);
    resetBrush();

    // Perspective desk plank lines, engraved woodgrain & scratched schoolboy doodles
    brush.set("burin", PRUSSIAN, 0.62);
    brush.line(-vx + 10, 46, vx - 10, 46);
    brush.set("rotring", PRUSSIAN, 0.32);
    for (let y = 56; y < botY - 12; y += 7.5) {
      const wob = sin(y * 3.1) * 4;
      brush.spline([[-vx + 12, y], [-70, y + wob], [80, y - wob * 0.7], [vx - 12, y + 2]], 0.4);
    }
    // Diagonal desk perspective plank seam & carved tic-tac-toe doodle
    brush.set("burin", PRUSSIAN, 0.48);
    brush.line(-155, 46, -225, 232);
    brush.line(170, 46, 230, 232);
    // Tiny carved "#" battle score scratches on desk corner
    brush.set("rotring", PRUSSIAN, 0.4);
    brush.line(-205, 165, -172, 165);
    brush.line(-208, 178, -175, 178);
    brush.line(-196, 154, -200, 190);
    brush.line(-184, 154, -188, 190);
    resetBrush();

    // Diagonal classic yellow-and-black 2B classroom pencil resting across lower-left desk!
    push();
    translate(-135, 196);
    rotate(-18);
    resetBrush();
    brush.wash(FLAG_GOLD, 235);
    brush.rect(-110, -8, 195, 16);
    brush.wash(PRUSSIAN, 245);
    brush.rect(-110, -2.5, 195, 5);
    // Sharpened wood cone + graphite tip
    brush.wash("#E8CE9C", 255);
    drawPoly([[85, -8], [116, 0], [85, 8]]);
    brush.wash(PRUSSIAN, 255);
    drawPoly([[106, -3], [118, 0], [106, 3]]);
    resetBrush();
    brush.set("burin", PRUSSIAN, 0.68);
    brush.rect(-110, -8, 195, 16);
    drawPoly([[85, -8], [118, 0], [85, 8]]);
    resetBrush();
    pop();

    // Dark hatched cast shadows beneath both erasers on the desk!
    resetBrush();
    brush.hatchStyle("rotring", PRUSSIAN, 0.42);
    brush.hatch(3.6, -24, { rand: 0.06 });
    brush.circle(46, 146, 76);
    brush.hatch(3.8, 35, { rand: 0.06 });
    brush.circle(-18, 96, 56);
    resetBrush();

    // Rival Brazil flag eraser resting flat on the desk (about to be pinned!)
    drawEraser3D(52, 118, 11, 168, 102, 24, false);

    // Kinetic somersault motion arcs & flying grey rubber shavings!
    resetBrush();
    brush.set("burin", PRUSSIAN, 0.56);
    brush.spline([[-164, 58], [-152, -32], [-108, -108], [-44, -148]], 0.5);
    brush.set("rotring", PRUSSIAN, 0.42);
    brush.spline([[-142, 68], [-128, -16], [-86, -86]], 0.5);
    brush.spline([[118, -112], [156, -56], [164, 18]], 0.5);
    // Little engraved rubber eraser crumbs scattered across desk & air
    brush.set("burin", PRUSSIAN, 0.72);
    const crumbs = [
      [-120, 128], [-92, 142], [-58, 178], [148, 168], [176, 134],
      [126, 62], [-134, -12], [136, -68], [26, 196], [88, 198]
    ];
    for (const [cx, cy] of crumbs) {
      brush.circle(cx, cy, random(2.2, 4.6));
    }
    resetBrush();

    // HERO MID-FLIP MALAYSIAN JALUR GEMILANG FLAG ERASER soaring victoriously!
    drawEraser3D(-14, -46, -24, 214, 126, 28, true);

    // Master arched molding frame drawn crisply on top to mask clean vignette edges
    brush.set("burin", PRUSSIAN, 0.9);
    drawPoly(archPts);
    const innerArch = archPts.map(([x, y]) => [x * 0.966, y < 0 ? y + 8 : y - 8]);
    brush.set("rotring", PRUSSIAN, 0.46);
    drawPoly(innerArch);
    resetBrush();
  }

  function drawMainMalaysiaStamp() {
    push();
    translate(610, 592);
    rotate(-1.4);

    const w = 746, h = 868;
    drawStampBase(w, h, 34, 9.5);

    const pw = 640, ph = 762;
    // Faint intaglio plate-tone tint
    resetBrush();
    brush.fill(PRUSSIAN, 9);
    brush.fillBleed(0.16, "out");
    brush.rect(-pw / 2, -ph / 2, pw, ph);
    resetBrush();

    // Outer triple engraved border
    brush.set("rotring", PRUSSIAN, 0.44);
    brush.rect(-pw / 2, -ph / 2, pw, ph);
    brush.set("burin", PRUSSIAN, 0.95);
    brush.rect(-pw / 2 + 8, -ph / 2 + 8, pw - 16, ph - 16);
    brush.set("rotring", PRUSSIAN, 0.45);
    brush.rect(-pw / 2 + 16, -ph / 2 + 16, pw - 32, ph - 32);

    // Inner panel frame
    const iw = 588, ih = 708;
    brush.set("burin", PRUSSIAN, 0.68);
    brush.rect(-iw / 2, -ih / 2, iw, ih);

    // Side guilloché wave columns
    for (const side of [-1, 1]) {
      brush.set("rotring", PRUSSIAN, 0.34);
      brush.line(side * 276, -252, side * 276, 232);
      brush.line(side * 290, -252, side * 290, 232);
      brush.set("burin", PRUSSIAN, 0.42);
      const pts1 = [], pts2 = [];
      for (let y = -248; y <= 228; y += 8) {
        const dx = sin((y + 248) * 9) * 5.2;
        pts1.push([side * 283 + dx, y]);
        pts2.push([side * 283 - dx, y]);
      }
      brush.spline(pts1, 0.5);
      brush.spline(pts2, 0.5);
    }
    resetBrush();

    // Top corner rosettes
    drawGuillocheRosette(-252, -310, 30, PRUSSIAN);
    drawGuillocheRosette(252, -310, 30, PRUSSIAN);

    // Top Nation Cartouche ("MALAYSIA")
    const cy = -310, cw = 398, ch = 62;
    resetBrush();
    brush.hatchStyle("rotring", PRUSSIAN, 0.34);
    brush.hatch(4.0, 0, { rand: 0.02 });
    brush.rect(-cw / 2 - 14, cy - ch / 2 - 6, cw + 28, ch + 12);
    resetBrush();

    const tablet = [
      [-cw / 2 + 18, cy - ch / 2], [cw / 2 - 18, cy - ch / 2],
      [cw / 2, cy - ch / 2 + 16], [cw / 2, cy + ch / 2 - 16],
      [cw / 2 - 18, cy + ch / 2], [-cw / 2 + 18, cy + ch / 2],
      [-cw / 2, cy + ch / 2 - 16], [-cw / 2, cy - ch / 2 + 16]
    ];
    brush.wash(PAPER_WHITE, 255);
    drawPoly(tablet);
    resetBrush();
    brush.set("rotring", PRUSSIAN, 0.24);
    for (let y = cy - 22; y <= cy + 22; y += 5.5) brush.line(-cw / 2 + 18, y, cw / 2 - 18, y);
    brush.set("burin", PRUSSIAN, 0.74);
    drawPoly(tablet);
    resetBrush();
    brush.wash(PAPER_WHITE, 236);
    brush.rect(-158, cy - 17, 316, 34);
    resetBrush();
    drawEngravedText("MALAYSIA", 0, cy + 1, 22, 30, 12, PRUSSIAN, 0.76);

    // Bottom value cartouches ("50")
    drawValueCartouche(-228, 296, "50");
    drawValueCartouche(228, 296, "50");

    // Bottom ribbon nameplate ("LAWAN PEMADAM")
    const by = 296, bw = 316, bh = 44;
    resetBrush();
    brush.hatchStyle("rotring", PRUSSIAN, 0.34);
    brush.hatch(4.4, 0, { rand: 0.02 });
    brush.rect(-bw / 2 - 12, by - bh / 2 - 8, bw + 24, bh + 16);
    resetBrush();
    brush.wash(PAPER_WHITE, 255);
    brush.rect(-bw / 2, by - bh / 2, bw, bh);
    resetBrush();
    brush.set("burin", PRUSSIAN, 0.68);
    brush.rect(-bw / 2, by - bh / 2, bw, bh);
    brush.set("rotring", PRUSSIAN, 0.38);
    brush.rect(-bw / 2 + 5, by - bh / 2 + 5, bw - 10, bh - 10);
    drawEngravedText("LAWAN PEMADAM", 0, by + 1, 13, 18, 5, PRUSSIAN, 0.54);

    // Central Lawan Pemadam Vignette
    drawMainVignette();

    pop();
  }

  function drawCancellationMark() {
    // Crisp wavy black postmark cancellation sweeping across upper-right stamp teeth!
    const ringCx = 835, ringCy = 232, ringR = 112;
    const drawInkArc = (r, a0, a1) => {
      const pts = [];
      for (let a = a0; a <= a1; a += 7) pts.push([ringCx + cos(a) * r, ringCy + sin(a) * r]);
      brush.spline(pts, 0.5);
    };

    resetBrush();
    brush.set("cancelInk", CANCEL_BLACK, 0.9);
    drawInkArc(ringR, -165, 95);
    drawInkArc(ringR - 22, -160, 88);
    brush.set("cancelInk", CANCEL_BLACK, 0.72);
    brush.line(ringCx - 82, ringCy - 18, ringCx + 80, ringCy - 18);
    brush.line(ringCx - 82, ringCy + 18, ringCx + 80, ringCy + 18);
    resetBrush();

    drawEngravedText("10:15·98", ringCx - 2, ringCy + 1, 12, 18, 5, CANCEL_BLACK, 0.85);

    // Arc text "REHAT" along top ring
    const arcWord = "REHAT";
    for (let i = 0; i < arcWord.length; i++) {
      const a = lerp(-128, -52, i / (arcWord.length - 1));
      push();
      translate(ringCx + cos(a) * (ringR - 11), ringCy + sin(a) * (ringR - 11));
      rotate(a + 90);
      drawEngravedText(arcWord[i], 0, 0, 10, 13, 0, CANCEL_BLACK, 0.72);
      pop();
    }

    // 6 parallel sinusoidal wavy cancellation bars
    for (let b = 0; b < 6; b++) {
      const baseY = 172 + b * 24;
      const pts = [];
      for (let x = 905; x <= 1158; x += 12) {
        pts.push([x, baseY + sin((x - 905) * 3.1 + 15) * 14 + (x - 905) * 0.14]);
      }
      resetBrush();
      brush.set("cancelInk", CANCEL_BLACK, 0.92);
      brush.spline(pts, 0.55);
      if (b % 2 === 0) {
        brush.set("cancelInk", CANCEL_BLACK, 0.42);
        brush.spline(pts.map(([px, py]) => [px + 1.5, py + 2.2]), 0.55);
      }
    }
    resetBrush();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(2309);
    noiseSeed(2309);
    background(ENV_GREY);

    drawEnvelopeGround();
    drawCarmineRivalStamp();
    drawMainMalaysiaStamp();
    drawCancellationMark();

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
