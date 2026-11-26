(function () {
  // Scene 089: Gawai & Kaamatan Harvest Glow (Malam Gawai & Kaamatan di Ruai)
  // Style: Reserve-Dyed Pua Kumbu & Mudcloth Panels (ref 084.js)

  const PALETTE = {
    cottonRaw: "#F5EBD1",
    cottonWarm: "#EAD8B1",
    cottonShadow: "#D8BE8E",
    creamBright: "#FFF8E6",
    creamReserve: "#FAEFD4",
    creamAged: "#EBD7B0",
    brassGold: "#E8A838",
    brassBright: "#FFD46A",
    ochreHalo: "#C97A18",
    puaCrimson: "#B83228",
    puaDeep: "#7E1F18",
    ironBrown: "#5E3822",
    mudBrown: "#2E150A",
    nightIndigo: "#1B2636",
    charcoalBlack: "#130F0E",
    bambooGreen: "#4F8E5A"
  };

  let gridNodes = [];
  const COLS = 4;
  const ROWS = 5;
  const UNDYED_COL = 2;
  const UNDYED_ROW = 3;

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);

    // Tactile bamboo mudstick & crust brushes calibrated for crisp luminous cream-reserve linework!
    brush.add("mudstick", {
      type: "default",
      weight: 0.72,
      scatter: 0.14,
      sharpness: 0.65,
      grain: 0.45,
      opacity: 252,
      spacing: 0.14,
      pressure: [0.85, 1.18, 0.78],
      noise: 0.92
    });

    brush.add("mudstick_dab", {
      type: "default",
      weight: 1.05,
      scatter: 0.1,
      sharpness: 0.55,
      grain: 0.35,
      opacity: 252,
      spacing: 0.14,
      pressure: [0.95, 1.25, 0.85],
      noise: 0.78
    });

    brush.add("mud_crust", {
      type: "default",
      weight: 1.05,
      scatter: 0.32,
      sharpness: 0.48,
      grain: 0.85,
      opacity: 195,
      spacing: 0.2,
      pressure: [0.75, 1.25, 0.7],
      noise: 1.0
    });

    brush.scaleBrushes(6);
  }

  function resetBrush() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noMass();
    brush.noField();
    brush.noClip();
  }

  function buildGrid() {
    const baseX = [54, 322, 610, 904, 1146];
    const baseY = [56, 266, 504, 742, 968, 1144];
    gridNodes = [];
    for (let r = 0; r <= ROWS; r++) {
      gridNodes[r] = [];
      for (let c = 0; c <= COLS; c++) {
        const jx = c === 0 || c === COLS ? random(-4, 4) : random(-10, 10);
        const jy = r === 0 || r === ROWS ? random(-4, 4) : random(-9, 9);
        gridNodes[r][c] = { x: baseX[c] + jx, y: baseY[r] + jy };
      }
    }
  }

  function getPanelQuad(c, r, inset = 0) {
    const tl = gridNodes[r][c];
    const tr = gridNodes[r][c + 1];
    const br = gridNodes[r + 1][c + 1];
    const bl = gridNodes[r + 1][c];
    return {
      tl: { x: tl.x + inset, y: tl.y + inset },
      tr: { x: tr.x - inset, y: tr.y + inset },
      br: { x: br.x - inset, y: br.y - inset },
      bl: { x: bl.x + inset, y: bl.y - inset },
      cx: (tl.x + tr.x + br.x + bl.x) * 0.25,
      cy: (tl.y + tr.y + br.y + bl.y) * 0.25,
      w: ((tr.x - tl.x) + (br.x - bl.x)) * 0.5 - inset * 2,
      h: ((bl.y - tl.y) + (br.y - tr.y)) * 0.5 - inset * 2
    };
  }

  function quadPoint(q, u, v) {
    const tx = lerp(q.tl.x, q.tr.x, u);
    const ty = lerp(q.tl.y, q.tr.y, u);
    const bx = lerp(q.bl.x, q.br.x, u);
    const by = lerp(q.bl.y, q.br.y, u);
    return { x: lerp(tx, bx, v), y: lerp(ty, by, v) };
  }

  function drawQuadShape(q, jitter = 0) {
    brush.beginShape(0.1);
    brush.vertex(q.tl.x + random(-jitter, jitter), q.tl.y + random(-jitter, jitter));
    brush.vertex(q.tr.x + random(-jitter, jitter), q.tr.y + random(-jitter, jitter));
    brush.vertex(q.br.x + random(-jitter, jitter), q.br.y + random(-jitter, jitter));
    brush.vertex(q.bl.x + random(-jitter, jitter), q.bl.y + random(-jitter, jitter));
    brush.endShape(true);
  }

  function drawWovenCottonGround() {
    background(PALETTE.cottonRaw);
    resetBrush();

    brush.wash(PALETTE.cottonWarm, 95);
    brush.rect(34, 34, 1132, 1132, "corner");
    brush.noWash();

    brush.hatchStyle("2H", PALETTE.cottonShadow, 0.55);
    brush.hatch(9, 0, { rand: 0.08 });
    brush.rect(38, 38, 1124, 1124, "corner");
    brush.noHatch();

    brush.hatchStyle("2H", "#E2CCA0", 0.45);
    brush.hatch(11, 90, { rand: 0.06 });
    brush.rect(38, 38, 1124, 1124, "corner");
    brush.noHatch();

    brush.wiggle(2);
    for (const sx of [196, 364, 528, 694, 858, 1020]) {
      brush.set("HB", PALETTE.cottonShadow, 0.68);
      brush.line(sx + random(-3, 3), 36, sx + random(-3, 3), 1164);
    }
    brush.noField();
  }

  function drawDyedPanelsGround() {
    const panelScheme = [
      ["crimson", "indigo", "brown", "crimson"],
      ["indigo", "crimson", "brown", "indigo"],
      ["brown", "crimson", "indigo", "brown"],
      ["crimson", "indigo", "UNDYED", "crimson"],
      ["indigo", "brown", "crimson", "indigo"]
    ];

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (c === UNDYED_COL && r === UNDYED_ROW) continue;
        const kind = panelScheme[r][c];
        const q = getPanelQuad(c, r, 3);
        const qIn = getPanelQuad(c, r, 10);

        resetBrush();
        brush.wash(kind === "crimson" ? PALETTE.puaCrimson : PALETTE.ironBrown, 195);
        drawQuadShape(q, 4);
        brush.noWash();

        const baseCol =
          kind === "crimson" ? PALETTE.puaDeep :
          kind === "indigo" ? PALETTE.nightIndigo : PALETTE.mudBrown;
        brush.wash(baseCol, 238);
        drawQuadShape(q, 2);
        brush.noWash();

        const massCol =
          kind === "crimson" ? "#5E1711" :
          kind === "indigo" ? "#131A28" : "#241109";
        brush.mass("charcoal", massCol, {
          precision: 0.34,
          strength: 0.85,
          gradient: 0.2,
          outline: true
        });
        drawQuadShape(qIn, 4);
        brush.noMass();

        brush.hatchStyle("charcoal", PALETTE.charcoalBlack, 0.85);
        brush.hatch(13, (c + r) % 2 === 0 ? 15 : -15, { rand: 0.16 });
        drawQuadShape(q, 2);
        brush.noHatch();
      }
    }
  }

  // Crisp, wobbly, luminous cream-reserve & brass-gold hand-dipped mudstick primitives!
  function stickLine(x1, y1, x2, y2, w = 1.0, col = PALETTE.creamReserve, haloCol = PALETTE.ochreHalo) {
    const d = dist(x1, y1, x2, y2);
    if (d < 2) return;
    const steps = max(2, floor(d / 18));
    const nx = -(y2 - y1) / d;
    const ny = (x2 - x1) / d;
    const pts = [];
    const seedOff = random(1000);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      let wob = (noise(seedOff + i * 0.45) - 0.5) * 4.4;
      if (i === 0 || i === steps) wob *= 0.35;
      pts.push([lerp(x1, x2, t) + nx * wob, lerp(y1, y2, t) + ny * wob]);
    }

    resetBrush();
    // 1. Subtle warm ochre/crimson mordant halo underneath
    if (haloCol) {
      brush.set("mud_crust", haloCol, w * 0.92);
      if (pts.length >= 3) brush.spline(pts, 0.35);
      else brush.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
    }
    // 2. Crisp luminous raw-cream / brass-gold hand-dipped mudstick stroke ON TOP!
    brush.set("mudstick", col, w * 1.05);
    if (pts.length >= 3) brush.spline(pts, 0.35);
    else brush.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
  }

  function stickPoly(pts, closed = false, w = 1.0, col = PALETTE.creamReserve, haloCol = PALETTE.ochreHalo) {
    for (let i = 0; i < pts.length - 1; i++) {
      stickLine(pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y, w, col, haloCol);
    }
    if (closed && pts.length > 2) {
      stickLine(pts[pts.length - 1].x, pts[pts.length - 1].y, pts[0].x, pts[0].y, w, col, haloCol);
    }
  }

  function stickDot(x, y, sz = 1.0, col = PALETTE.creamBright, haloCol = PALETTE.ochreHalo) {
    const jx = x + random(-1.2, 1.2);
    const jy = y + random(-1.2, 1.2);
    resetBrush();
    if (haloCol) {
      brush.wash(haloCol, 155);
      brush.circle(jx, jy, 4.8 * sz);
    }
    brush.wash(col, 250);
    brush.circle(jx, jy, 3.1 * sz);
    brush.noWash();
  }

  function stickDotLine(x1, y1, x2, y2, spacing = 15, sz = 0.9, col = PALETTE.creamBright, haloCol = PALETTE.ochreHalo) {
    const d = dist(x1, y1, x2, y2);
    const cnt = max(2, floor(d / spacing));
    for (let i = 0; i <= cnt; i++) {
      const t = i / cnt;
      stickDot(lerp(x1, x2, t), lerp(y1, y2, t), sz * random(0.86, 1.14), col, haloCol);
    }
  }

  function stickZigzag(x1, y1, x2, y2, amp = 8.5, pitch = 17, w = 0.88, col = PALETTE.creamReserve, haloCol = PALETTE.ochreHalo) {
    const d = dist(x1, y1, x2, y2);
    const steps = max(3, floor(d / pitch));
    const nx = -(y2 - y1) / max(1, d);
    const ny = (x2 - x1) / max(1, d);
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const s = i === 0 || i === steps ? 0 : i % 2 === 0 ? 1 : -1;
      pts.push({ x: lerp(x1, x2, t) + nx * amp * s, y: lerp(y1, y2, t) + ny * amp * s });
    }
    stickPoly(pts, false, w, col, haloCol);
  }

  function stickCircle(cx, cy, r, segs = 18, w = 0.95, col = PALETTE.brassBright, haloCol = PALETTE.puaCrimson) {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * 360;
      pts.push({ x: cx + r * cos(a), y: cy + r * sin(a) });
    }
    stickPoly(pts, true, w, col, haloCol);
  }

  function stickLozenge(cx, cy, rx, ry, w = 0.92, col = PALETTE.creamBright, haloCol = PALETTE.puaCrimson) {
    stickPoly(
      [
        { x: cx, y: cy - ry }, { x: cx + rx, y: cy },
        { x: cx, y: cy + ry }, { x: cx - rx, y: cy }
      ],
      true,
      w,
      col,
      haloCol
    );
  }

  function drawGridDivideBands() {
    for (let r = 0; r <= ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const p1 = gridNodes[r][c], p2 = gridNodes[r][c + 1];
        const touchesUndyed = c === UNDYED_COL && (r === UNDYED_ROW || r === UNDYED_ROW + 1);
        if (touchesUndyed) {
          stickLine(p1.x, p1.y, p2.x, p2.y, 0.85, PALETTE.mudBrown, PALETTE.brassGold);
          continue;
        }
        stickLine(p1.x, p1.y - 5.5, p2.x, p2.y - 5.5, 0.78, PALETTE.creamReserve, PALETTE.puaCrimson);
        stickLine(p1.x, p1.y + 5.5, p2.x, p2.y + 5.5, 0.78, PALETTE.creamReserve, PALETTE.puaCrimson);
        if ((r + c) % 2 === 0) stickDotLine(p1.x + 12, p1.y, p2.x - 12, p2.y, 16, 0.85, PALETTE.brassBright, PALETTE.puaDeep);
        else stickZigzag(p1.x + 8, p1.y, p2.x - 8, p2.y, 4.2, 14, 0.62, PALETTE.creamAged, PALETTE.ochreHalo);
      }
    }
    for (let c = 0; c <= COLS; c++) {
      for (let r = 0; r < ROWS; r++) {
        const p1 = gridNodes[r][c], p2 = gridNodes[r + 1][c];
        const touchesUndyed = r === UNDYED_ROW && (c === UNDYED_COL || c === UNDYED_COL + 1);
        if (touchesUndyed) {
          stickLine(p1.x, p1.y, p2.x, p2.y, 0.85, PALETTE.mudBrown, PALETTE.brassGold);
          continue;
        }
        stickLine(p1.x - 5.5, p1.y, p2.x - 5.5, p2.y, 0.78, PALETTE.creamReserve, PALETTE.puaCrimson);
        stickLine(p1.x + 5.5, p1.y, p2.x + 5.5, p2.y, 0.78, PALETTE.creamReserve, PALETTE.puaCrimson);
        if ((r + c) % 2 === 1) stickDotLine(p1.x, p1.y + 12, p2.x, p2.y - 12, 16, 0.85, PALETTE.creamBright, PALETTE.ochreHalo);
        else stickZigzag(p1.x, p1.y + 8, p2.x, p2.y - 8, 4.0, 15, 0.62, PALETTE.brassGold, PALETTE.puaCrimson);
      }
    }
  }

  // --- BORNEAN GAWAI & KAAMATAN RESERVE-DYED PANEL MOTIFS ---

  function drawPanelBrassGongs(q) {
    const beamL = quadPoint(q, 0.08, 0.16);
    const beamR = quadPoint(q, 0.92, 0.16);
    stickLine(beamL.x, beamL.y, beamR.x, beamR.y, 1.05, PALETTE.creamBright, PALETTE.brassGold);

    const gongs = [
      { u: 0.34, v: 0.56, r: q.w * 0.22 },
      { u: 0.72, v: 0.62, r: q.w * 0.18 }
    ];
    for (const g of gongs) {
      const c = quadPoint(q, g.u, g.v);
      const top = quadPoint(q, g.u, 0.16);
      stickLine(top.x - 10, top.y, c.x - g.r * 0.35, c.y - g.r * 0.92, 0.72, PALETTE.creamReserve, PALETTE.brassGold);
      stickLine(top.x + 10, top.y, c.x + g.r * 0.35, c.y - g.r * 0.92, 0.72, PALETTE.creamReserve, PALETTE.brassGold);
      stickCircle(c.x, c.y, g.r, 18, 0.95, PALETTE.brassBright, PALETTE.puaCrimson);
      stickCircle(c.x, c.y, g.r * 0.66, 14, 0.78, PALETTE.creamBright, PALETTE.brassGold);
      stickCircle(c.x, c.y, g.r * 0.26, 10, 0.85, PALETTE.brassBright, PALETTE.puaCrimson);
      stickDot(c.x, c.y, 1.35, PALETTE.creamBright, PALETTE.brassGold);
    }
  }

  function drawPanelBambooPansuh(q) {
    for (let i = 0; i < 3; i++) {
      const u1 = 0.22 + i * 0.24;
      const pBot = quadPoint(q, u1, 0.82);
      const pTop = quadPoint(q, u1 + 0.12, 0.28);
      const nx = 9, ny = 3.5;
      stickLine(pBot.x - nx, pBot.y + ny, pTop.x - nx, pTop.y + ny, 0.88, PALETTE.creamBright, PALETTE.bambooGreen);
      stickLine(pBot.x + nx, pBot.y - ny, pTop.x + nx, pTop.y - ny, 0.88, PALETTE.creamBright, PALETTE.bambooGreen);
      for (const t of [0.28, 0.62, 0.96]) {
        const mx = lerp(pBot.x, pTop.x, t);
        const my = lerp(pBot.y, pTop.y, t);
        stickLine(mx - nx - 2, my + ny, mx + nx + 2, my - ny, 0.78, PALETTE.brassBright, PALETTE.bambooGreen);
      }
      stickDotLine(pTop.x + 2, pTop.y - 8, pTop.x + 12, q.tl.y + 14, 12, 0.88, PALETTE.creamBright, PALETTE.brassGold);
    }
    const f1 = quadPoint(q, 0.1, 0.88);
    const f2 = quadPoint(q, 0.9, 0.88);
    stickZigzag(f1.x, f1.y, f2.x, f2.y, 8, 15, 0.88, PALETTE.brassBright, PALETTE.puaCrimson);
  }

  function drawPanelHarvestDancer(q) {
    const cx = q.cx;
    const head = quadPoint(q, 0.5, 0.34);
    stickLozenge(head.x, head.y, 13, 15, 0.9, PALETTE.creamBright, PALETTE.brassGold);
    for (const a of [-125, -105, -75, -55]) {
      stickLine(head.x, head.y - 14, head.x + cos(a) * 34, head.y - 14 + sin(a) * 34, 0.78, PALETTE.brassBright, PALETTE.puaCrimson);
    }
    const hip = quadPoint(q, 0.5, 0.62);
    stickLozenge(cx, lerp(head.y + 16, hip.y, 0.5), 22, 26, 0.95, PALETTE.creamBright, PALETTE.puaCrimson);
    stickDot(cx, lerp(head.y + 16, hip.y, 0.5), 1.15, PALETTE.brassBright, PALETTE.puaCrimson);

    const sh = quadPoint(q, 0.5, 0.44);
    stickPoly([
      quadPoint(q, 0.14, 0.36), quadPoint(q, 0.3, 0.48), sh,
      quadPoint(q, 0.7, 0.48), quadPoint(q, 0.86, 0.36)
    ], false, 0.92, PALETTE.creamBright, PALETTE.brassGold);
    for (const u of [0.18, 0.25, 0.75, 0.82]) {
      const sp = quadPoint(q, u, 0.43);
      stickLine(sp.x, sp.y, sp.x, sp.y + 20, 0.65, PALETTE.brassBright, PALETTE.puaCrimson);
    }
    stickPoly([hip, quadPoint(q, 0.34, 0.74), quadPoint(q, 0.3, 0.9)], false, 0.9, PALETTE.creamReserve, PALETTE.brassGold);
    stickPoly([hip, quadPoint(q, 0.66, 0.74), quadPoint(q, 0.72, 0.9)], false, 0.9, PALETTE.creamReserve, PALETTE.brassGold);
    stickDotLine(q.bl.x + 18, q.bl.y - 12, q.br.x - 18, q.br.y - 12, 16, 0.85, PALETTE.brassBright, PALETTE.puaDeep);
  }

  function drawPanelHornbill(q) {
    const c = quadPoint(q, 0.5, 0.52);
    stickLozenge(c.x, c.y, 26, 20, 0.95, PALETTE.creamBright, PALETTE.brassGold);
    stickPoly([
      quadPoint(q, 0.1, 0.24), quadPoint(q, 0.36, 0.36), c,
      quadPoint(q, 0.64, 0.36), quadPoint(q, 0.9, 0.24)
    ], false, 0.98, PALETTE.creamBright, PALETTE.puaCrimson);
    stickPoly([
      quadPoint(q, 0.14, 0.38), quadPoint(q, 0.38, 0.48), c,
      quadPoint(q, 0.62, 0.48), quadPoint(q, 0.86, 0.38)
    ], false, 0.8, PALETTE.brassBright, PALETTE.puaCrimson);

    const hd = quadPoint(q, 0.5, 0.28);
    stickCircle(hd.x, hd.y, 11, 10, 0.85, PALETTE.creamBright, PALETTE.brassGold);
    stickPoly([
      { x: hd.x - 8, y: hd.y - 2 }, { x: hd.x - 36, y: hd.y - 14 },
      { x: hd.x - 24, y: hd.y - 24 }, { x: hd.x - 6, y: hd.y - 10 }
    ], true, 0.88, PALETTE.brassBright, PALETTE.puaCrimson);

    const tailBot = quadPoint(q, 0.5, 0.88);
    stickLine(c.x - 8, c.y + 18, tailBot.x - 16, tailBot.y, 0.88, PALETTE.creamBright, PALETTE.brassGold);
    stickLine(c.x + 8, c.y + 18, tailBot.x + 16, tailBot.y, 0.88, PALETTE.creamBright, PALETTE.brassGold);
    stickLine(c.x - 12, lerp(c.y + 18, tailBot.y, 0.55), c.x + 12, lerp(c.y + 18, tailBot.y, 0.55), 0.9, PALETTE.brassBright, PALETTE.puaCrimson);
  }

  function drawPanelRattanDiamonds(q, rings = 3) {
    for (let i = 0; i < rings; i++) {
      const f = map(i, 0, rings, 0.42, 0.14);
      stickLozenge(
        q.cx, q.cy, q.w * f, q.h * f, 0.95 - i * 0.08,
        i % 2 === 0 ? PALETTE.creamBright : PALETTE.brassBright,
        PALETTE.puaCrimson
      );
    }
    stickDot(q.cx, q.cy, 1.35, PALETTE.brassBright, PALETTE.puaCrimson);
    for (const [u, v] of [[0.18, 0.18], [0.82, 0.18], [0.82, 0.82], [0.18, 0.82]]) {
      const pt = quadPoint(q, u, v);
      stickLozenge(pt.x, pt.y, 15, 13, 0.78, PALETTE.brassBright, PALETTE.puaCrimson);
      stickDot(pt.x, pt.y, 0.92, PALETTE.creamBright, PALETTE.puaDeep);
    }
  }

  function drawPanelBorneoStarsAndRuai(q) {
    for (const [u, v, sz] of [[0.24, 0.24, 1.15], [0.54, 0.18, 1.25], [0.8, 0.28, 1.0], [0.38, 0.38, 0.9], [0.7, 0.42, 0.95]]) {
      const p = quadPoint(q, u, v);
      stickLine(p.x - 10 * sz, p.y, p.x + 10 * sz, p.y, 0.68, PALETTE.brassBright, PALETTE.puaCrimson);
      stickLine(p.x, p.y - 10 * sz, p.x, p.y + 10 * sz, 0.68, PALETTE.brassBright, PALETTE.puaCrimson);
      stickDot(p.x, p.y, 1.0, PALETTE.creamBright, PALETTE.brassGold);
    }
    const roofL = quadPoint(q, 0.08, 0.68);
    const roofPeak = quadPoint(q, 0.5, 0.48);
    const roofR = quadPoint(q, 0.92, 0.68);
    stickPoly([roofL, roofPeak, roofR, roofL], false, 0.95, PALETTE.creamBright, PALETTE.brassGold);
    for (let i = 0; i < 5; i++) {
      const u = 0.16 + i * 0.17;
      const top = quadPoint(q, u, 0.68);
      const bot = quadPoint(q, u, 0.92);
      stickLine(top.x, top.y, bot.x, bot.y, 0.78, PALETTE.creamReserve, PALETTE.ironBrown);
      if (i < 4) {
        const win = quadPoint(q, u + 0.085, 0.76);
        stickDot(win.x, win.y, 1.15, PALETTE.brassBright, PALETTE.puaCrimson);
      }
    }
  }

  function drawPanelHarvestPadi(q) {
    for (let i = 0; i < 3; i++) {
      const u = 0.25 + i * 0.25;
      const bot = quadPoint(q, u, 0.9);
      const mid = quadPoint(q, u, 0.48);
      const tip = quadPoint(q, u + (i === 1 ? 0 : i === 0 ? -0.1 : 0.1), 0.14);
      stickPoly([bot, mid, tip], false, 0.88, PALETTE.brassBright, PALETTE.puaCrimson);
      for (let g = 1; g <= 4; g++) {
        const t = g / 5;
        const gx = lerp(mid.x, tip.x, t);
        const gy = lerp(mid.y, tip.y, t);
        stickDot(gx - 9, gy - 3, 0.9, PALETTE.creamBright, PALETTE.brassGold);
        stickDot(gx + 9, gy - 3, 0.9, PALETTE.creamBright, PALETTE.brassGold);
      }
    }
    const z1 = quadPoint(q, 0.08, 0.88);
    const z2 = quadPoint(q, 0.92, 0.88);
    stickZigzag(z1.x, z1.y, z2.x, z2.y, 7, 16, 0.82, PALETTE.creamReserve, PALETTE.puaCrimson);
  }

  function drawPanelZigzagRhythm(q, horizontal = true) {
    for (let i = 0; i <= 4; i++) {
      const t = map(i, 0, 4, 0.14, 0.86);
      const p1 = horizontal ? quadPoint(q, 0.08, t) : quadPoint(q, t, 0.08);
      const p2 = horizontal ? quadPoint(q, 0.92, t) : quadPoint(q, t, 0.92);
      if (i % 2 === 0) stickZigzag(p1.x, p1.y, p2.x, p2.y, 7.5, 16, 0.88, PALETTE.creamBright, PALETTE.puaCrimson);
      else stickDotLine(p1.x, p1.y, p2.x, p2.y, 15, 0.95, PALETTE.brassBright, PALETTE.puaDeep);
    }
  }

  function drawAllPanelMotifs() {
    drawPanelRattanDiamonds(getPanelQuad(0, 0, 16), 3);
    drawPanelBorneoStarsAndRuai(getPanelQuad(1, 0, 16));
    drawPanelBrassGongs(getPanelQuad(2, 0, 16));
    drawPanelZigzagRhythm(getPanelQuad(3, 0, 16), true);

    drawPanelHarvestDancer(getPanelQuad(0, 1, 16));
    drawPanelHornbill(getPanelQuad(1, 1, 16));
    drawPanelBambooPansuh(getPanelQuad(2, 1, 16));
    drawPanelRattanDiamonds(getPanelQuad(3, 1, 16), 3);

    drawPanelBrassGongs(getPanelQuad(0, 2, 16));
    drawPanelHarvestPadi(getPanelQuad(1, 2, 16));
    drawPanelHarvestDancer(getPanelQuad(2, 2, 16));
    drawPanelBorneoStarsAndRuai(getPanelQuad(3, 2, 16));

    drawPanelBambooPansuh(getPanelQuad(0, 3, 16));
    drawPanelRattanDiamonds(getPanelQuad(1, 3, 16), 2);
    // (2, 3) stays pure raw undyed cotton with a single golden harvest dot!
    drawPanelZigzagRhythm(getPanelQuad(3, 3, 16), false);

    drawPanelZigzagRhythm(getPanelQuad(0, 4, 15), true);
    drawPanelBrassGongs(getPanelQuad(1, 4, 15));
    drawPanelHornbill(getPanelQuad(2, 4, 15));
    drawPanelHarvestPadi(getPanelQuad(3, 4, 15));
  }

  function drawUndyedHarvestPanel() {
    const q = getPanelQuad(UNDYED_COL, UNDYED_ROW, 2);

    resetBrush();
    brush.wash(PALETTE.cottonRaw, 250);
    drawQuadShape(q, 2);
    brush.noWash();

    brush.hatchStyle("2H", PALETTE.cottonShadow, 0.52);
    brush.hatch(7.5, 0, { rand: 0.05 });
    drawQuadShape(q, 1);
    brush.noHatch();
    brush.hatchStyle("2H", "#E3CFA6", 0.46);
    brush.hatch(8.5, 90, { rand: 0.05 });
    drawQuadShape(q, 1);
    brush.noHatch();

    const corners = [q.tl, q.tr, q.br, q.bl];
    for (let i = 0; i < 4; i++) {
      const p1 = corners[i], p2 = corners[(i + 1) % 4];
      resetBrush();
      brush.set("mud_crust", PALETTE.brassGold, 0.8);
      brush.line(p1.x, p1.y, p2.x, p2.y);
      brush.set("charcoal", PALETTE.mudBrown, 1.05);
      brush.line(p1.x, p1.y, p2.x, p2.y);
    }

    // THE SINGLE GOLDEN HARVEST DOT (poignant sanctuary seed of Gawai & Kaamatan abundance)
    const dotPos = quadPoint(q, 0.52, 0.49);
    resetBrush();
    brush.wash(PALETTE.brassGold, 255);
    brush.circle(dotPos.x, dotPos.y, 7.5);
    brush.noWash();
    brush.set("mud_crust", "#C47A18", 0.85);
    brush.circle(dotPos.x, dotPos.y, 8.2, 0.25);
    brush.set("cpencil", PALETTE.creamBright, 0.65);
    brush.circle(dotPos.x - 1.5, dotPos.y - 1.5, 2.2);
  }

  function drawTextileFinish() {
    const qU = getPanelQuad(UNDYED_COL, UNDYED_ROW, -14);
    resetBrush();
    brush.set("spray", PALETTE.brassGold, 0.42);
    for (let i = 0; i < 24; i++) {
      const rx = random(70, 1130);
      const ry = random(70, 1130);
      if (rx > qU.tl.x && rx < qU.tr.x && ry > qU.tl.y && ry < qU.bl.y) continue;
      brush.line(rx, ry, rx + random(-16, 16), ry + random(-16, 16));
    }

    const tl = gridNodes[0][0], tr = gridNodes[0][COLS];
    const bl = gridNodes[ROWS][0], br = gridNodes[ROWS][COLS];
    for (let i = 0; i <= 66; i++) {
      const t = i / 66;
      const tx = lerp(tl.x, tr.x, t) + random(-2, 2);
      const ty = lerp(tl.y, tr.y, t);
      brush.set("HB", PALETTE.cottonShadow, 0.75);
      brush.line(tx, ty - 6, tx + random(-3, 3), ty - random(18, 28));

      const bx = lerp(bl.x, br.x, t) + random(-2, 2);
      const by = lerp(bl.y, br.y, t);
      brush.line(bx, by + 6, bx + random(-3, 3), by + random(18, 28));
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(8909);
    noiseSeed(8909);

    buildGrid();
    drawWovenCottonGround();
    drawDyedPanelsGround();
    drawGridDivideBands();
    drawAllPanelMotifs();
    drawUndyedHarvestPanel();
    drawTextileFinish();

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
