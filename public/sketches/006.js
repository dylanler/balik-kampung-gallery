(function () {
  // Scene 006: Sarawak Kolo Mee & Kopi Peng (Mee Kolok Pagi di Kuching)
  // Style: Cobalt-Blue Kiln-Bled Transferware Bowl (Ref 017) — Museum Ceramic Edition

  const CX = 600;
  const CY = 600;
  const R_PLATE = 510;
  const R_RIM_LINE = 502;
  const R_BORDER_OUTER = 484;
  const R_BORDER_INNER = 384;
  const R_WELL_RING = 368;
  const R_SCENE = 358;

  const COL_TABLE = "#D3DBE0";
  const COL_TABLE_DARK = "#BCC7CF";
  const COL_TABLE_LIGHT = "#E2E8EC";
  const COL_PORCELAIN = "#FAF5EA";
  const COL_PORCELAIN_SHADE = "#EAE2D0";
  const COL_COBALT_DEEP = "#15326B";
  const COL_COBALT_MAIN = "#1E458F";
  const COL_COBALT_MID = "#2D59A8";
  const COL_COBALT_SOFT = "#557EC2";
  const COL_COBALT_BLEED = "#335FAD";

  const COL_NOODLE = "#E8C36A";
  const COL_NOODLE_SHADE = "#C7983C";
  const COL_CHARSIU = "#B83333";
  const COL_SCALLION = "#387246";
  const COL_KOPI = "#6A4329";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    brush.add("stippleTip", {
      type: "custom",
      weight: 2.2,
      scatter: 2.8,
      opacity: 195,
      spacing: 2.6,
      pressure: [0.8, 1.2, 0.8],
      tip: (_m) => {
        _m.rect(-0.75, -0.75, 1.5, 1.5);
      },
      rotate: "random",
      markerTip: false,
      noise: 0.25,
    });
  }

  function resetBrush() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noField();
  }

  function poly(pts, curv = 0) {
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
  }

  function ringPts(cx, cy, r, n = 96) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (360 / n) * i;
      pts.push([cx + cos(a) * r, cy + sin(a) * r]);
    }
    return pts;
  }

  function drawRing(cx, cy, r, br, col, w, n = 96) {
    resetBrush();
    brush.set(br, col, w);
    poly(ringPts(cx, cy, r, n), 0);
  }

  function washPoly(pts, col, alpha = 255, curv = 0) {
    resetBrush();
    brush.wash(col, alpha);
    poly(pts, curv);
    brush.noWash();
  }

  function glazePoly(pts, col, alpha = 105, bleed = 0.2, curv = 0.15) {
    resetBrush();
    brush.fill(col, alpha);
    brush.fillBleed(bleed, "out");
    brush.fillTexture(0.32, 0.18);
    poly(pts, curv);
    brush.noFill();
  }

  function ellipsePts(cx, cy, rx, ry, rot = 0, n = 32) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (360 / n) * i;
      const u = rx * cos(a), v = ry * sin(a);
      pts.push([cx + u * cos(rot) - v * sin(rot), cy + u * sin(rot) + v * cos(rot)]);
    }
    return pts;
  }

  function drawTableAndPorcelainBase() {
    background(COL_TABLE);

    // Painterly pale cool kopitiam table washes
    resetBrush();
    brush.fill(COL_TABLE_DARK, 36);
    brush.fillBleed(0.42, "out");
    brush.fillTexture(0.35, 0.12);
    for (let i = 0; i < 5; i++) {
      brush.rect(600, 110 + i * 245, 1300, 115, "center");
    }
    brush.fill(COL_TABLE_LIGHT, 40);
    for (let i = 0; i < 4; i++) {
      brush.rect(600, 220 + i * 255, 1300, 88, "center");
    }
    brush.noFill();

    brush.set("2H", "#AAB6C0", 0.65);
    for (let i = 0; i < 34; i++) {
      const y = random(20, 1180);
      brush.spline([[random(-20, 260), y], [600, y + random(-5, 5)], [random(940, 1220), y + random(-4, 4)]], 0.3);
    }

    // Soft layered drop shadow beneath the porcelain charger
    resetBrush();
    brush.fill("#8694A2", 52);
    brush.fillBleed(0.62, "out");
    brush.circle(CX + 22, CY + 26, R_PLATE + 8, 0.04);
    brush.fill("#6C7B8C", 58);
    brush.fillBleed(0.38, "out");
    brush.circle(CX + 12, CY + 14, R_PLATE - 2, 0.03);
    brush.noFill();

    // Milky glazed white ceramic plate base
    resetBrush();
    brush.wash(COL_PORCELAIN_SHADE, 255);
    brush.circle(CX, CY, R_PLATE, 0.02);
    brush.wash(COL_PORCELAIN, 255);
    brush.circle(CX + 2, CY + 2, R_PLATE - 8, 0.02);
    brush.noWash();

    // Soft kiln-bled cobalt underpainting halos around border scroll band & central scene!
    resetBrush();
    brush.fill(COL_COBALT_BLEED, 32);
    brush.fillBleed(0.7, "out");
    brush.fillTexture(0.35, 0.15);
    for (let i = 0; i < 24; i++) {
      const a = i * 15 + 5;
      const r = (R_BORDER_INNER + R_BORDER_OUTER) * 0.5;
      brush.circle(CX + cos(a) * r, CY + sin(a) * r, 34, 0.25);
    }
    brush.circle(512, 650, 124, 0.3);
    brush.circle(782, 578, 86, 0.3);
    brush.circle(585, 428, 96, 0.3);
    brush.noFill();
  }

  function drawTransferwareBorder() {
    // Full crisp closed concentric cobalt transferware framing rings!
    drawRing(CX, CY, R_RIM_LINE, "rotring", COL_COBALT_MAIN, 1.35);

    // Scalloped radial rim ticks between outer border and plate edge
    resetBrush();
    brush.set("pen", COL_COBALT_MAIN, 0.72);
    for (let i = 0; i < 96; i++) {
      const a = i * (360 / 96);
      const r1 = R_BORDER_OUTER + 3;
      const r2 = i % 2 === 0 ? R_RIM_LINE - 3 : R_BORDER_OUTER + 10;
      brush.line(CX + cos(a) * r1, CY + sin(a) * r1, CX + cos(a) * r2, CY + sin(a) * r2);
    }

    // Outer & inner border double rings
    drawRing(CX, CY, R_BORDER_OUTER, "rotring", COL_COBALT_DEEP, 1.45);
    drawRing(CX, CY, R_BORDER_INNER, "rotring", COL_COBALT_DEEP, 1.45);
    drawRing(CX, CY, R_BORDER_OUTER - 6, "pen", COL_COBALT_MAIN, 0.75);
    drawRing(CX, CY, R_BORDER_INNER + 6, "pen", COL_COBALT_MAIN, 0.75);

    // Dense copperplate concentric engraved background lines filling the border band!
    for (let r = R_BORDER_INNER + 12; r <= R_BORDER_OUTER - 12; r += 6.5) {
      drawRing(CX, CY, r, "pen", COL_COBALT_SOFT, 0.45, 84);
    }

    // 24 Repeating sculpted porcelain transferware curled wave-scroll units!
    const numScrolls = 24;
    const stepA = 360 / numScrolls;
    const rLow = R_BORDER_INNER + 9;
    const rHigh = R_BORDER_OUTER - 9;
    const rMid = (rLow + rHigh) * 0.5;

    for (let i = 0; i < numScrolls; i++) {
      const a0 = i * stepA;
      // Creamy porcelain reserve crest so each scroll leaps off the engraved cobalt ground!
      const crest = [];
      for (let t = 0; t <= 1; t += 0.1) {
        const a = a0 + t * stepA * 0.85;
        const r = rLow + sin(t * 115) * (rHigh - rLow) * 0.85;
        crest.push([CX + cos(a) * r, CY + sin(a) * r]);
      }
      for (let t = 1; t >= 0; t -= 0.12) {
        const a = a0 + t * stepA * 0.55;
        const r = rLow + t * (rHigh - rLow) * 0.42;
        crest.push([CX + cos(a) * r, CY + sin(a) * r]);
      }
      washPoly(crest, COL_PORCELAIN, 244, 0.45);

      // Deep cobalt S-scroll + spiral curl spine
      const scrollPts = [];
      for (let k = 0; k <= 14; k++) {
        const t = k / 14;
        if (t < 0.6) {
          const u = t / 0.6;
          const a = a0 + u * stepA * 0.88;
          const r = lerp(rLow + 4, rHigh - 8, pow(u, 0.85));
          scrollPts.push([CX + cos(a) * r, CY + sin(a) * r]);
        } else {
          const u = (t - 0.6) / 0.4;
          const cA = a0 + stepA * 0.68;
          const scx = CX + cos(cA) * (rMid + 8);
          const scy = CY + sin(cA) * (rMid + 8);
          const wA = cA + 90 + u * 330;
          const sR = lerp(22, 4, u);
          scrollPts.push([scx + cos(wA) * sR, scy + sin(wA) * sR]);
        }
      }
      resetBrush();
      brush.set("rotring", COL_COBALT_DEEP, 1.25);
      brush.spline(scrollPts, 0.5);

      brush.set("pen", COL_COBALT_MAIN, 0.65);
      for (let off = 1; off <= 2; off++) {
        const rib = [];
        for (let k = 0; k <= 8; k++) {
          const t = k / 8;
          const a = a0 + t * stepA * (0.72 - off * 0.12);
          const r = lerp(rLow + 5 + off * 8, rHigh - 11 - off * 9, sin(t * 90));
          rib.push([CX + cos(a) * r, CY + sin(a) * r]);
        }
        brush.spline(rib, 0.45);
      }

      if (i % 3 === 0) {
        const ba = a0 + stepA * 0.34;
        washPoly(ellipsePts(CX + cos(ba) * rMid, CY + sin(ba) * rMid, 5.2, 5.2, 0, 10), COL_CHARSIU, 215);
      }
    }

    // Inner well double ring + cobalt pearl beads
    drawRing(CX, CY, R_WELL_RING, "rotring", COL_COBALT_DEEP, 1.35);
    drawRing(CX, CY, R_WELL_RING - 6, "pen", COL_COBALT_MAIN, 0.72);
    const rBead = (R_BORDER_INNER + R_WELL_RING) * 0.5;
    for (let i = 0; i < 72; i++) {
      const a = i * 5;
      washPoly(ellipsePts(CX + cos(a) * rBead, CY + sin(a) * rBead, 2.5, 2.5, 0, 8), COL_COBALT_DEEP, 235);
    }
  }

  function drawKuchingShophouseBackdrop() {
    // Soft engraved Kuching shophouse louvered arches & kopitiam table line inside medallion
    resetBrush();
    brush.set("pen", COL_COBALT_MAIN, 0.62);
    brush.line(252, 622, 948, 622);
    brush.set("pen", COL_COBALT_SOFT, 0.48);
    brush.line(258, 634, 942, 634);

    // Three heritage Kuching colonial five-foot-way arched timber windows
    const drawArchWin = (wx, wy, w, h) => {
      const pts = [];
      for (let a = 180; a <= 360; a += 15) {
        pts.push([wx + cos(a) * (w / 2), wy + sin(a) * (w * 0.46)]);
      }
      resetBrush();
      brush.set("rotring", COL_COBALT_MID, 0.75);
      brush.spline(pts, 0.4);
      brush.line(wx - w / 2, wy, wx - w / 2, wy + h);
      brush.line(wx + w / 2, wy, wx + w / 2, wy + h);
      // Center mullion & horizontal jalousie louvers
      brush.set("pen", COL_COBALT_SOFT, 0.45);
      brush.line(wx, wy - w * 0.44, wx, wy + h);
      for (let ly = wy + 12; ly < wy + h - 8; ly += 13) {
        brush.line(wx - w * 0.44, ly, wx + w * 0.44, ly);
      }
    };
    drawArchWin(454, 368, 120, 178);
    drawArchWin(596, 336, 132, 206);
    drawArchWin(738, 368, 120, 178);

    // Stippled cobalt tropical haze along upper archway sky
    brush.set("stippleTip", COL_COBALT_SOFT, 0.85);
    for (let y = 264; y < 342; y += 14) {
      const span = Math.sqrt(Math.max(0, 342 * 342 - (y - CY) * (y - CY))) - 18;
      if (span > 40) brush.line(CX - span, y, CX + span, y);
    }
  }

  function drawAuthenticRoosterMotif(cx, cy) {
    // Proud iconic Malaysian-Chinese "Rooster Bowl" rooster (striding left with raised tail & comb!)
    // Emerald banana leaf spray on left
    resetBrush();
    brush.set("pen", COL_SCALLION, 1.25);
    brush.spline([[cx - 94, cy + 36], [cx - 82, cy + 4], [cx - 60, cy - 18]], 0.5);
    brush.spline([[cx - 90, cy + 36], [cx - 102, cy + 8], [cx - 94, cy - 14]], 0.5);
    // Tiny crimson peony blossom on far left
    washPoly(ellipsePts(cx - 118, cy + 16, 12, 10), COL_CHARSIU, 215);
    washPoly(ellipsePts(cx - 114, cy + 14, 5, 4), "#F4C28C", 215);

    // Proud arched rooster neck, breast, and body!
    const body = [
      [cx - 46, cy - 14], [cx - 38, cy - 28], [cx - 28, cy - 26], [cx - 20, cy - 8],
      [cx + 6, cy - 6], [cx + 28, cy + 4], [cx + 22, cy + 26], [cx - 4, cy + 32],
      [cx - 30, cy + 24], [cx - 44, cy + 6],
    ];
    washPoly(body, COL_CHARSIU, 235, 0.35);
    // Bright ochre golden hackle feathers on neck
    washPoly([[cx - 40, cy - 20], [cx - 24, cy - 18], [cx - 18, cy + 4], [cx - 38, cy + 2]], "#E6A844", 215, 0.25);
    // Crimson scalloped comb & wattle + sharp beak facing left!
    washPoly([[cx - 44, cy - 30], [cx - 39, cy - 40], [cx - 33, cy - 35], [cx - 28, cy - 41], [cx - 24, cy - 28]], COL_CHARSIU, 250);
    washPoly([[cx - 46, cy - 24], [cx - 58, cy - 20], [cx - 45, cy - 17]], "#D99432", 250); // beak
    washPoly(ellipsePts(cx - 38, cy - 23, 2.2, 2.2, 0, 8), COL_COBALT_DEEP, 255); // eye

    // Iconic sweeping glossy deep-cobalt tail plumes arching proudly upward!
    resetBrush();
    brush.set("rotring", COL_COBALT_DEEP, 1.65);
    brush.spline([[cx + 16, cy + 2], [cx + 42, cy - 22], [cx + 68, cy - 16], [cx + 76, cy - 2]], 0.65);
    brush.spline([[cx + 20, cy + 8], [cx + 48, cy - 10], [cx + 72, cy + 2], [cx + 76, cy + 16]], 0.65);
    brush.spline([[cx + 18, cy + 16], [cx + 44, cy + 6], [cx + 66, cy + 20]], 0.65);
    // Wing feather contour & striding rooster legs
    brush.set("rotring", COL_COBALT_DEEP, 0.95);
    brush.spline([[cx - 18, cy + 8], [cx + 2, cy + 16], [cx + 18, cy + 12]], 0.5);
    brush.line(cx - 18, cy + 28, cx - 24, cy + 48);
    brush.line(cx - 4, cy + 28, cx + 2, cy + 48);
    brush.line(cx - 32, cy + 48, cx - 18, cy + 48);
    brush.line(cx - 4, cy + 48, cx + 10, cy + 48);
  }

  function drawKoloMeeRoosterBowl() {
    const bx = 508, by = 674;

    // Ground contact shadow beneath ceramic bowl in cobalt stippleTip
    resetBrush();
    brush.set("stippleTip", COL_COBALT_MAIN, 1.05);
    for (let y = 794; y <= 838; y += 8) {
      const w = lerp(175, 96, (y - 794) / 44);
      brush.line(bx - w, y, bx + w + 28, y);
    }

    const foot = [[bx - 94, by + 116], [bx + 94, by + 116], [bx + 80, by + 146], [bx - 80, by + 146]];
    const bowlBody = [
      [bx - 212, by - 48], [bx + 212, by - 48],
      [bx + 190, by + 34], [bx + 136, by + 98], [bx + 88, by + 124],
      [bx - 88, by + 124], [bx - 136, by + 98], [bx - 190, by + 34],
    ];
    washPoly(foot, COL_PORCELAIN, 255);
    washPoly(bowlBody, COL_PORCELAIN, 255, 0.22);

    // Kiln-bled cobalt shading on bowl curvature + stipple shading
    glazePoly(
      [[bx + 62, by - 44], [bx + 206, by - 44], [bx + 182, by + 34], [bx + 128, by + 96], [bx + 78, by + 122], [bx + 14, by + 122]],
      COL_COBALT_SOFT,
      82,
      0.22,
      0.16
    );
    resetBrush();
    brush.set("stippleTip", COL_COBALT_MAIN, 0.9);
    for (let k = 0; k < 10; k++) {
      const y = by - 26 + k * 14;
      brush.line(lerp(bx + 70, bx + 20, k / 10), y, lerp(bx + 196, bx + 88, k / 10), y);
    }

    // Proud painted Rooster Bowl motif!
    drawAuthenticRoosterMotif(bx + 2, by + 56);

    // Classic cobalt transferware rim lines & bowl outline
    resetBrush();
    brush.set("rotring", COL_COBALT_DEEP, 1.35);
    poly(bowlBody, 0.22);
    poly(foot, 0);
    brush.set("rotring", COL_COBALT_MAIN, 0.95);
    brush.spline([[bx - 208, by - 28], [bx, by - 8], [bx + 208, by - 28]], 0.4);

    // Bowl opening & lush mound of crimped curly golden Sarawak Kolo Mee!
    const mouth = ellipsePts(bx, by - 48, 212, 64, 0, 40);
    washPoly(mouth, "#F2E9D6", 255);
    const noodleMound = ellipsePts(bx, by - 64, 192, 84, -2, 36);
    washPoly(noodleMound, COL_NOODLE, 248, 0.3);
    glazePoly(ellipsePts(bx + 18, by - 48, 170, 62), COL_NOODLE_SHADE, 130, 0.14);
    glazePoly(ellipsePts(bx - 36, by - 86, 130, 46), "#FAE6AC", 155, 0.12);

    // 58 finely crimped wavy kolo mee strands in crisp cobalt & toasted amber!
    resetBrush();
    for (let s = 0; s < 58; s++) {
      const sx = bx - 160 + (s % 12) * 29 + random(-10, 10);
      const sy = by - 112 + Math.floor(s / 12) * 21 + random(-7, 7);
      if (Math.hypot((sx - bx) / 178, (sy - (by - 64)) / 74) > 0.92) continue;
      const pts = [];
      const dir = random(-32, 32);
      for (let k = 0; k <= 6; k++) {
        const u = (k - 3) * 10.5;
        const v = (k % 2 === 0 ? -5.5 : 5.5) + random(-1.4, 1.4);
        pts.push([sx + u * cos(dir) - v * sin(dir), sy + u * sin(dir) + v * cos(dir)]);
      }
      brush.set("rotring", s % 3 === 0 ? "#8A5B1A" : COL_COBALT_MAIN, 0.62);
      brush.spline(pts, 0.85);
    }

    // Fanned slices of ruby-rimmed Char Siu (barbecued pork) glistening atop right side of noodles!
    const slices = [
      { x: bx + 54, y: by - 96, rx: 48, ry: 22, rot: -20 },
      { x: bx + 88, y: by - 74, rx: 50, ry: 23, rot: -6 },
      { x: bx + 72, y: by - 48, rx: 46, ry: 21, rot: 12 },
      { x: bx + 20, y: by - 106, rx: 44, ry: 20, rot: -32 },
    ];
    for (const s of slices) {
      const outer = ellipsePts(s.x, s.y, s.rx, s.ry, s.rot, 22);
      const meat = ellipsePts(s.x, s.y, s.rx - 7, s.ry - 5, s.rot, 20);
      washPoly(outer, COL_CHARSIU, 255);
      washPoly(meat, "#EBC0A4", 245);
      glazePoly(meat, COL_CHARSIU, 95, 0.06);
      resetBrush();
      brush.set("rotring", COL_COBALT_DEEP, 0.68);
      poly(outer, 0.2);
    }

    // Minced pork crumbles, crispy fried golden shallots & vivid green scallion rings!
    for (let i = 0; i < 24; i++) {
      const sx = bx - 106 + random(0, 128), sy = by - 102 + random(0, 72);
      washPoly(ellipsePts(sx, sy, random(5, 9), random(4, 7), random(0, 180), 8), i % 2 ? "#A67536" : "#CC9D52", 235);
    }
    const scallions = [
      [bx - 48, by - 84], [bx - 20, by - 64], [bx + 10, by - 72], [bx - 70, by - 60],
      [bx - 32, by - 44], [bx + 24, by - 40], [bx - 92, by - 74], [bx - 6, by - 94],
      [bx + 40, by - 62], [bx - 56, by - 36], [bx + 2, by - 50], [bx - 78, by - 44],
    ];
    for (const [gx, gy] of scallions) {
      const ring = ellipsePts(gx, gy, 10.5, 6.8, random(-30, 30), 14);
      washPoly(ring, COL_SCALLION, 245);
      washPoly(ellipsePts(gx, gy, 4.6, 3, 0, 8), "#C4E6BA", 230);
      resetBrush();
      brush.set("rotring", COL_COBALT_DEEP, 0.45);
      poly(ring);
    }

    // Pair of classic crimson red kopitiam chopsticks resting gracefully along the front-left rim (not blocking noodles!)
    const cs1 = [[bx - 224, by - 38], [bx + 92, by - 2], [bx + 94, by + 6], [bx - 222, by - 22]];
    const cs2 = [[bx - 216, by - 12], [bx + 102, by + 16], [bx + 104, by + 24], [bx - 214, by + 4]];
    washPoly(cs1, COL_CHARSIU, 250);
    washPoly(cs2, "#9B2323", 250);
    resetBrush();
    brush.set("rotring", COL_COBALT_DEEP, 0.72);
    poly(cs1);
    poly(cs2);

    // Rising engraved cobalt steam curls drifting upward past the Kuching shophouse arches!
    brush.set("pen", COL_COBALT_MID, 0.62);
    brush.spline([[bx - 68, by - 135], [bx - 86, by - 186], [bx - 52, by - 238], [bx - 74, by - 286]], 0.78);
    brush.spline([[bx + 6, by - 144], [bx + 28, by - 198], [bx - 4, by - 256], [bx + 18, by - 306]], 0.78);
    brush.spline([[bx + 76, by - 126], [bx + 94, by - 174], [bx + 66, by - 224]], 0.78);
  }

  function drawIcedKopiPengAndChiliDish() {
    const gx = 792, gy = 588;
    const glass = [
      [gx - 58, gy - 144], [gx + 58, gy - 144],
      [gx + 46, gy + 106], [gx - 46, gy + 106],
    ];
    washPoly(glass, COL_PORCELAIN, 245);
    const kopiFill = [
      [gx - 52, gy - 102], [gx + 52, gy - 102],
      [gx + 42, gy + 96], [gx - 42, gy + 96],
    ];
    washPoly(kopiFill, COL_KOPI, 215);
    glazePoly(
      [[gx - 46, gy + 24], [gx + 46, gy + 24], [gx + 42, gy + 94], [gx - 42, gy + 94]],
      "#E8D5B4",
      185,
      0.16
    );

    // Floating sparkling ice cubes
    for (const [ix, iy, rot] of [[gx - 22, gy - 84, 14], [gx + 14, gy - 78, -18], [gx - 4, gy - 54, 8]]) {
      const cube = [[ix - 15, iy - 13], [ix + 15, iy - 13], [ix + 15, iy + 13], [ix - 15, iy + 13]].map(([u, v]) => [
        ix + (u - ix) * cos(rot) - (v - iy) * sin(rot),
        iy + (u - ix) * sin(rot) + (v - iy) * cos(rot),
      ]);
      washPoly(cube, "#F6F2E8", 185);
      resetBrush();
      brush.set("rotring", COL_COBALT_MAIN, 0.55);
      poly(cube);
    }

    resetBrush();
    brush.set("rotring", COL_COBALT_DEEP, 0.9);
    poly(glass);
    brush.set("pen", COL_COBALT_MAIN, 0.6);
    for (const dx of [-34, -12, 12, 34]) {
      brush.line(gx + dx, gy - 138, gx + dx * 0.78, gy + 98);
    }
    poly(ellipsePts(gx, gy - 144, 58, 16, 0, 26));
    brush.set("rotring", COL_CHARSIU, 1.85);
    brush.spline([[gx - 8, gy + 65], [gx + 14, gy - 146], [gx + 22, gy - 188], [gx + 68, gy - 208]], 0.25);

    brush.set("stippleTip", COL_COBALT_MAIN, 0.8);
    brush.line(gx + 30, gy - 95, gx + 26, gy + 88);

    // Small porcelain saucer of Kuching pickled green chilies (cili jeruk)
    const cx = 744, cy = 776;
    const dish = ellipsePts(cx, cy, 62, 26, 0, 26);
    washPoly(dish, COL_PORCELAIN, 255);
    washPoly(ellipsePts(cx, cy + 2, 46, 17), "#E8D7AA", 185);
    for (const [px, py] of [[cx - 22, cy - 2], [cx - 4, cy + 4], [cx + 16, cy - 3], [cx + 28, cy + 5], [cx - 10, cy - 7]]) {
      washPoly(ellipsePts(px, py, 9.5, 5.2, random(-25, 25), 12), COL_SCALLION, 240);
      resetBrush();
      brush.set("rotring", COL_COBALT_DEEP, 0.45);
      poly(ellipsePts(px, py, 9.5, 5.2, 0, 12));
    }
    resetBrush();
    brush.set("rotring", COL_COBALT_DEEP, 0.95);
    poly(dish);
  }

  function drawGlazeFinish() {
    resetBrush();
    brush.set("2H", "#FFFFFF", 2.0);
    brush.arc(CX, CY, R_PLATE - 14, 198, 258);
    brush.set("2H", "#FFFDF7", 1.2);
    brush.arc(CX, CY, R_WELL_RING + 4, 205, 252);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(606);
    noiseSeed(606);

    drawTableAndPorcelainBase();
    drawTransferwareBorder();
    drawKuchingShophouseBackdrop();
    drawKoloMeeRoosterBowl();
    drawIcedKopiPengAndChiliDish();
    drawGlazeFinish();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
