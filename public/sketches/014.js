(function () {
  // Scene 014: Flicking Guli in the Red Dirt
  // Style: Venetian Millefiori Fused-Glass Jewels (inspired by BrushArena ref 006.js)

  const TAU_ = Math.PI * 2;
  const CX = 610, CY = 585, RING_R = 420;
  const PAL = ["#268ba8", "#d93b32", "#e6b83c", "#2e7d5b", "#1746c2", "#f4ecd8"];
  const GLZ = ["#0c5f7d", "#a61c24", "#c48814", "#15573c", "#0c2894", "#b8d6e8"];

  function poly(pts, curv = 0) {
    brush.beginShape(curv);
    for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
    brush.endShape(CLOSE);
  }

  function disc(cx, cy, rx, ry, n = 40) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const t = (i / n) * TAU_;
      pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return pts;
  }

  function star(cx, cy, ro, ri, n, rot) {
    const pts = [];
    for (let i = 0; i < n * 2; i++) {
      const t = rot + (i / (n * 2)) * TAU_;
      const r = i % 2 === 0 ? ro : ri;
      pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
    }
    return pts;
  }

  function petalRing(cx, cy, r, petals, amp, rot, n = 48) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const t = (i / n) * TAU_;
      const rr = r * (1 + amp * Math.cos(petals * t + rot));
      pts.push([cx + rr * Math.cos(t), cy + rr * Math.sin(t)]);
    }
    return pts;
  }

  function crescent(cx, cy, r, thick, d1, d2, N = 18) {
    const t1 = (d1 * Math.PI) / 180;
    const t2 = (d2 * Math.PI) / 180;
    const s = [];
    for (let i = 0; i <= N; i++) {
      const th = t1 + ((t2 - t1) * i) / N;
      s.push([cx + r * Math.cos(th), cy + r * Math.sin(th)]);
    }
    for (let i = N - 1; i >= 1; i--) {
      const th = t1 + ((t2 - t1) * i) / N;
      const rr = r - thick * Math.pow(Math.sin((Math.PI * i) / N), 0.78);
      s.push([cx + rr * Math.cos(th), cy + rr * Math.sin(th)]);
    }
    return s;
  }

  function drawCatsEyeSwirl(cx, cy, r, rot, colA, colB) {
    const ca = Math.cos(rot), sa = Math.sin(rot);
    const tf = (x, y) => [cx + (x * ca - y * sa) * r, cy + (x * sa + y * ca) * r];
    brush.noStroke();
    brush.wash(colA, 245);
    poly([tf(-0.76, -0.14), tf(-0.32, -0.34), tf(0.24, -0.22), tf(0.74, -0.06), tf(0.42, 0.16), tf(-0.14, 0.24), tf(-0.66, 0.08)], 0.25);
    brush.wash(colB, 235);
    poly([tf(-0.62, 0.04), tf(-0.18, -0.12), tf(0.32, -0.04), tf(0.66, 0.12), tf(0.22, 0.28), tf(-0.34, 0.18)], 0.25);
    brush.noWash();
  }

  function drawMillefioriMarble(m, isKing = false) {
    const { x, y, r, c0, c1, c2, rot, style } = m;
    const segs = isKing ? 80 : Math.max(20, Math.min(48, Math.round(r * 0.9 + 14)));

    brush.noStroke();
    brush.noFill();
    brush.wash("#080302", isKing ? 155 : 128);
    poly(disc(x + r * 0.12, y + r * 0.15, r * 1.03, r * 1.03, segs));

    brush.wash(GLZ[c0], 255);
    poly(disc(x, y, r, r, segs));

    brush.wash(PAL[c0], isKing ? 225 : 245);
    poly(disc(x, y, r * 0.94, r * 0.94, segs));

    if (isKing || r >= 34) {
      brush.noWash();
      brush.fillBleed(0.05);
      brush.fillTexture(0.4, 0.55);
      brush.fill(GLZ[c0], isKing ? 88 : 72);
      poly(disc(x, y, r * 0.92, r * 0.92, segs));
      brush.noFill();
    }

    brush.wash("#ffffff", isKing ? 58 : 42);
    poly(disc(x + r * 0.17, y + r * 0.21, r * 0.62, r * 0.62, Math.max(18, segs >> 1)));
    brush.wash("#eafffb", isKing ? 52 : 36);
    poly(disc(x + r * 0.23, y + r * 0.27, r * 0.38, r * 0.38, Math.max(16, segs >> 1)));

    if (isKing) {
      brush.wash("#0b7f96", 130);
      poly(disc(x, y, r * 0.58, r * 0.58, 60));
      drawCatsEyeSwirl(x, y, r * 0.88, -0.52, "#f5e8c2", "#e6b83c");

      brush.wash("#fdfbf2", 255);
      poly(star(x, y, r * 0.48, r * 0.25, 8, -Math.PI / 2));
      brush.wash("#1442c4", 255);
      poly(star(x, y, r * 0.37, r * 0.18, 8, -Math.PI / 2));
      brush.wash("#d93b32", 255);
      poly(star(x, y, r * 0.26, r * 0.12, 8, -Math.PI / 2));
      brush.wash("#2e7d5b", 255);
      poly(disc(x, y, r * 0.11, r * 0.11, 24));
      brush.wash("#fdfbf2", 255);
      poly(disc(x, y, r * 0.05, r * 0.05, 16));
    } else if (style === 0) {
      drawCatsEyeSwirl(x, y, r * 0.84, rot, PAL[c1], PAL[c2]);
      brush.wash("#fdfbf2", 185);
      poly(disc(x, y, r * 0.12, r * 0.12, 14));
    } else if (style === 1) {
      brush.wash("#fdfbf2", 248);
      poly(petalRing(x, y, r * 0.66, 7, 0.16, rot, 42));
      brush.wash(PAL[c1], 255);
      poly(petalRing(x, y, r * 0.48, 7, 0.18, rot + Math.PI / 7, 36));
      brush.wash(PAL[c2], 255);
      poly(disc(x, y, r * 0.22, r * 0.22, 18));
    } else {
      brush.wash("#fdfbf2", 250);
      poly(star(x, y, r * 0.62, r * 0.32, 6, rot));
      brush.wash(PAL[c1], 255);
      poly(star(x, y, r * 0.44, r * 0.21, 6, rot));
      brush.wash(PAL[c2], 255);
      poly(disc(x, y, r * 0.16, r * 0.16, 16));
    }

    brush.noWash();
    brush.set("pen", "#0b2e3b", isKing ? 1.4 : 0.75);
    poly(disc(x, y, r * 0.96, r * 0.96, segs));
    if (isKing || r >= 30) {
      brush.set("pen", "#0f4e5e", isKing ? 0.95 : 0.55);
      poly(disc(x, y, r * 0.84, r * 0.84, Math.max(20, segs - 8)));
    }
    brush.noStroke();

    brush.wash("#ffffff", 245);
    poly(crescent(x, y, r * 0.84, r * (isKing ? 0.13 : 0.15), 198, 260, isKing ? 22 : 12));
    if (isKing || r >= 28) {
      const dx = x + r * 0.82 * Math.cos((278 * Math.PI) / 180);
      const dy = y + r * 0.82 * Math.sin((278 * Math.PI) / 180);
      poly(disc(dx, dy, Math.max(2.2, r * 0.045), Math.max(2.2, r * 0.045), 10));
    }
    brush.wash("#d9fff7", 118);
    poly(crescent(x, y, r * 0.92, r * 0.055, 18, 72, 12));
    brush.noWash();
  }

  // Fallen crimson feathery Malaysian rambutan skins resting on the shadowed kampung red dirt!
  function drawRambutanFruit(rx, ry, r) {
    brush.noStroke();
    brush.wash("#080302", 145);
    poly(disc(rx + 6, ry + 8, r * 1.12, r * 0.96, 20));
    // Feathery crimson-tipped yellow hairs radiating outward
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * TAU_ + random(-0.1, 0.1);
      const x1 = rx + Math.cos(a) * r * 0.85, y1 = ry + Math.sin(a) * r * 0.72;
      const x2 = rx + Math.cos(a) * r * 1.48, y2 = ry + Math.sin(a) * r * 1.32;
      brush.set("pen", i % 3 === 0 ? "#d9a838" : "#c42c30", 1.1);
      brush.spline([[x1, y1], [(x1 + x2) * 0.5 + random(-4, 4), (y1 + y2) * 0.5 + random(-4, 4)], [x2, y2]], 0.5);
    }
    brush.noStroke();
    brush.wash("#a81e28", 255);
    poly(disc(rx, ry, r, r * 0.85, 24));
    brush.wash("#d93b32", 240);
    poly(disc(rx - r * 0.15, ry - r * 0.12, r * 0.74, r * 0.62, 20));
    brush.wash("#f59c6c", 160);
    poly(crescent(rx, ry, r * 0.62, r * 0.14, 200, 265, 10));
    brush.noWash();
  }

  function drawMiloTinCorner() {
    const tx = 1132, ty = 126, tr = 256;
    brush.noStroke();
    brush.wash("#080302", 185);
    poly(disc(tx - 16, ty + 20, tr + 15, tr + 15, 64));

    // Iconic Malaysian heritage Milo green tin + golden stripe band
    brush.wash("#14522e", 255);
    poly(disc(tx, ty, tr, tr, 64));
    brush.wash("#267a44", 255);
    poly(disc(tx, ty, tr - 8, tr - 8, 64));
    brush.wash("#e6b83c", 235);
    poly(crescent(tx, ty, tr - 10, 8, 102, 200, 26));

    // Metallic crimped chrome rim
    brush.wash("#dbe6e2", 255);
    poly(disc(tx, ty, tr - 22, tr - 22, 64));
    brush.wash("#758884", 255);
    poly(disc(tx, ty, tr - 32, tr - 32, 64));
    brush.wash("#0b1c13", 255);
    poly(disc(tx, ty, tr - 38, tr - 38, 60));

    brush.wash("#ffffff", 230);
    poly(crescent(tx, ty, tr - 25, 5.5, 124, 180, 18));
    brush.noWash();

    brush.set("pen", "#0d291a", 1.2);
    poly(disc(tx, ty, tr - 21, tr - 21, 64));
    brush.noStroke();

    const tinMarbles = [
      { x: 1014, y: 184, r: 34, c0: 2, c1: 1, c2: 5, rot: 0.4, style: 0 },
      { x: 1090, y: 222, r: 32, c0: 0, c1: 5, c2: 2, rot: 1.2, style: 1 },
      { x: 980, y: 112, r: 30, c0: 1, c1: 2, c2: 5, rot: 2.1, style: 2 },
      { x: 1058, y: 124, r: 36, c0: 3, c1: 5, c2: 2, rot: 0.8, style: 0 },
      { x: 1138, y: 152, r: 34, c0: 4, c1: 2, c2: 5, rot: 1.9, style: 1 },
      { x: 1030, y: 46, r: 31, c0: 0, c1: 2, c2: 1, rot: 1.1, style: 2 },
      { x: 1118, y: 66, r: 33, c0: 2, c1: 3, c2: 5, rot: 2.6, style: 0 }
    ];
    for (const tm of tinMarbles) drawMillefioriMarble(tm, false);
  }

  // Smooth, naturalistic sculpted child's hand poised to flick the crimson shooter guli!
  function drawFlickingHandAndShooter() {
    const shooter = { x: 312, y: 882, r: 62, c0: 1, c1: 2, c2: 5, rot: -0.68, style: 0 };

    // Faint scratched aiming trajectory ticks toward the King Guli
    brush.set("pen", "#e8c8a2", 0.75);
    for (let i = 0; i < 6; i++) {
      const t0 = 0.16 + i * 0.12;
      const t1 = t0 + 0.055;
      brush.line(lerp(shooter.x, 515, t0), lerp(shooter.y, 608, t0), lerp(shooter.x, 515, t1), lerp(shooter.y, 608, t1));
    }
    brush.noStroke();

    // Soft cast shadow beneath hand on red dirt
    brush.noStroke();
    brush.wash("#080302", 165);
    poly([[-15, 975], [148, 886], [254, 902], [292, 995], [202, 1218], [-15, 1218]], 0.35);

    // Smooth curved wrist & back of hand entering from lower-left
    const wristHand = [
      [-24, 1004], [108, 922], [186, 898], [244, 934], [268, 1012],
      [212, 1118], [134, 1226], [-24, 1226]
    ];
    brush.wash("#945838", 255);
    poly(wristHand, 0.35);

    // Graceful curled index finger knuckle arching smoothly above the marble
    const indexFinger = [
      [134, 920], [186, 878], [246, 868], [278, 886], [282, 916],
      [252, 932], [198, 940], [156, 954]
    ];
    brush.wash("#ba764e", 255);
    poly(indexFinger, 0.4);

    // Cocked thumb tucked neatly right behind the shooter guli!
    const thumb = [
      [148, 982], [202, 944], [258, 938], [280, 962], [274, 996],
      [234, 1030], [176, 1044]
    ];
    brush.wash("#c9865c", 255);
    poly(thumb, 0.42);

    // Sunlit warm skin rim highlights + thumbnail gleam
    brush.wash("#e3ad84", 195);
    poly([[158, 906], [208, 878], [258, 882], [242, 902], [188, 918]], 0.35);
    poly([[176, 976], [222, 950], [262, 952], [246, 974], [200, 994]], 0.35);
    brush.wash("#f2ccb4", 220);
    poly(disc(262, 966, 11, 14, 14)); // natural curved thumbnail!
    brush.noWash();

    // Subtle organic ink contours & knuckle creases
    brush.set("pen", "#2e160c", 1.1);
    poly(indexFinger, 0.4);
    poly(thumb, 0.42);
    brush.set("pen", "#522a18", 0.75);
    brush.spline([[194, 888], [202, 906], [196, 922]], 0.5);
    brush.spline([[210, 954], [220, 972], [216, 990]], 0.5);
    brush.noStroke();

    // The glowing crimson-and-gold shooter guli ready for the flick!
    drawMillefioriMarble(shooter, false);
  }

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(1408);
    noiseSeed(1408);

    background("#140d0b");
    brush.noField();
    brush.noStroke();
    brush.noFill();
    brush.noHatch();

    // 1. Dark shadowed kampung terracotta-red earth paperweight ground
    brush.wash("#140d0b", 255);
    brush.rect(0, 0, 1200, 1200);
    brush.wash("#2b130d", 255);
    poly(disc(CX, CY, 585, 585, 96));
    brush.wash("#4a1e14", 215);
    poly(disc(CX, CY, 512, 512, 88));

    brush.noWash();
    brush.fillBleed(0.14);
    brush.fillTexture(0.5, 0.45);
    brush.fill("#8c3c24", 195);
    poly(disc(CX, CY, RING_R + 14, RING_R + 14, 84));
    brush.fill("#b85a3a", 135);
    poly(disc(CX - 35, CY - 25, RING_R * 0.84, RING_R * 0.84, 72));
    brush.noFill();

    // Warm dappled afternoon sunspots filtering through rambutan canopy
    brush.wash("#f2c87d", 28);
    poly(disc(480, 480, 260, 210, 48));
    poly(disc(760, 690, 210, 175, 44));
    brush.noWash();

    // Scratched earthy chalk/twig guli ring
    for (let k = 0; k < 3; k++) {
      const ringPts = [];
      for (let i = 0; i < 96; i++) {
        const t = (i / 96) * TAU_;
        const rr = RING_R + (noise(Math.cos(t) * 2.5 + k, Math.sin(t) * 2.5) - 0.5) * 14;
        ringPts.push([CX + Math.cos(t) * rr, CY + Math.sin(t) * rr]);
      }
      brush.set("pen", k === 0 ? "#1f0d08" : "#e8c49a", k === 0 ? 3.8 : 1.15);
      poly(ringPts);
    }
    brush.noStroke();

    // Earth gravel specks around outer dark border
    for (let i = 0; i < 72; i++) {
      const a = random(TAU_), r = random(RING_R + 18, 565);
      brush.wash(i % 3 === 0 ? "#b85a3a" : "#6e2e1d", random(90, 185));
      poly(disc(CX + Math.cos(a) * r, CY + Math.sin(a) * r, random(2.5, 6.5), random(2, 5.5), 10));
    }
    brush.noWash();

    // Fallen Malaysian rambutan fruits tucked naturally in upper-left & lower-right dark earth corners!
    drawRambutanFruit(142, 166, 36);
    drawRambutanFruit(1070, 1024, 38);
    drawRambutanFruit(1012, 1094, 28);

    // 2. Circle-packed cluster of 55+ luminous Venetian Millefiori glass guli!
    const king = { x: 522, y: 562, r: 144, c0: 0, c1: 4, c2: 1, rot: 0, style: 99 };
    const marbles = [king];

    const ringCount = 11;
    for (let i = 0; i < ringCount; i++) {
      const a = (i / ringCount) * TAU_ + 0.18;
      const mr = random(42, 56);
      const distR = king.r + mr + random(8, 22);
      const mx = king.x + Math.cos(a) * distR, my = king.y + Math.sin(a) * distR;
      if (Math.hypot(mx - CX, my - CY) + mr < RING_R - 8) {
        if (marbles.every((o) => Math.hypot(mx - o.x, my - o.y) >= mr + o.r + 5)) {
          const c0 = (i + 1) % 5;
          marbles.push({ x: mx, y: my, r: mr, c0, c1: (c0 + 2) % 6, c2: (c0 + 4) % 6, rot: random(TAU_), style: i % 3 });
        }
      }
    }

    const sizeTiers = [50, 42, 35, 29, 24, 19, 15];
    const triesPerTier = [500, 700, 900, 1200, 1500, 1800, 2000];
    for (let ti = 0; ti < sizeTiers.length; ti++) {
      const r0 = sizeTiers[ti];
      for (let t = 0; t < triesPerTier[ti]; t++) {
        const a = random(TAU_), rad = Math.sqrt(random()) * (RING_R - r0 - 12);
        const mx = CX + Math.cos(a) * rad, my = CY + Math.sin(a) * rad;
        const mr = r0 * random(0.92, 1.06);
        if (marbles.every((o) => Math.hypot(mx - o.x, my - o.y) >= mr + o.r + 5.5)) {
          const c0 = floor(random(5));
          let c1 = floor(random(6)); if (c1 === c0) c1 = (c0 + 1) % 6;
          let c2 = floor(random(6)); if (c2 === c1) c2 = (c1 + 2) % 6;
          marbles.push({ x: mx, y: my, r: mr, c0, c1, c2, rot: random(TAU_), style: floor(random(3)) });
        }
      }
    }

    for (let i = 1; i < marbles.length; i++) drawMillefioriMarble(marbles[i], false);
    drawMillefioriMarble(king, true);

    // 3. Vintage Milo Marble Tin & Graceful Flicking Hand
    drawMiloTinCorner();
    drawFlickingHandAndShooter();

    // Subtle glass paperweight outer rim highlights
    brush.wash("#ffffff", 16);
    poly(crescent(CX, CY, 568, 10, 204, 248, 22));
    brush.wash("#ffffff", 10);
    poly(crescent(CX, CY, 568, 7, 26, 62, 18));
    brush.noWash();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
