(function () {
  // Scene 035: Smoky Cybercafe LAN Night (Malam LAN di Cybercafe (CC))
  // Style: Windows 95 Bevelled Desktop & Dither (BA #048 inspired)

  const FONT = {
    A: [[0,4,0,1],[0,1,1,0],[1,0,2,1],[2,1,2,4],[0,2,2,2]],
    B: [[0,0,0,4],[0,0,2,0],[2,0,2,2],[0,2,2,2],[2,2,2,4],[0,4,2,4]],
    C: [[2,0,0,0],[0,0,0,4],[0,4,2,4]],
    D: [[0,0,0,4],[0,0,1,0],[1,0,2,1],[2,1,2,3],[2,3,1,4],[1,4,0,4]],
    E: [[2,0,0,0],[0,0,0,4],[0,4,2,4],[0,2,1.6,2]],
    F: [[2,0,0,0],[0,0,0,4],[0,2,1.6,2]],
    G: [[2,0,0,0],[0,0,0,4],[0,4,2,4],[2,4,2,2],[1,2,2,2]],
    H: [[0,0,0,4],[2,0,2,4],[0,2,2,2]],
    I: [[0,0,2,0],[1,0,1,4],[0,4,2,4]],
    J: [[2,0,2,4],[2,4,0,4],[0,4,0,2.5]],
    K: [[0,0,0,4],[2,0,0,2],[0,2,2,4]],
    L: [[0,0,0,4],[0,4,2,4]],
    M: [[0,4,0,0],[0,0,1,2],[1,2,2,0],[2,0,2,4]],
    N: [[0,4,0,0],[0,0,2,4],[2,4,2,0]],
    O: [[0,0,2,0],[2,0,2,4],[2,4,0,4],[0,4,0,0]],
    P: [[0,4,0,0],[0,0,2,0],[2,0,2,2],[2,2,0,2]],
    R: [[0,4,0,0],[0,0,2,0],[2,0,2,2],[2,2,0,2],[0.8,2,2,4]],
    S: [[2,0,0,0],[0,0,0,2],[0,2,2,2],[2,2,2,4],[2,4,0,4]],
    T: [[0,0,2,0],[1,0,1,4]],
    U: [[0,0,0,4],[0,4,2,4],[2,4,2,0]],
    V: [[0,0,1,4],[1,4,2,0]],
    W: [[0,0,0,4],[0,4,1,2],[1,2,2,4],[2,4,2,0]],
    X: [[0,0,2,4],[2,0,0,4]],
    Y: [[0,0,1,2],[2,0,1,2],[1,2,1,4]],
    Z: [[0,0,2,0],[2,0,0,4],[0,4,2,4]],
    "0": [[0,0,2,0],[2,0,2,4],[2,4,0,4],[0,4,0,0]],
    "1": [[1,0,1,4],[0.3,1,1,0],[0,4,2,4]],
    "2": [[0,0,2,0],[2,0,2,2],[2,2,0,2],[0,2,0,4],[0,4,2,4]],
    "4": [[0,0,0,2],[0,2,2,2],[2,0,2,4]],
    "5": [[2,0,0,0],[0,0,0,2],[0,2,2,2],[2,2,2,4],[2,4,0,4]],
    "6": [[2,0,0,0],[0,0,0,4],[0,4,2,4],[2,4,2,2],[2,2,0,2]],
    "8": [[0,0,2,0],[2,0,2,4],[2,4,0,4],[0,4,0,0],[0,2,2,2]],
    ":": [[1,1,1,1.4],[1,3,1,3.4]],
    ".": [[1,3.6,1,4]],
    "_": [[0,4,2,4]],
    "/": [[0,4,2,0]],
    "-": [[0,2,2,2]],
    "[": [[1.6,0,0.4,0],[0.4,0,0.4,4],[0.4,4,1.6,4]],
    "]": [[0.4,0,1.6,0],[1.6,0,1.6,4],[1.6,4,0.4,4]]
  };

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function washRect(x, y, w, h, col, alpha = 255) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, alpha);
    brush.rect(x, y, w, h, "corner");
    brush.noWash();
  }

  function washPoly(pts, col, alpha = 255) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, alpha);
    brush.beginShape(0);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(CLOSE);
    brush.noWash();
  }

  function drawPixelString(str, x, y, col, scale = 3.0, weight = 1.0) {
    brush.noFill();
    brush.noWash();
    brush.set("pen", col, weight);
    let cx = x;
    const up = str.toUpperCase();
    for (let i = 0; i < up.length; i++) {
      const segs = FONT[up[i]];
      if (segs) {
        for (const [x1, y1, x2, y2] of segs) {
          brush.line(cx + x1 * scale, y + y1 * scale, cx + x2 * scale, y + y2 * scale);
        }
      }
      cx += scale * 3.2;
    }
  }

  function drawBevelBox(x, y, w, h, thickness, cTop1, cTop2, cBot1, cBot2, sunken = false) {
    const a1 = sunken ? cBot2 : cTop1, a2 = sunken ? cBot1 : cTop2;
    const b1 = sunken ? cTop2 : cBot1, b2 = sunken ? cTop1 : cBot2;
    brush.noFill();
    brush.noWash();
    for (let i = 0; i < thickness; i++) {
      brush.set("pen", i === 0 ? a1 : a2, 1.0);
      brush.line(x + i, y + i, x + w - i, y + i);
      brush.line(x + i, y + i, x + i, y + h - i);
      brush.set("pen", i === thickness - 1 ? b2 : b1, 1.0);
      brush.line(x + i, y + h - i, x + w - i, y + h - i);
      brush.line(x + w - i, y + i, x + w - i, y + h - i);
    }
  }

  function drawWinButton(x, y, w, h, kind) {
    washRect(x, y, w, h, "#c4c7cc", 255);
    drawBevelBox(x, y, w, h, 2, "#ffffff", "#e2e4e8", "#7e8287", "#2b2d30", false);
    brush.set("pen", "#111111", 1.5);
    const cx = x + w * 0.5, cy = y + h * 0.5;
    if (kind === "close") {
      brush.line(cx - 5, cy - 5, cx + 5, cy + 5);
      brush.line(cx + 5, cy - 5, cx - 5, cy + 5);
    } else if (kind === "max") {
      brush.rect(cx - 6, cy - 6, 12, 10, "corner");
      brush.set("pen", "#111111", 2.1);
      brush.line(cx - 6, cy - 5, cx + 6, cy - 5);
    } else {
      brush.line(cx - 6, cy + 4, cx + 3, cy + 4);
    }
  }

  function quant(v, step) {
    return Math.round(v / step) * step;
  }

  function drawSteppedLine(x1, y1, x2, y2, col, weight = 1.2, step = 6) {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const n = Math.max(2, Math.floor(dist / step));
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const qx = quant(lerp(x1, x2, t), step);
      const qy = quant(lerp(y1, y2, t), step);
      if (pts.length === 0) pts.push([qx, qy]);
      else {
        const prev = pts[pts.length - 1];
        if (prev[0] !== qx || prev[1] !== qy) {
          pts.push([qx, prev[1]]);
          pts.push([qx, qy]);
        }
      }
    }
    brush.noFill();
    brush.noWash();
    brush.set("pen", col, weight);
    for (let i = 0; i < pts.length - 1; i++) {
      brush.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
    }
  }

  function drawSteppedPoly(verts, fillCol, outlineCol, ditherCol, step = 6) {
    const qVerts = verts.map(([x, y]) => [quant(x, step), quant(y, step)]);
    if (fillCol) washPoly(qVerts, fillCol, 255);
    if (ditherCol) {
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const [x, y] of qVerts) {
        if (x < minX) minX = x; if (x > maxX) maxX = x;
        if (y < minY) minY = y; if (y > maxY) maxY = y;
      }
      brush.noFill();
      brush.noWash();
      brush.set("spray", ditherCol, 2.5);
      for (let sy = minY + 8; sy < maxY - 6; sy += 16) {
        brush.line(minX + 10, sy, maxX - 10, sy);
      }
    }
    if (outlineCol) {
      for (let i = 0; i < qVerts.length; i++) {
        const a = qVerts[i], b = qVerts[(i + 1) % qVerts.length];
        drawSteppedLine(a[0], a[1], b[0], b[1], outlineCol, 1.15, step);
      }
    }
  }

  function drawDesktopIcons() {
    washRect(48, 84, 52, 42, "#d8d4c4", 255);
    drawBevelBox(48, 84, 52, 42, 2, "#ffffff", "#e6e6e6", "#787c80", "#222428");
    washRect(55, 91, 38, 26, "#1f82a8", 255);
    washRect(62, 128, 24, 8, "#a8acb2", 255);
    drawPixelString("MY PC", 44, 146, "#ffffff", 2.4, 0.9);

    washRect(48, 212, 52, 52, "#1c222e", 255);
    drawBevelBox(48, 212, 52, 52, 2, "#f09b38", "#f09b38", "#6e3810", "#281408");
    brush.set("pen", "#F09B38", 1.6);
    brush.circle(74, 238, 15, 0);
    brush.line(55, 238, 93, 238);
    brush.line(74, 219, 74, 257);
    drawPixelString("CS 1.6", 40, 276, "#ffffff", 2.4, 0.9);

    washRect(48, 344, 54, 42, "#f2c848", 255);
    washRect(48, 336, 24, 10, "#f2c848", 255);
    drawBevelBox(48, 344, 54, 42, 2, "#fff2a8", "#f2c848", "#9c7418", "#3a2a08");
    drawPixelString("LAN CC", 40, 398, "#ffffff", 2.4, 0.9);
  }

  function drawTaskbar() {
    const ty = 1138;
    washRect(0, ty, 1200, 62, "#c4c7cc", 255);
    brush.set("pen", "#ffffff", 1.4);
    brush.line(0, ty + 1, 1200, ty + 1);

    washRect(10, ty + 10, 124, 42, "#c4c7cc", 255);
    drawBevelBox(10, ty + 10, 124, 42, 3, "#ffffff", "#e2e4e8", "#7e8287", "#222428");
    washRect(22, ty + 20, 10, 10, "#D94052");
    washRect(34, ty + 20, 10, 10, "#46b868");
    washRect(22, ty + 32, 10, 10, "#2ED4E8");
    washRect(34, ty + 32, 10, 10, "#F09B38");
    drawPixelString("START", 54, ty + 23, "#111111", 2.8, 1.1);

    washRect(148, ty + 10, 310, 42, "#d8dade", 255);
    drawBevelBox(148, ty + 10, 310, 42, 2, "#222428", "#7e8287", "#e2e4e8", "#ffffff", true);
    drawPixelString("CYBERCAFE_RM2.EXE", 168, ty + 24, "#141822", 2.5, 1.0);

    washRect(1055, ty + 10, 132, 42, "#c4c7cc", 255);
    drawBevelBox(1055, ty + 10, 132, 42, 2, "#222428", "#7e8287", "#e2e4e8", "#ffffff", true);
    drawPixelString("01:45", 1094, ty + 24, "#141822", 2.8, 1.05);
  }

  function drawCRT(x, y, w, h, screenCol, hudStyle, step = 6) {
    drawSteppedPoly([
      [x - w * 0.16, y + h * 0.08], [x, y], [x, y + h], [x - w * 0.16, y + h * 0.88]
    ], "#9d9686", "#232530", "#686258", step);

    drawSteppedPoly([
      [x, y], [x + w, y + h * 0.04], [x + w, y + h * 0.96], [x, y + h]
    ], "#D9D2C0", "#262834", "#b2aa96", step);

    const padX = w * 0.11, padY = h * 0.12;
    const sx = x + padX, sy = y + padY, sw = w - padX * 2, sh = h - padY * 2.2;
    drawSteppedPoly([
      [sx, sy], [sx + sw, sy + sh * 0.03], [sx + sw, sy + sh * 0.96], [sx, sy + sh]
    ], screenCol, "#121824", null, step);

    brush.noFill();
    brush.noWash();
    if (hudStyle === "fps") {
      // Rich Counter-Strike de_dust2 sandstone corridor, crate & tactical HUD!
      washRect(sx + 4, sy + sh * 0.44, sw - 8, sh * 0.48, "#d49c54", 220);
      // Sandstone doorway arch + wooden bomb-site crate
      washRect(sx + sw * 0.18, sy + sh * 0.24, sw * 0.32, sh * 0.42, "#b87e3c", 240);
      washRect(sx + sw * 0.26, sy + sh * 0.36, sw * 0.16, sh * 0.30, "#4a3220", 240);
      washRect(sx + sw * 0.62, sy + sh * 0.48, sw * 0.18, sh * 0.20, "#8f5d2a", 240);
      // Crisp bright green FPS crosshair & top-left radar circle
      brush.set("pen", "#4eff84", 1.35);
      const mx = sx + sw * 0.5, my = sy + sh * 0.48;
      brush.circle(mx, my, Math.min(sw, sh) * 0.13, 0);
      brush.line(mx - 16, my, mx + 16, my);
      brush.line(mx, my - 16, mx, my + 16);
      washRect(sx + 10, sy + 10, 24, 24, "#163826", 200);
      brush.set("pen", "#4eff84", 1.1);
      brush.circle(sx + 22, sy + 22, 10, 0);
      // First-person rifle silhouette angled cleanly lower-right
      washPoly([
        [sx + sw * 0.54, sy + sh], [sx + sw * 0.72, sy + sh * 0.62],
        [sx + sw * 0.80, sy + sh * 0.64], [sx + sw * 0.92, sy + sh]
      ], "#181e2a", 250);
      // Bottom amber HP / ammo HUD strip
      if (w > 180) {
        drawPixelString("100", sx + 12, sy + sh - 18, "#F09B38", 2.0, 0.9);
        drawPixelString("30/90", sx + sw - 54, sy + sh - 18, "#F09B38", 2.0, 0.9);
      }
    } else if (hudStyle === "rpg") {
      // Dota / Warcraft LAN battle lane + bottom hero skill HUD!
      washRect(sx + 6, sy + sh * 0.72, sw - 12, sh * 0.22, "#1c2432", 245);
      washRect(sx + 10, sy + sh * 0.75, 22, 20, "#1c4a38", 245); // Minimap
      brush.set("spray", "#ffffff", 2.4);
      brush.line(sx + 18, sy + sh * 0.34, sx + sw - 18, sy + sh * 0.52);
      brush.set("pen", "#D94052", 1.6);
      brush.line(sx + sw * 0.28, sy + sh * 0.24, sx + sw * 0.74, sy + sh * 0.62);
    }

    washRect(x + w - 18, y + h - 14, 7, 7, "#3cff7a", 255);
    drawSteppedPoly([
      [x + w * 0.22, y + h], [x + w * 0.78, y + h], [x + w * 0.86, y + h + 22], [x + w * 0.14, y + h + 22]
    ], "#b5ae9c", "#232530", null, step);
  }

  function drawCybercafeScene(vx, vy, vw, vh, wx, wy, ww) {
    washRect(vx, vy, vw, vh, "#101726", 255);
    brush.noFill();
    brush.noWash();
    brush.set("spray", "#1d2e4c", 3.4);
    for (let y = vy + 18; y < vy + vh - 18; y += 26) {
      brush.line(vx + 16, y, vx + vw - 16, y);
    }

    // Glowing back window with nocturnal blinds & neon Malaysian "CYBER CAFE RM2/JAM" sign!
    const bx = vx + 492, by = vy + 42, bw = 284, bh = 186;
    drawSteppedPoly([[bx, by], [bx + bw, by], [bx + bw, by + bh], [bx, by + bh]], "#172642", "#2ED4E8", "#1d4a68", 6);
    // Glowing blinds & distant night streetlights outside shophouse window
    for (let wy2 = by + 106; wy2 < by + bh - 10; wy2 += 14) {
      drawSteppedLine(bx + 12, wy2, bx + bw - 12, wy2, "#244268", 1.1, 6);
    }
    drawSteppedPoly([[bx + 16, by + 20], [bx + bw - 16, by + 20], [bx + bw - 16, by + 88], [bx + 16, by + 88]], "#2d1224", "#D94052", "#6e1c2e", 6);
    drawPixelString("CYBER CAFE", bx + 38, by + 32, "#2ED4E8", 4.0, 1.5);
    drawPixelString("RM2/JAM", bx + 64, by + 58, "#F09B38", 3.6, 1.4);

    // Tangled Ethernet cables overhead + Retro Framed Counter-Strike Poster on left wall!
    brush.set("pen", "#253957", 1.4);
    for (let c = 0; c < 4; c++) {
      brush.spline([[vx + 445 + c * 68, vy + 4], [vx + 468 + c * 68, vy + 44], [vx + 516 + c * 68, vy + 12]], 0.5);
    }
    // Colorful framed 2000s game poster on left wall!
    drawSteppedPoly([[vx + 24, vy + 24], [vx + 148, vy + 58], [vx + 148, vy + 246], [vx + 24, vy + 224]], "#2a1b30", "#F09B38", "#5c2a3a", 6);
    washPoly([[vx + 40, vy + 66], [vx + 132, vy + 88], [vx + 132, vy + 178], [vx + 40, vy + 162]], "#D94052", 220);
    washPoly([[vx + 56, vy + 94], [vx + 114, vy + 104], [vx + 104, vy + 168], [vx + 62, vy + 160]], "#F09B38", 230);
    drawPixelString("CS", vx + 68, vy + 194, "#2ED4E8", 4.0, 1.4);

    // Perspective aisle floor
    drawSteppedPoly([
      [vx + 430, vy + 445], [vx + 720, vy + 445], [vx + vw, vy + vh], [vx + 260, vy + vh]
    ], "#171f30", "#293854", "#101726", 8);

    // Cheering teen gamer silhouette raising fist in LAN victory in the aisle!
    drawSteppedPoly([
      [vx + 595, vy + 318], [vx + 635, vy + 306], [vx + 662, vy + 332],
      [vx + 675, vy + 240], [vx + 706, vy + 234], [vx + 706, vy + 365],
      [vx + 716, vy + 498], [vx + 572, vy + 498], [vx + 578, vy + 385]
    ], "#0b101c", "#2ED4E8", null, 6);
    brush.set("spray", "#2ED4E8", 3.0);
    brush.line(vx + 602, vy + 335, vx + 688, vy + 365);

    drawCRT(vx + 685, vy + 372, 138, 128, "#D94052", "rpg", 6);

    // Partitioned Wood-Laminate Cubicles & Long Desk
    drawSteppedPoly([[vx + 368, vy + 255], [vx + 482, vy + 262], [vx + 482, vy + 445], [vx + 368, vy + 465]], "#4e392c", "#1a1414", "#2e221c", 6);
    drawSteppedPoly([[vx + 224, vy + 248], [vx + 378, vy + 260], [vx + 378, vy + 530], [vx + 224, vy + 575]], "#5c4333", "#1a1414", "#38281f", 6);

    drawSteppedPoly([
      [vx, vy + 565], [vx + 518, vy + 442], [vx + 592, vy + 468], [vx + 528, vy + vh], [vx, vy + vh]
    ], "#4f3a2c", "#181312", "#31231b", 6);

    // Glowing CRT pools onto the wooden laminate desk!
    brush.set("spray", "#2ED4E8", 4.6);
    brush.line(vx + 115, vy + 638, vx + 445, vy + 592);
    brush.set("spray", "#F09B38", 3.6);
    brush.line(vx + 265, vy + 505, vx + 495, vy + 478);

    // Receding Chunky Cream CRT Monitors!
    drawCRT(vx + 382, vy + 305, 114, 102, "#F09B38", "fps", 6);
    drawCRT(vx + 236, vy + 312, 162, 146, "#28c88c", "rpg", 6);
    drawCRT(vx + 34, vy + 318, 248, 224, "#2ED4E8", "fps", 6);

    // HERO FOREGROUND DESK ITEMS
    // Mechanical beige keyboard
    drawSteppedPoly([
      [vx + 68, vy + 618], [vx + 316, vy + 584], [vx + 358, vy + 654], [vx + 102, vy + 694]
    ], "#D9D2C0", "#1c1f28", "#9e9888", 6);
    for (let r = 0; r < 3; r++) {
      drawSteppedLine(vx + 96 + r * 12, vy + 628 + r * 16, vx + 312 + r * 12, vy + 598 + r * 16, "#424652", 1.3, 6);
    }

    // Mousepad & corded ball mouse
    drawSteppedPoly([[vx + 366, vy + 592], [vx + 478, vy + 576], [vx + 508, vy + 652], [vx + 392, vy + 670]], "#1c283d", "#2ED4E8", null, 6);
    drawSteppedPoly([[vx + 412, vy + 602], [vx + 452, vy + 598], [vx + 462, vy + 640], [vx + 418, vy + 644]], "#D9D2C0", "#1a1d26", null, 6);

    // PROPER RIGHT-SIDE-UP BULKY PADDED GAMING HEADSET (Arched headband OVER earcups + mic boom!)
    const hcx = vx + 132, hcy = vy + 764;
    // Arched padded headband curving UP OVER the two earcups!
    const archPts = [
      [hcx - 56, hcy - 4], [hcx - 46, hcy - 44], [hcx - 18, hcy - 62],
      [hcx + 18, hcy - 62], [hcx + 46, hcy - 44], [hcx + 56, hcy - 4]
    ];
    for (let i = 0; i < archPts.length - 1; i++) {
      drawSteppedLine(archPts[i][0], archPts[i][1], archPts[i + 1][0], archPts[i + 1][1], "#151a26", 3.4, 6);
      drawSteppedLine(archPts[i][0], archPts[i][1] - 4, archPts[i + 1][0], archPts[i + 1][1] - 4, "#2ED4E8", 1.1, 6);
    }
    // Left & right thick padded earcups
    drawSteppedPoly([[hcx - 72, hcy - 18], [hcx - 36, hcy - 18], [hcx - 36, hcy + 34], [hcx - 72, hcy + 34]], "#1a202e", "#2ED4E8", null, 6);
    drawSteppedPoly([[hcx + 36, hcy - 18], [hcx + 72, hcy - 18], [hcx + 72, hcy + 34], [hcx + 36, hcy + 34]], "#1a202e", "#2ED4E8", null, 6);
    // Mic boom sticking out from left earcup
    drawSteppedLine(hcx - 38, hcy + 16, hcx - 2, hcy + 38, "#cfd6e0", 1.6, 6);

    // Steaming Instant Curry Cup Noodles (Maggi Cup!) with plastic fork & pixel steam wisps!
    const nx = vx + 345, ny = vy + 694;
    drawSteppedPoly([[nx, ny], [nx + 78, ny], [nx + 68, ny + 92], [nx + 10, ny + 92]], "#f2ece0", "#1c1c22", null, 6);
    drawSteppedPoly([[nx + 4, ny + 22], [nx + 74, ny + 22], [nx + 71, ny + 62], [nx + 7, ny + 62]], "#D94052", "#1c1c22", null, 6);
    washRect(nx + 16, ny + 32, 46, 18, "#F09B38", 240);
    // Plastic fork handle + prongs sticking out
    drawSteppedLine(nx + 52, ny + 4, nx + 90, ny - 46, "#f4f6fa", 2.2, 6);
    // Rising aliased steam wisps!
    drawSteppedLine(nx + 24, ny - 10, nx + 16, ny - 64, "#cde8f5", 1.4, 6);
    drawSteppedLine(nx + 44, ny - 14, nx + 54, ny - 72, "#cde8f5", 1.4, 6);
    brush.set("spray", "#dcecf5", 2.4);
    brush.line(nx + 24, ny - 12, nx + 18, ny - 64);
    brush.line(nx + 44, ny - 16, nx + 54, ny - 72);

    // DRAMATIC BREACH GLITCH BREAKING PAST THE RIGHT WIN95 CHROME BORDER!
    const breachY = vy + 430;
    const cablePts = [
      [vx + 692, breachY + 25],
      [vx + 795, breachY - 12],
      [wx + ww + 28, breachY - 36],
      [wx + ww + 92, breachY + 14],
      [wx + ww + 64, breachY + 86],
      [wx + ww + 114, breachY + 128]
    ];
    brush.set("spray", "#2ED4E8", 4.6);
    for (let i = 0; i < cablePts.length - 1; i++) {
      brush.line(cablePts[i][0], cablePts[i][1], cablePts[i + 1][0], cablePts[i + 1][1]);
    }
    for (let i = 0; i < cablePts.length - 1; i++) {
      drawSteppedLine(cablePts[i][0], cablePts[i][1], cablePts[i + 1][0], cablePts[i + 1][1], "#2ED4E8", 2.8, 6);
      drawSteppedLine(cablePts[i][0], cablePts[i][1] - 4, cablePts[i + 1][0], cablePts[i + 1][1] - 4, "#ffffff", 1.3, 6);
    }
    for (let g = 0; g < 14; g++) {
      const gx = quant(wx + ww - 18 + random(0, 128), 8);
      const gy = quant(breachY - 64 + random(0, 210), 8);
      washRect(gx, gy, random([8, 16]), 8, random(["#2ED4E8", "#ffffff", "#F09B38", "#D94052"]), 245);
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(3548);
    noiseSeed(3548);
    background("#428E8B");
    brush.noField();

    washRect(0, 0, 1200, 1200, "#428E8B", 255);
    brush.set("pen", "#3a7f7d", 0.55);
    for (let y = 0; y < 1200; y += 12) brush.line(0, y, 1200, y);

    drawDesktopIcons();
    drawTaskbar();

    const wx = 172, wy = 72, ww = 886, wh = 1018;
    washRect(wx + 16, wy + 16, ww, wh, "#1c4846", 150);
    washRect(wx, wy, ww, wh, "#C4C7CC", 255);
    drawBevelBox(wx, wy, ww, wh, 6, "#ffffff", "#e2e4e8", "#7e8287", "#2e3033", false);

    const tx = wx + 8, ty = wy + 8, tw = ww - 16, th = 46;
    washRect(tx, ty, tw, th, "#000080", 255);
    washRect(tx + tw * 0.5, ty, tw * 0.5, th, "#2642a6", 200);
    brush.set("pen", "#5472d4", 1.2);
    brush.line(tx + 2, ty + 2, tx + tw - 2, ty + 2);

    washRect(tx + 10, ty + 11, 22, 18, "#c4c7cc", 255);
    washRect(tx + 13, ty + 14, 16, 11, "#2ED4E8", 255);
    drawPixelString("CYBERCAFE_RM2.EXE [LAN]", tx + 44, ty + 15, "#ffffff", 3.4, 1.35);

    const bw = 32, bh = 30, bx = tx + tw - bw - 8, by = ty + 8;
    drawWinButton(bx, by, bw, bh, "close");
    drawWinButton(bx - bw - 5, by, bw, bh, "max");
    drawWinButton(bx - bw * 2 - 10, by, bw, bh, "min");

    const vx = wx + 18, vy = wy + th + 18, vw = ww - 36, vh = wh - th - 76;
    drawBevelBox(vx, vy, vw, vh, 4, "#282a2e", "#63666b", "#e6e8eb", "#ffffff", true);
    drawCybercafeScene(vx + 4, vy + 4, vw - 8, vh - 8, wx, wy, ww);

    const sby = wy + wh - 42, sbh = 30, sbx = wx + 12, sbw = ww - 24;
    washRect(sbx, sby, sbw, sbh, "#C4C7CC", 255);
    const panels = [
      [sbx + 2, 340, "RM2/JAM - COUNTER-STRIKE"],
      [sbx + 350, 260, "LAN: 10 PLAYERS"],
      [sbx + 618, sbw - 620, "PING: 12MS"]
    ];
    for (const [px, pw, label] of panels) {
      drawBevelBox(px, sby + 3, pw, sbh - 6, 2, "#2a2c30", "#7e8287", "#e6e8eb", "#ffffff", true);
      drawPixelString(label, px + 12, sby + 9, "#1c1f26", 2.3, 0.95);
    }

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
