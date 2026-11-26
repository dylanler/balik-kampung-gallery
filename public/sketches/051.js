// Scene 051: Bare Bulbs & Canopies of the Pasar Malam (Suasana Meriah Pasar Malam)
// Style: Anamorphic Teal-and-Orange Cinema Frame (ref 064)
(function () {
  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function poly(pts, close = true, curv = 0.06) {
    if (!pts || pts.length < 2) return;
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(close);
  }

  function filled(pts, col, opacity = 255, solid = true, curv = 0.04) {
    brush.noStroke();
    brush.noHatch();
    if (solid) {
      brush.noFill();
      brush.wash(col, opacity);
    } else {
      brush.noWash();
      brush.fill(col, opacity);
    }
    poly(pts, true, curv);
    brush.noWash();
    brush.noFill();
  }

  function contour(pts, col = "#09181D", weight = 1.0, tip = "pen", close = false) {
    brush.noFill();
    brush.noWash();
    brush.set(tip, col, weight);
    poly(pts, close, 0.05);
  }

  function drawPalm(bx, by, lean, h) {
    brush.noFill();
    brush.noWash();
    brush.set("charcoal", "#051419", 2.6);
    const tx = bx + lean * 28;
    const ty = by - h;
    brush.spline([[bx, by], [bx + lean * 15, by - h * 0.48], [tx, ty]], 0.5);
    const fronds = [-165, -135, -100, -58, -22, 12, 160];
    brush.set("pen", "#081C23", 1.15);
    for (const ang of fronds) {
      const len = random(72, 125);
      const ex = tx + cos(ang) * len;
      const ey = ty + sin(ang) * len + 32;
      const mx = lerp(tx, ex, 0.52);
      const my = lerp(ty, ey, 0.52) - 22;
      brush.spline([[tx, ty], [mx, my], [ex, ey]], 0.55);
      for (let k = 1; k <= 7; k++) {
        const t = k / 8;
        const px = lerp(lerp(tx, mx, t), lerp(mx, ex, t), t);
        const py = lerp(lerp(ty, my, t), lerp(my, ey, t), t);
        brush.line(px, py, px + cos(ang + 68) * 18, py + 17);
      }
    }
  }

  function drawShopper(cx, footY, h, col, rimCol, rimSide, opts = {}) {
    const w = h * (opts.broad ? 0.36 : 0.31);
    const headR = h * 0.095;
    const headY = footY - h * 0.90;
    const neckY = footY - h * 0.80;
    const waistY = footY - h * 0.44;
    const kneeY = footY - h * 0.22;
    const stride = opts.stride || 0;

    brush.noStroke();
    brush.wash(col, 252);

    // Natural head + optional tudung / scarf drape
    brush.circle(cx, headY, headR, 0.07);
    if (opts.tudung) {
      poly([
        [cx - headR * 1.15, headY - headR * 0.4],
        [cx + headR * 1.15, headY - headR * 0.4],
        [cx + w * 0.54, neckY + h * 0.16],
        [cx, neckY + h * 0.22],
        [cx - w * 0.54, neckY + h * 0.16]
      ], true, 0.25);
    }

    // Sloped organic shoulders & coat/shirt torso
    poly([
      [cx - headR * 0.5, neckY],
      [cx + headR * 0.5, neckY],
      [cx + w * 0.52, neckY + h * 0.08],
      [cx + w * 0.44, waistY],
      [cx - w * 0.44, waistY],
      [cx - w * 0.52, neckY + h * 0.08]
    ], true, 0.18);

    // Flowing skirt / sarong OR natural striding trousers
    if (opts.skirt) {
      poly([
        [cx - w * 0.42, waistY - 4],
        [cx + w * 0.42, waistY - 4],
        [cx + w * 0.48, footY - 4],
        [cx - w * 0.48, footY - 4]
      ], true, 0.1);
    } else {
      poly([
        [cx - w * 0.40, waistY - 4],
        [cx - w * 0.04, waistY - 4],
        [cx - w * 0.08 - stride, footY],
        [cx - w * 0.34 - stride, footY]
      ], true, 0.08);
      poly([
        [cx + w * 0.04, waistY - 4],
        [cx + w * 0.40, waistY - 4],
        [cx + w * 0.34 + stride, footY],
        [cx + w * 0.08 + stride, footY]
      ], true, 0.08);
    }

    // Natural relaxed arms (one holding bag or child's hand)
    const armX = cx + rimSide * w * 0.48;
    const handY = waistY + h * 0.08;
    poly([
      [cx + rimSide * w * 0.36, neckY + h * 0.06],
      [cx + rimSide * w * 0.56, neckY + h * 0.11],
      [armX + rimSide * w * 0.14, handY],
      [armX - rimSide * w * 0.05, handY]
    ], true, 0.14);
    brush.noWash();

    // Knotted Pasar Malam red/pink/yellow singlet plastic bag dangling from hand!
    if (opts.bagCol) {
      const bx = armX + rimSide * w * 0.12;
      const by = handY + h * 0.09;
      const bw = h * 0.135;
      const bh = h * 0.16;
      // Plastic handles looping up to fingers
      contour([
        [bx - bw * 0.32, by - bh * 0.1],
        [bx - bw * 0.14, handY - 2],
        [bx + bw * 0.16, handY - 2],
        [bx + bw * 0.32, by - bh * 0.1]
      ], opts.bagCol, 0.85, "pen");
      // Plump full bag belly
      filled([
        [bx - bw * 0.38, by - bh * 0.12],
        [bx + bw * 0.38, by - bh * 0.12],
        [bx + bw * 0.58, by + bh * 0.62],
        [bx, by + bh * 0.82],
        [bx - bw * 0.58, by + bh * 0.62]
      ], opts.bagCol, 228, true, 0.2);
      // Warm tungsten glint on plastic crinkle
      contour([[bx - bw * 0.28, by + bh * 0.06], [bx - bw * 0.18, by + bh * 0.5]], "#FFE4A6", 0.55, "2H");
    }

    // Warm cinematic tungsten rim-light sculpting head, shoulder & sleeve!
    brush.noFill();
    brush.noWash();
    brush.set("2H", rimCol, constrain(h / 150, 0.45, 1.05));
    brush.spline([
      [cx + rimSide * headR * 0.55, headY - headR * 0.85],
      [cx + rimSide * headR * 1.02, headY + headR * 0.15],
      [cx + rimSide * w * 0.48, neckY + h * 0.08],
      [armX + rimSide * w * 0.12, handY]
    ], 0.45);
    // Secondary crisp rim on opposite cheek/shoulder
    brush.set("2H", "#E89B42", constrain(h / 240, 0.3, 0.65));
    brush.spline([
      [cx - rimSide * headR * 0.4, headY - headR * 0.82],
      [cx - rimSide * w * 0.48, neckY + h * 0.09]
    ], 0.4);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(51640);
    noiseSeed(51640);
    background("#020708");

    brush.noStroke();
    brush.wash("#020708", 255);
    brush.rect(0, 0, 1200, 1200);
    brush.noWash();

    const TOP = 220;
    const BOT = 980;
    const VPX = 600;
    const VPY = 618;

    brush.clip([0, TOP, 1200, BOT]);

    // 1. DEEP CINEMATIC TEAL-TO-AMBER TROPICAL NIGHT SKY
    const skyBands = [
      ["#081820", TOP, 55],
      ["#102832", TOP + 55, 55],
      ["#183C43", TOP + 110, 56],
      ["#245058", TOP + 166, 56],
      ["#436866", TOP + 222, 50],
      ["#92714C", TOP + 272, 48],
      ["#DA9244", TOP + 320, 52],
      ["#F7BE56", TOP + 372, 60]
    ];
    for (const [c, y, h] of skyBands) {
      brush.wash(c, 255);
      brush.rect(0, y, 1200, h + 3);
    }
    brush.noWash();

    // Silhouetted swaying Malaysian coconut palms towering behind the night market
    drawPalm(68, 495, 1.0, 235);
    drawPalm(188, 520, 0.65, 185);
    drawPalm(1132, 490, -1.0, 240);
    drawPalm(1008, 520, -0.7, 190);

    // Radiant golden vanishing heart of the Pasar Malam
    brush.noStroke();
    brush.fillBleed(0.38, "out");
    brush.fillTexture(0.32, 0.16);
    for (let i = 7; i >= 1; i--) {
      brush.fill(i % 2 ? "#F7B738" : "#FFE099", 18 + (8 - i) * 3);
      brush.circle(VPX, VPY - 26, 36 + i * 32, 0.2);
    }
    brush.noFill();

    // 2. PERSPECTIVE MARKET LANE (WET PETROL-TEAL ASPHALT CATCHING GOLDEN LIGHT)
    filled([[0, 760], [VPX - 96, VPY + 16], [VPX + 96, VPY + 16], [1200, 760], [1200, BOT], [0, BOT]], "#09252E", 255);
    brush.fillBleed(0.24, "out");
    brush.fillTexture(0.45, 0.25);
    filled([[140, BOT], [VPX - 66, VPY + 18], [VPX + 66, VPY + 18], [1060, BOT]], "#144854", 185, false);
    filled([[400, BOT], [VPX - 36, VPY + 18], [VPX + 36, VPY + 18], [800, BOT]], "#DF8E3A", 115, false);
    brush.noFill();

    // 3. LEFT & RIGHT RECEDING STALL BAYS WITH GOLDEN FOOD DISPLAYS & SILHOUETTED HAWKERS
    filled([[0, 445], [VPX - 78, VPY - 32], [VPX - 78, VPY + 42], [0, 880]], "#1D1415", 255);
    filled([[1200, 445], [VPX + 78, VPY - 32], [VPX + 78, VPY + 42], [1200, 880]], "#1B1314", 255);

    function ptL(t, yF, yB) {
      return [lerp(-20, VPX - 76, t), lerp(yF, yB, t)];
    }
    function ptR(t, yF, yB) {
      return [lerp(1220, VPX + 76, t), lerp(yF, yB, t)];
    }

    const bays = [
      { t0: 0.0, t1: 0.27, glowL: "#F09B36", glowR: "#E68A2E", tarpL: "#1A528E", tarpR: "#C9342C", stripeL: false, stripeR: true, goodsL: ["#E84A78", "#7BC950", "#F5C836"], goodsR: ["#F4B438", "#D93832", "#F7E6C4"] },
      { t0: 0.28, t1: 0.51, glowL: "#F7B738", glowR: "#F09F38", tarpL: "#C9342C", tarpR: "#1E5C96", stripeL: true, stripeR: false, goodsL: ["#F4C430", "#E88A2E", "#5CA854"], goodsR: ["#E84A78", "#F5C836", "#8A46B8"] },
      { t0: 0.52, t1: 0.71, glowL: "#E68F30", glowR: "#F7BE48", tarpL: "#194C7A", tarpR: "#2464A4", stripeL: false, stripeR: false, goodsL: ["#F7D674", "#D94432"], goodsR: ["#F7C848", "#7BC950"] },
      { t0: 0.72, t1: 0.87, glowL: "#F7C252", glowR: "#E89B3C", tarpL: "#C9342C", tarpR: "#D43C32", stripeL: true, stripeR: true, goodsL: ["#FFE099"], goodsR: ["#FFE099"] }
    ];

    for (const b of bays) {
      // Warm backlit stall interior wall (left & right)
      const lt0 = ptL(b.t0, 488, VPY - 26), lt1 = ptL(b.t1, 488, VPY - 26);
      const lb1 = ptL(b.t1, 805, VPY + 32), lb0 = ptL(b.t0, 805, VPY + 32);
      filled([lt0, lt1, lb1, lb0], b.glowL, 185, false);

      // Hawker silhouette standing warmly backlit inside stall!
      const hMid = (b.t0 + b.t1) * 0.5;
      const hxL = lerp(95, VPX - 102, hMid);
      const hyL = lerp(678, VPY + 12, hMid);
      const hsL = lerp(88, 28, hMid);
      brush.noStroke();
      brush.wash("#3A1F18", 215);
      brush.circle(hxL, hyL - hsL * 0.75, hsL * 0.22, 0.1);
      poly([[hxL - hsL * 0.42, hyL - hsL * 0.46], [hxL + hsL * 0.42, hyL - hsL * 0.46], [hxL + hsL * 0.48, hyL + hsL * 0.2], [hxL - hsL * 0.48, hyL + hsL * 0.2]], true, 0.15);
      brush.noWash();

      // Stall table skirt & glowing colorful food trays / air balang boxes (left)
      const tbl0 = ptL(b.t0, 682, VPY + 10), tbl1 = ptL(b.t1, 682, VPY + 10);
      filled([tbl0, tbl1, lb1, lb0], "#12323D", 242, true);
      for (let g = 0; g < b.goodsL.length; g++) {
        const gt0 = lerp(b.t0 + 0.02, b.t1 - 0.02, g / b.goodsL.length);
        const gt1 = lerp(b.t0 + 0.02, b.t1 - 0.02, (g + 0.82) / b.goodsL.length);
        const p0 = ptL(gt0, 678, VPY + 8), p1 = ptL(gt1, 678, VPY + 8);
        const gh = lerp(42, 12, gt0);
        filled([[p0[0], p0[1] - gh], [p1[0], p1[1] - gh * 0.88], p1, p0], b.goodsL[g], 235, true);
      }

      // Right stall interior, hawker & glowing food display
      const rt0 = ptR(b.t0, 488, VPY - 26), rt1 = ptR(b.t1, 488, VPY - 26);
      const rb1 = ptR(b.t1, 805, VPY + 32), rb0 = ptR(b.t0, 805, VPY + 32);
      filled([rt0, rt1, rb1, rb0], b.glowR, 185, false);

      const hxR = lerp(1105, VPX + 102, hMid);
      brush.noStroke();
      brush.wash("#3A1F18", 215);
      brush.circle(hxR, hyL - hsL * 0.75, hsL * 0.22, 0.1);
      poly([[hxR - hsL * 0.42, hyL - hsL * 0.46], [hxR + hsL * 0.42, hyL - hsL * 0.46], [hxR + hsL * 0.48, hyL + hsL * 0.2], [hxR - hsL * 0.48, hyL + hsL * 0.2]], true, 0.15);
      brush.noWash();

      const rtb0 = ptR(b.t0, 682, VPY + 10), rtb1 = ptR(b.t1, 682, VPY + 10);
      filled([rtb0, rtb1, rb1, rb0], "#112E38", 242, true);
      for (let g = 0; g < b.goodsR.length; g++) {
        const gt0 = lerp(b.t0 + 0.02, b.t1 - 0.02, g / b.goodsR.length);
        const gt1 = lerp(b.t0 + 0.02, b.t1 - 0.02, (g + 0.82) / b.goodsR.length);
        const p0 = ptR(gt0, 678, VPY + 8), p1 = ptR(gt1, 678, VPY + 8);
        const gh = lerp(42, 12, gt0);
        filled([[p0[0], p0[1] - gh], [p1[0], p1[1] - gh * 0.88], p1, p0], b.goodsR[g], 235, true);
      }
    }

    // 4. BILLOWING SAVORY COOKING STEAM CURLING FROM STALLS INTO AMBER LIGHT
    brush.noStroke();
    brush.fillBleed(0.45, "out");
    brush.fillTexture(0.35, 0.25);
    for (const [sx, sy, sr] of [[185, 575, 72], [245, 520, 56], [355, 565, 48], [1015, 568, 74], [945, 515, 56], [835, 562, 46], [600, 580, 58]]) {
      brush.fill("#FFE6AE", 44);
      brush.circle(sx, sy, sr, 0.35);
      brush.fill("#F7B738", 26);
      brush.circle(sx + random(-12, 12), sy - 16, sr * 0.72, 0.35);
    }
    brush.noFill();

    // 5. BOLD, HEROIC PITCHED MALAYSIAN PASAR MALAM CANVAS CANOPY TUNNEL!
    // Massive overlapping sloped tarps with unmistakable blue & red-white stripes arching overhead!
    for (const b of bays) {
      // Left canopy: pitched tent ridge soaring high above left stalls sloping cleanly down to aisle eave!
      const lRidge0 = [lerp(18, VPX - 118, b.t0), lerp(235, VPY - 142, b.t0)];
      const lRidge1 = [lerp(18, VPX - 118, b.t1), lerp(235, VPY - 142, b.t1)];
      const lEave1 = [lerp(428, VPX - 36, b.t1), lerp(448, VPY - 64, b.t1)];
      const lEave0 = [lerp(428, VPX - 36, b.t0), lerp(448, VPY - 64, b.t0)];
      const lOuter0 = [lerp(-20, VPX - 195, b.t0), lerp(348, VPY - 96, b.t0)];
      const lOuter1 = [lerp(-20, VPX - 195, b.t1), lerp(348, VPY - 96, b.t1)];

      // Warm golden underside bounce visible beneath canopy overhang!
      const lBack0 = [lerp(-20, VPX - 96, b.t0), lerp(488, VPY - 36, b.t0)];
      const lBack1 = [lerp(-20, VPX - 96, b.t1), lerp(488, VPY - 36, b.t1)];
      filled([lBack0, lBack1, lEave1, lEave0], b.stripeL ? "#A63E26" : "#18465C", 240, true);

      // Sloped upper canvas roof (outer + inner pitched roof planes visible above the bulbs!)
      filled([lOuter0, lOuter1, lRidge1, lRidge0], b.tarpL, 250, true);
      filled([lRidge0, lRidge1, lEave1, lEave0], b.tarpL, 252, true);
      if (b.stripeL) {
        for (let s = 0; s < 3; s++) {
          const st0 = lerp(b.t0, b.t1, (s * 2 + 0.22) / 6);
          const st1 = lerp(b.t0, b.t1, (s * 2 + 1.18) / 6);
          filled([
            [lerp(18, VPX - 118, st0), lerp(235, VPY - 142, st0)],
            [lerp(18, VPX - 118, st1), lerp(235, VPY - 142, st1)],
            [lerp(428, VPX - 36, st1), lerp(448, VPY - 64, st1)],
            [lerp(428, VPX - 36, st0), lerp(448, VPY - 64, st0)]
          ], "#F6E2BC", 225, true);
        }
      }
      // Scalloped hanging valance skirt along aisle edge
      const valH0 = lerp(34, 9, b.t0);
      const valH1 = lerp(34, 9, b.t1);
      filled([lEave0, lEave1, [lEave1[0], lEave1[1] + valH1], [lEave0[0], lEave0[1] + valH0]], b.stripeL ? "#D93832" : "#22609C", 252, true);
      contour([lRidge0, lEave0, lEave1, lRidge1], "#08171D", 1.25, "rotring", true);

      // Right canopy: pitched tent ridge soaring high above right stalls sloping cleanly down to aisle eave!
      const rRidge0 = [lerp(1182, VPX + 118, b.t0), lerp(235, VPY - 142, b.t0)];
      const rRidge1 = [lerp(1182, VPX + 118, b.t1), lerp(235, VPY - 142, b.t1)];
      const rEave1 = [lerp(772, VPX + 36, b.t1), lerp(448, VPY - 64, b.t1)];
      const rEave0 = [lerp(772, VPX + 36, b.t0), lerp(448, VPY - 64, b.t0)];
      const rOuter0 = [lerp(1220, VPX + 195, b.t0), lerp(348, VPY - 96, b.t0)];
      const rOuter1 = [lerp(1220, VPX + 195, b.t1), lerp(348, VPY - 96, b.t1)];

      const rBack0 = [lerp(1220, VPX + 96, b.t0), lerp(488, VPY - 36, b.t0)];
      const rBack1 = [lerp(1220, VPX + 96, b.t1), lerp(488, VPY - 36, b.t1)];
      filled([rBack0, rBack1, rEave1, rEave0], b.stripeR ? "#A63E26" : "#18465C", 240, true);

      filled([rOuter0, rOuter1, rRidge1, rRidge0], b.tarpR, 250, true);
      filled([rRidge0, rRidge1, rEave1, rEave0], b.tarpR, 252, true);
      if (b.stripeR) {
        for (let s = 0; s < 3; s++) {
          const st0 = lerp(b.t0, b.t1, (s * 2 + 0.22) / 6);
          const st1 = lerp(b.t0, b.t1, (s * 2 + 1.18) / 6);
          filled([
            [lerp(1182, VPX + 118, st0), lerp(235, VPY - 142, st0)],
            [lerp(1182, VPX + 118, st1), lerp(235, VPY - 142, st1)],
            [lerp(772, VPX + 36, st1), lerp(448, VPY - 64, st1)],
            [lerp(772, VPX + 36, st0), lerp(448, VPY - 64, st0)]
          ], "#F6E2BC", 225, true);
        }
      }
      filled([rEave0, rEave1, [rEave1[0], rEave1[1] + valH1], [rEave0[0], rEave0[1] + valH0]], b.stripeR ? "#D93832" : "#22609C", 252, true);
      contour([rRidge0, rEave0, rEave1, rRidge1], "#08171D", 1.25, "rotring", true);

      // Metal canopy support poles anchored into stall corners
      brush.set("rotring", "#0B1D24", 1.3 * (1 - b.t0 * 0.55));
      brush.line(lEave0[0], lEave0[1] + valH0, lEave0[0], lerp(845, VPY + 42, b.t0));
      brush.line(rEave0[0], rEave0[1] + valH0, rEave0[0], lerp(845, VPY + 42, b.t0));
    }

    // 6. SWOOPING BLACK ELECTRICAL WIRES & DANGLING BARE AMBER TUNGSTEN BULBS
    brush.noFill();
    brush.noWash();
    brush.set("rotring", "#091318", 0.92);
    const bulbPositions = [];
    for (let i = 0; i < 9; i++) {
      const t = pow(i / 8.6, 0.84);
      const lx = lerp(395, VPX - 28, t);
      const rx = lerp(805, VPX + 28, t);
      const ey = lerp(474, VPY - 52, t);
      const sag = lerp(52, 10, t);
      brush.spline([[lx, ey - 10], [VPX, ey + sag], [rx, ey - 10]], 0.72);

      const r = lerp(15, 4.0, t);
      bulbPositions.push({ x: lx - 14 * (1 - t), y: ey + lerp(28, 8, t), r });
      bulbPositions.push({ x: rx + 14 * (1 - t), y: ey + lerp(28, 8, t), r });
      if (i % 2 === 1) {
        bulbPositions.push({ x: VPX + sin(i * 55) * 14 * (1 - t), y: ey + sag + lerp(16, 4, t), r: r * 0.82 });
      }
    }

    for (const bp of bulbPositions) {
      brush.set("rotring", "#081216", 0.72);
      brush.line(bp.x, bp.y - bp.r * 2.4, bp.x, bp.y - bp.r * 0.75);

      brush.noStroke();
      brush.fillBleed(0.38, "out");
      brush.fillTexture(0.24, 0.14);
      brush.fill("#F7B738", 34);
      brush.circle(bp.x, bp.y, bp.r * 3.8, 0.18);
      brush.noFill();

      brush.wash("#FFD88A", 205);
      brush.circle(bp.x, bp.y, bp.r * 1.45, 0.08);
      brush.wash("#FFFDF4", 255);
      brush.circle(bp.x, bp.y, bp.r * 0.72, 0.04);
      brush.noWash();

      brush.wash("#141E24", 255);
      brush.rect(bp.x - bp.r * 0.34, bp.y - bp.r * 1.15, bp.r * 0.68, bp.r * 0.5);
      brush.noWash();
    }

    // 7. SHIMMERING WET TARMAC REFLECTIONS (HORIZONTAL CINEMA STROKES)
    for (let i = 0; i < 120; i++) {
      const t = random(1);
      const y = 642 + pow(t, 1.55) * (BOT - 650);
      const spread = map(y, 642, BOT, 55, 430);
      const x = VPX + random(-spread, spread);
      const len = random(12, 42) * map(y, 642, BOT, 0.35, 2.2);
      const distC = abs(x - VPX) / spread;
      const pal = distC < 0.38
        ? ["#F7B738", "#FFE099", "#E68D36", "#2C6E78"]
        : ["#1C5662", "#0A2A32", "#B56634", "#D93832"];
      brush.set(i % 3 === 0 ? "2H" : "marker", random(pal), random(0.25, 0.72));
      brush.line(x - len, y, x + len, y + random(-1.2, 1.2));
    }

    // 8. WARM, SOULFUL STROLLING MALAYSIAN FAMILIES & CROWD SILHOUETTES
    // Far crowd mass
    for (let i = 0; i < 12; i++) {
      const cx = VPX + random(-98, 98);
      const fy = random(695, 745);
      const h = map(fy, 695, 745, 62, 102);
      drawShopper(cx, fy, h, "#102B34", "#F7B738", cx < VPX ? 1 : -1, { tudung: i % 2 === 0, skirt: i % 2 === 0, bagCol: i % 3 === 0 ? "#D93832" : null });
    }

    // Midground heart-touching family vignette: father & mother walking hand-in-hand with their little child!
    drawShopper(452, 836, 186, "#0B222B", "#FFE099", 1, { broad: true, stride: 6, bagCol: "#D93832" });
    drawShopper(512, 840, 114, "#0C252E", "#FFE099", 1, { stride: 4, bagCol: "#F7B738" }); // little child!
    drawShopper(562, 824, 168, "#0B232C", "#FFE099", -1, { tudung: true, skirt: true, bagCol: "#E8637E" });
    // Joined hands between parent and child!
    brush.set("charcoal", "#0B222B", 1.8);
    brush.line(476, 766, 496, 780);
    brush.line(528, 780, 542, 760);

    // Other strolling shoppers flanking the glowing stalls
    drawShopper(688, 818, 166, "#0C242D", "#FFE099", -1, { stride: 5, bagCol: "#D93832" });
    drawShopper(764, 848, 182, "#081C24", "#FFE099", -1, { tudung: true, skirt: true, bagCol: "#E85B74" });
    drawShopper(348, 868, 206, "#071A22", "#F7B738", 1, { tudung: true, skirt: true, bagCol: "#E85A70" });
    drawShopper(858, 880, 202, "#071A22", "#F7B738", -1, { broad: true, stride: 7, bagCol: "#D93832" });

    // Foreground framing silhouettes & crushed-black corner vignettes
    drawShopper(204, 988, 308, "#030E13", "#F7B738", 1, { broad: true, bagCol: "#D93832" });
    drawShopper(992, 992, 312, "#030E13", "#F7B738", -1, { tudung: true, skirt: true, bagCol: "#E8637E" });

    filled([[0, 765], [92, 795], [148, 882], [202, BOT], [0, BOT]], "#020A0E", 255);
    filled([[1200, 765], [1108, 795], [1052, 882], [998, BOT], [1200, BOT]], "#020A0E", 255);
    brush.set("charcoal", "#0A1E24", 1.2);
    for (let i = 0; i < 14; i++) {
      const y = random(800, BOT);
      brush.line(random(-15, 78), y, random(95, 195), y + random(15, 42));
      brush.line(random(1122, 1215), y, random(1005, 1105), y + random(15, 42));
    }

    // 9. RAZOR-SLEEK ANAMORPHIC HORIZONTAL CINEMA LENS FLARE (NO MUDDY BAND!)
    const flareY = 502;
    brush.noFill();
    brush.noWash();
    brush.set("2H", color(255, 196, 102, 115), 1.35);
    brush.line(180, flareY, 1020, flareY);
    brush.set("2H", color(255, 240, 192, 175), 0.55);
    brush.line(280, flareY, 920, flareY);
    brush.set("2H", color(92, 212, 210, 95), 0.45);
    brush.line(90, flareY + 4, 1110, flareY + 4);
    brush.set("2H", color(255, 176, 82, 55), 0.45);
    brush.line(40, flareY - 3, 1160, flareY - 3);

    brush.noStroke();
    brush.fillBleed(0.22, "out");
    brush.fill("#FFE299", 48);
    brush.circle(VPX, flareY, 32, 0.14);
    brush.fill("#64C6C2", 28);
    brush.circle(365, flareY + 2, 14, 0.16);
    brush.circle(835, flareY + 2, 14, 0.16);
    brush.circle(475, flareY + 1, 9, 0.14);
    brush.circle(725, flareY + 1, 9, 0.14);
    brush.noFill();

    brush.noClip();

    // 10. CRISP CINEMA ANAMORPHIC LETTERBOX BARS
    brush.noStroke();
    brush.wash("#010507", 255);
    brush.rect(0, 0, 1200, TOP);
    brush.rect(0, BOT, 1200, 1200 - BOT);
    brush.noWash();
    brush.set("rotring", "#243D44", 0.45);
    brush.line(0, TOP, 1200, TOP);
    brush.line(0, BOT, 1200, BOT);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
