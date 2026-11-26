(function () {
  // Scene 067: Claypot Chicken Rice Over Charcoal (Nasi Ayam Claypot Arang)
  // Style: Hand-Built Earthenware & Charcoal-Soot Relief (inspired by BrushArena 049)

  const PAL = {
    kilnVoid: "#0c0e10",
    soot: "#141619",
    sootWarm: "#1e1918",
    rawUmber: "#36312e",
    clayUmber: "#4c433e",
    terraDark: "#4a322d",
    terraMid: "#6e4b43",
    terraMuted: "#87635a",
    ashDark: "#3f464b",
    ashMid: "#6c757b",
    ashLight: "#9ca5ab",
    ashBone: "#c4cdd2",
    ashBright: "#f4efe4",
    emberRed: "#c9402b",
    emberGlow: "#e89b38",
    emberHot: "#fbd47c",
    chickenGlaze: "#4e2514",
    chickenLit: "#8c4824",
    choySum: "#4a8c4a",
    choyLit: "#7bc268"
  };

  const POT_CX = 595;
  const POT_CY = 695;

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);

    brush.add("clay_gouge", {
      type: "default",
      weight: 2.2,
      scatter: 0.65,
      sharpness: 0.35,
      grain: 16,
      opacity: 165,
      spacing: 0.18,
      pressure: [0.6, 1.35, 0.5],
      rotate: "natural",
      noise: 0.85
    });

    brush.scaleBrushes(6);
  }

  function safeSpline(pts, curvature = 0.45) {
    if (!pts || pts.length < 2) return;
    const clean = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const dx = pts[i][0] - clean[clean.length - 1][0];
      const dy = pts[i][1] - clean[clean.length - 1][1];
      if (dx * dx + dy * dy > 1.5) clean.push(pts[i]);
    }
    if (clean.length < 2) return;
    if (clean.length === 2) {
      brush.line(clean[0][0], clean[0][1], clean[1][0], clean[1][1]);
    } else {
      brush.spline(clean, curvature);
    }
  }

  function drawPoly(pts, curvature = 0.25) {
    if (!pts || pts.length < 3) return;
    brush.beginShape(curvature);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(true);
  }

  function ovalPts(cx, cy, rx, ry, steps = 40, wobble = 3) {
    const pts = [];
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * 360;
      const n = (noise(cx * 0.01 + cos(a) * 2, cy * 0.01 + sin(a) * 2) - 0.5) * wobble * 2;
      pts.push([cx + cos(a) * (rx + n), cy + sin(a) * (ry + n * 0.6)]);
    }
    return pts;
  }

  function inHeroZone(x, y) {
    if (Math.hypot((x - POT_CX) / 285, (y - 728) / 245) < 1.0) return true;
    if (Math.hypot((x - 868) / 165, (y - 455) / 138) < 1.0) return true;
    if (y > 830 && x > 265 && x < 925) return true;
    return false;
  }

  // 1. SMOKED EARTHENWARE HEARTH GROUND (SMOOTH KILN WASHES, ZERO BLOBBY SPOTS!)
  function drawHearthGround() {
    brush.noStroke();
    brush.fillBleed(0.45, "out");
    brush.fillTexture(0.82, 0.55);

    const batches = [
      { col: PAL.rawUmber, op: 145, n: 8 },
      { col: PAL.terraDark, op: 130, n: 7 },
      { col: PAL.ashDark, op: 120, n: 6 },
      { col: PAL.sootWarm, op: 145, n: 5 }
    ];
    for (const b of batches) {
      brush.fill(b.col, b.op);
      for (let i = 0; i < b.n; i++) {
        drawPoly(ovalPts(random(60, 1140), random(60, 1140), random(190, 380), random(170, 350), 10, 42), 0.4);
      }
    }
    brush.noFill();
  }

  // 2. AUTHENTIC JOMON DIAGONAL ROLLED-CORD IMPRESSIONS ON EARTHENWARE WALL
  function drawCordMarkedHearth() {
    const twists = [];
    const baseAng = -38;
    const ca = cos(baseAng);
    const sa = sin(baseAng);
    const px = -sa;
    const py = ca;

    for (let f = -44; f <= 44; f++) {
      const ox = 600 + px * (f * 21);
      const oy = 600 + py * (f * 21);
      const shift = (f % 2) * 8;
      for (let s = -50; s <= 50; s++) {
        const along = s * 17 + shift + random(-1.8, 1.8);
        const x = ox + ca * along;
        const y = oy + sa * along;
        if (x < -10 || x > 1210 || y < -10 || y > 1210) continue;
        if (inHeroZone(x, y)) continue;
        if (noise(x * 0.0045 + 100, y * 0.0045 + 100) < 0.14) continue;

        const twistDir = Math.floor((f + 60) / 5) % 2 === 0 ? 28 : -26;
        twists.push({
          x,
          y,
          ang: baseAng + twistDir + (noise(x * 0.003, y * 0.003) - 0.5) * 14,
          tone: noise(x * 0.005 + 50, y * 0.005 + 50),
          len: random(11, 15.5)
        });
      }
    }

    // Pressed soot indentations + smoked terracotta ribs + subtle cool wood-ash catchlights
    brush.set("clay_gouge", PAL.kilnVoid, 1.35);
    for (const c of twists) {
      const hl = c.len * 0.5;
      brush.line(c.x - cos(c.ang) * hl, c.y - sin(c.ang) * hl, c.x + cos(c.ang) * hl, c.y + sin(c.ang) * hl);
    }
    brush.set("charcoal", PAL.terraMid, 1.2);
    for (const c of twists) {
      if (c.tone > 0.38) {
        const hl = c.len * 0.46;
        brush.line(c.x + 2.2 - cos(c.ang) * hl, c.y + 1.8 - sin(c.ang) * hl, c.x + 2.2 + cos(c.ang) * hl, c.y + 1.8 + sin(c.ang) * hl);
      }
    }
    brush.set("cpencil", PAL.ashMid, 1.05);
    for (let i = 0; i < twists.length; i += 2) {
      const c = twists[i];
      const hl = c.len * 0.4;
      brush.line(c.x + 3.8 - cos(c.ang) * hl, c.y + 3.4 - sin(c.ang) * hl, c.x + 3.8 + cos(c.ang) * hl, c.y + 3.4 + sin(c.ang) * hl);
    }

    // Recessed earthenware hearth shelf & dim neighboring simmering pots in background shadow
    brush.noStroke();
    brush.wash(PAL.kilnVoid, 175);
    brush.rect(0, 825, 1200, 375);
    brush.noWash();
    for (const [nx, ny] of [[126, 758], [1082, 766]]) {
      brush.noStroke();
      brush.wash(PAL.kilnVoid, 225);
      drawPoly(ovalPts(nx, ny + 26, 108, 66, 22, 4), 0.35);
      brush.wash(PAL.terraDark, 210);
      drawPoly(ovalPts(nx, ny - 6, 98, 46, 22, 3), 0.35);
      brush.noWash();
      brush.set("clay_gouge", PAL.terraMuted, 1.0);
      safeSpline([[nx - 78, ny - 20], [nx, ny - 46], [nx + 78, ny - 20]], 0.5);
      brush.set("cpencil", PAL.ashMid, 0.72);
      safeSpline([[nx - 22, ny - 46], [nx, ny - 54], [nx + 22, ny - 46]], 0.5);
    }
  }

  // 3. HAND-COILED CLAY BRAZIER (ANGLO) & AUTHENTIC SMOLDERING CHARCOAL EMBERS!
  function drawCharcoalStove() {
    // Sculpted terracotta clay brazier barrel
    brush.noStroke();
    brush.wash(PAL.kilnVoid, 250);
    drawPoly([[302, 855], [890, 855], [935, 1152], [255, 1152]], 0.16);
    brush.noWash();

    brush.fill(PAL.terraDark, 225);
    brush.fillBleed(0.22, "out");
    brush.fillTexture(0.75, 0.5);
    drawPoly([[332, 865], [860, 865], [898, 1135], [292, 1135]], 0.2);
    brush.noFill();

    // Hand-coiled clay horizontal grooves + warm wood-ash highlights
    for (let y = 905; y <= 1110; y += 34) {
      const pts = [];
      for (let x = 318; x <= 875; x += 38) {
        pts.push([x, y + (noise(x * 0.015, y * 0.02) - 0.5) * 9]);
      }
      brush.set("clay_gouge", PAL.kilnVoid, 1.85);
      safeSpline(pts, 0.45);
      brush.set("cpencil", PAL.ashMid, 1.0);
      safeSpline(pts.map(([x, yy]) => [x, yy - 4.5]), 0.45);
    }

    // Glowing fiery draft mouth at base of the clay stove!
    brush.noStroke();
    brush.wash(PAL.kilnVoid, 255);
    drawPoly([[488, 1098], [510, 990], [595, 970], [684, 990], [706, 1098]], 0.25);
    brush.noWash();
    brush.fillBleed(0.45, "out");
    brush.fill(PAL.emberRed, 235);
    drawPoly([[512, 1090], [532, 1006], [595, 990], [662, 1006], [680, 1090]], 0.3);
    brush.fill(PAL.emberGlow, 225);
    brush.circle(595, 1052, 54, 0.3);
    brush.fill(PAL.emberHot, 225);
    brush.circle(595, 1060, 26, 0.25);
    brush.noFill();

    // AUTHENTIC SMOLDERING CHARCOAL BED UNDER THE CLAYPOT:
    // Fiery molten crimson-orange bed glowing FROM THE CRACKS between dark charred wood-coals!
    brush.noStroke();
    brush.fillBleed(0.45, "out");
    brush.fill(PAL.emberRed, 215);
    drawPoly(ovalPts(POT_CX, 868, 286, 68, 28, 7), 0.35);
    brush.fill(PAL.emberGlow, 195);
    drawPoly(ovalPts(POT_CX, 862, 245, 48, 26, 6), 0.35);
    brush.fill(PAL.emberHot, 155);
    drawPoly(ovalPts(POT_CX, 858, 185, 30, 22, 5), 0.35);
    brush.noFill();

    // Craggy pitch-black charred charcoal lumps nested IN the fiery ember bed (leaving molten gaps!)
    for (let i = 0; i < 22; i++) {
      const t = i / 21;
      const a = lerp(-4, 184, t);
      const ex = POT_CX + cos(a) * random(190, 268);
      const ey = 854 + sin(a) * random(18, 46);
      const rx = random(18, 32);
      const ry = random(11, 20);
      const chunk = ovalPts(ex, ey, rx, ry, 7, 4.5);
      brush.noStroke();
      brush.wash(PAL.kilnVoid, 250);
      drawPoly(chunk, 0.12);
      brush.noWash();
      // Thin white-hot & fiery-orange glowing fissures kissing the coal edges!
      brush.set("rotring", i % 2 === 0 ? PAL.emberHot : PAL.emberGlow, 0.95);
      safeSpline(chunk.slice(2, 6), 0.3);
      brush.set("2B", PAL.ashLight, 0.55);
      brush.line(ex - rx * 0.4, ey - ry * 0.25, ex + rx * 0.2, ey - ry * 0.35);
    }
  }

  // 4. HERO WIRE-BOUND BLACKENED CLAYPOT & SIZZLING CHICKEN RICE
  function drawClaypotHero() {
    const bellyPts = [
      [352, 608], [344, 695], [385, 795], [472, 852],
      [595, 868], [718, 852], [805, 795], [848, 695], [838, 608]
    ];
    brush.noStroke();
    brush.wash(PAL.soot, 255);
    drawPoly(bellyPts, 0.3);
    brush.noWash();

    brush.fillBleed(0.32, "in");
    brush.fillTexture(0.75, 0.55);
    brush.fill(PAL.terraDark, 210);
    drawPoly(bellyPts, 0.3);
    brush.fill(PAL.terraMid, 175);
    drawPoly([[368, 620], [540, 650], [585, 780], [420, 775]], 0.35);
    // Warm crimson-orange firelight reflecting warmly across the blackened belly!
    brush.fill(PAL.emberRed, 155);
    drawPoly([[392, 770], [495, 825], [698, 825], [802, 768], [748, 845], [448, 848]], 0.35);
    brush.fill(PAL.emberGlow, 130);
    drawPoly([[445, 808], [595, 842], [742, 808], [695, 856], [495, 856]], 0.35);
    brush.noFill();

    for (let r = 0; r < 5; r++) {
      const y = 668 + r * 36;
      const w = 238 - r * 14;
      const pts = [];
      for (let a = 12; a <= 168; a += 14) {
        pts.push([POT_CX + cos(a) * w, y + sin(a) * 44 + (noise(a * 0.1, r) - 0.5) * 6]);
      }
      brush.set("clay_gouge", r > 2 ? PAL.kilnVoid : PAL.terraDark, 1.55);
      safeSpline(pts, 0.45);
      brush.set("cpencil", r > 2 ? PAL.emberGlow : PAL.ashMid, 0.92);
      safeSpline(pts.map(([x, yy]) => [x, yy - 4]), 0.45);
    }

    // Distinctive TWISTED IRON REINFORCEMENT WIRE bound around the claypot!
    const wirePts = [];
    for (let a = 6; a <= 174; a += 10) wirePts.push([POT_CX + cos(a) * 248, 688 + sin(a) * 56]);
    brush.set("charcoal", PAL.kilnVoid, 2.2);
    safeSpline(wirePts, 0.45);
    brush.set("rotring", PAL.ashBone, 1.1);
    safeSpline(wirePts.map(([x, y]) => [x, y - 3]), 0.45);
    for (const s of [-1, 1]) {
      const hx = POT_CX + s * 248;
      brush.noStroke();
      brush.wash(PAL.terraDark, 248);
      drawPoly(ovalPts(hx, 652, 34, 24, 14, 3), 0.3);
      brush.noWash();
      brush.set("clay_gouge", PAL.kilnVoid, 1.8);
      safeSpline([[hx - s * 12, 636], [hx + s * 22, 650], [hx - s * 8, 672]], 0.5);
      brush.set("cpencil", PAL.ashLight, 1.1);
      safeSpline([[hx - s * 8, 632], [hx + s * 18, 644]], 0.4);
    }

    // Thick coiled terracotta pot rim
    const rimOuter = ovalPts(POT_CX, 604, 246, 102, 46, 4);
    const rimInner = ovalPts(POT_CX, 608, 214, 84, 44, 3);
    brush.noStroke();
    brush.wash(PAL.terraMid, 255);
    drawPoly(rimOuter, 0.3);
    brush.wash(PAL.kilnVoid, 255);
    drawPoly(rimInner, 0.3);
    brush.noWash();
    brush.set("clay_gouge", PAL.ashLight, 1.45);
    safeSpline(rimOuter.slice(18, 36), 0.4);
    brush.set("charcoal", PAL.kilnVoid, 2.1);
    safeSpline(rimOuter.slice(0, 22), 0.4);

    // SIZZLING CLAYPOT CHICKEN RICE INSIDE THE OPEN POT!
    brush.noStroke();
    brush.fillBleed(0.22, "in");
    brush.fill(PAL.emberGlow, 232);
    drawPoly(ovalPts(POT_CX, 610, 206, 78, 36, 4), 0.3);
    brush.fill("#e8dac0", 242);
    drawPoly(ovalPts(POT_CX, 612, 186, 68, 36, 4), 0.35);
    brush.fill("#a88664", 138);
    drawPoly(ovalPts(POT_CX + 18, 616, 152, 52, 28, 5), 0.4);
    brush.noFill();

    brush.set("2H", PAL.ashBright, 0.78);
    for (let i = 0; i < 72; i++) {
      const a = random(360);
      const r = Math.pow(random(), 0.6) * 168;
      const rx = POT_CX + cos(a) * r;
      const ry = 612 + sin(a) * (r * 0.36);
      brush.line(rx - 4, ry - 1, rx + 4, ry + 1);
    }

    // Glossy soy-glazed chicken pieces
    const chickenPieces = [
      [525, 598, 48, 28], [608, 608, 54, 30], [678, 595, 46, 26],
      [562, 636, 44, 24], [648, 634, 42, 24], [478, 622, 38, 22]
    ];
    for (const [cx, cy, rx, ry] of chickenPieces) {
      const chPts = ovalPts(cx, cy, rx, ry, 14, 4);
      brush.noStroke();
      brush.wash(PAL.chickenGlaze, 250);
      drawPoly(chPts, 0.35);
      brush.fill(PAL.chickenLit, 185);
      brush.fillBleed(0.15, "in");
      drawPoly(ovalPts(cx - 4, cy - 4, rx * 0.68, ry * 0.56, 12, 2), 0.35);
      brush.noFill();
      brush.noWash();
      brush.set("cpencil", PAL.ashBright, 1.15);
      safeSpline([[cx - rx * 0.42, cy - ry * 0.28], [cx, cy - ry * 0.42], [cx + rx * 0.35, cy - ry * 0.16]], 0.5);
      brush.set("charcoal", PAL.kilnVoid, 1.2);
      safeSpline(chPts.slice(0, 8), 0.4);
    }

    // Sliced ruby lap cheong sausage ovals with fine ivory fat flecks
    const sausages = [
      [458, 592, -24], [505, 632, 16], [625, 578, -18],
      [718, 616, 28], [696, 578, -12], [588, 646, 8]
    ];
    for (const [sx, sy, rot] of sausages) {
      push();
      translate(sx, sy);
      rotate(rot);
      brush.noStroke();
      brush.wash(PAL.emberRed, 248);
      drawPoly(ovalPts(0, 0, 26, 14, 14, 1.5), 0.35);
      brush.wash(PAL.ashBright, 225);
      brush.circle(-7, -2, 3.2, 0.2);
      brush.circle(6, 3, 2.8, 0.2);
      brush.circle(2, -5, 2.2, 0.2);
      brush.noWash();
      brush.set("rotring", PAL.kilnVoid, 0.9);
      safeSpline(ovalPts(0, 0, 26, 14, 14, 1), 0.35);
      pop();
    }

    // Vibrant emerald choy sum & green scallion rings
    const greens = [
      [[422, 608], [462, 575], [508, 580], [472, 615]],
      [[686, 622], [735, 588], [774, 608], [728, 642]],
      [[542, 570], [588, 560], [612, 578], [562, 586]]
    ];
    for (const g of greens) {
      brush.noStroke();
      brush.fill(PAL.choySum, 235);
      brush.fillBleed(0.14, "out");
      drawPoly(g, 0.35);
      brush.noFill();
      brush.set("cpencil", PAL.choyLit, 1.15);
      brush.line(g[0][0] + 6, g[0][1] - 4, g[2][0] - 6, g[2][1] - 2);
    }
    brush.set("cpencil", PAL.choyLit, 1.2);
    for (let i = 0; i < 22; i++) {
      brush.circle(POT_CX + random(-145, 145), 608 + random(-36, 36), random(4, 6.5), 0.15);
    }

    // LIFTED DOMED TERRACOTTA LID HOVERING TILTED AT UPPER-RIGHT
    push();
    translate(875, 455);
    rotate(28);
    brush.noStroke();
    brush.wash(PAL.kilnVoid, 248);
    drawPoly(ovalPts(0, 26, 198, 62, 32, 4), 0.35);
    brush.wash(PAL.terraDark, 255);
    drawPoly(
      [[-198, 16], [-172, -48], [-98, -98], [0, -118], [98, -98], [172, -48], [198, 16], [115, 48], [0, 56], [-115, 48]],
      0.35
    );
    brush.fill(PAL.terraMid, 200);
    brush.fillBleed(0.25, "in");
    drawPoly([[-165, 8], [-90, -88], [28, -96], [110, -44], [30, 32], [-120, 28]], 0.35);
    brush.noFill();
    brush.noWash();
    for (let k = 0; k < 4; k++) {
      const rx = 182 - k * 34;
      const y = 8 - k * 24;
      const pts = [];
      for (let a = 185; a <= 355; a += 18) pts.push([cos(a) * rx, y + sin(a) * (32 - k * 5)]);
      brush.set("clay_gouge", PAL.kilnVoid, 1.55);
      safeSpline(pts, 0.45);
      brush.set("cpencil", PAL.ashLight, 1.05);
      safeSpline(pts.map(([x, yy]) => [x, yy - 4]), 0.45);
    }
    brush.noStroke();
    brush.wash(PAL.terraMid, 252);
    drawPoly(ovalPts(0, -124, 38, 22, 16, 3), 0.35);
    brush.noWash();
    brush.set("clay_gouge", PAL.kilnVoid, 1.65);
    safeSpline(ovalPts(0, -124, 38, 22, 16, 2), 0.4);
    brush.set("cpencil", PAL.ashBone, 1.2);
    safeSpline([[-26, -132], [0, -142], [24, -132]], 0.45);
    pop();
  }

  // 5. LUMINOUS SCULPTURAL ASH-IVORY TWISTED-ROPE STEAM PLUMES!
  // (Genuinely glowing ceramic steam — zero dark caterpillars!)
  function drawLuminousSteamPlume(path, baseRad, warmBottom = true) {
    // Soft pale-ash core ribbon first so the steam glows luminously against the dark kiln hearth!
    brush.set("2B", PAL.ashLight, 1.55);
    safeSpline(path, 0.55);

    // Sculpt delicate glowing bone-ivory & ember-kissed twisted cord ridges along the steam ribbon!
    for (let i = 1; i < path.length - 1; i++) {
      const t = i / (path.length - 1);
      const p = path[i];
      const pPrev = path[i - 1];
      const pNext = path[i + 1];
      let tx = pNext[0] - pPrev[0];
      let ty = pNext[1] - pPrev[1];
      const len = Math.hypot(tx, ty) || 1;
      tx /= len;
      ty /= len;
      const nx = -ty;
      const ny = tx;

      const r = baseRad * (0.65 + Math.sin(t * Math.PI) * 0.75);
      const ax = p[0] - nx * r - tx * (r * 0.38);
      const ay = p[1] - ny * r - ty * (r * 0.38);
      const bx = p[0] + nx * r + tx * (r * 0.38);
      const by = p[1] + ny * r + ty * (r * 0.38);

      // Soft warm-ash relief shadow crease (NEVER pitch black!)
      brush.set("2H", PAL.ashDark, 0.85);
      brush.line(ax + 3, ay + 4, bx + 3, by + 4);

      // Luminous ash-bone / ember-gold body ply
      const midCol = warmBottom && t < 0.25 ? PAL.emberGlow : t < 0.52 ? PAL.ashLight : PAL.ashBone;
      brush.set("cpencil", midCol, 1.35);
      brush.line(ax, ay, bx, by);

      // Sparkling white-ivory steam ridge catchlight!
      const hiCol = warmBottom && t < 0.22 ? PAL.emberHot : PAL.ashBright;
      brush.set("cpencil", hiCol, 1.05);
      brush.line(ax - nx * 2, ay - ny * 2, p[0] + nx * (r * 0.42), p[1] + ny * (r * 0.42));
    }
  }

  function drawRisingSteamRelief() {
    // Luminous translucent billowing smoke cloud halo rising off the sizzling claypot!
    brush.noStroke();
    brush.fillBleed(0.58, "out");
    brush.fill(PAL.ashBone, 74);
    drawPoly(ovalPts(580, 345, 205, 235, 24, 22), 0.45);
    brush.fill(PAL.ashBright, 78);
    drawPoly(ovalPts(565, 395, 145, 175, 20, 18), 0.45);
    brush.fill(PAL.emberGlow, 68);
    drawPoly(ovalPts(595, 530, 175, 76, 20, 12), 0.45);
    brush.noFill();

    const plumes = [
      { x0: 472, y0: 572, y1: 112, amp: 52, rad: 12 },
      { x0: 528, y0: 556, y1: 68, amp: 66, rad: 15 },
      { x0: 586, y0: 558, y1: 54, amp: 58, rad: 16 },
      { x0: 642, y0: 564, y1: 88, amp: 64, rad: 14 },
      { x0: 696, y0: 574, y1: 152, amp: 48, rad: 11.5 }
    ];

    for (let idx = 0; idx < plumes.length; idx++) {
      const pl = plumes[idx];
      const path = [];
      const steps = 34;
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const y = lerp(pl.y0, pl.y1, t);
        const sway = Math.sin(t * 6.8 + idx * 1.4) * pl.amp * (0.28 + t * 0.92);
        const drift = (noise(idx * 9, t * 3.5) - 0.5) * 48 * t;
        path.push([pl.x0 + sway + drift, y]);
      }
      drawLuminousSteamPlume(path, pl.rad, true);
    }

    // Wispy white-ash spray steam mist softening the upper edges
    brush.set("spray", PAL.ashBright, 0.72);
    for (let i = 0; i < 42; i++) {
      const x = random(420, 760);
      const y = random(90, 520);
      brush.line(x, y, x + random(-32, 32), y - random(18, 52));
    }
  }

  // 6. RISING CHARCOAL EMBER SPARKS & HEAVY IRON TONGS
  function drawKilnFinish() {
    for (let i = 0; i < 95; i++) {
      const x = random(180, 1020);
      const y = random(80, 1060);
      const isSpark = i < 44 && y > 440 && x > 310 && x < 890;
      const col = isSpark ? (i % 2 === 0 ? PAL.emberHot : PAL.emberGlow) : PAL.ashLight;
      brush.set("spray", col, isSpark ? random(0.75, 1.35) : random(0.35, 0.7));
      brush.line(x, y, x + random(-3, 3), y + random(-6, 2));
    }

    // Heavy forged iron claypot tongs resting diagonally along lower-right stove ledge
    brush.set("charcoal", PAL.kilnVoid, 2.8);
    brush.line(835, 922, 1142, 1126);
    brush.line(852, 904, 1160, 1094);
    brush.set("cpencil", PAL.ashBone, 1.0);
    brush.line(838, 918, 1138, 1118);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(6749);
    noiseSeed(6749);
    background(PAL.soot);

    drawHearthGround();
    drawCordMarkedHearth();
    drawCharcoalStove();
    drawClaypotHero();
    drawRisingSteamRelief();
    drawKilnFinish();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
