(function () {
  // 043 — Astro Dish Losing Signal in a Storm (Piring Astro Tiada Isyarat Waktu Ribut)
  // Style: Lichtenberg High-Voltage Lightning Burn (Ref 077.js)

  let segs = [];
  let halos = [];
  let grid = {};
  const CELL = 24;
  const MAXD = 10;
  const MAXB = 1200;

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function resetState() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noMass();
    brush.noField();
    brush.noClip();
  }

  function polyShape(pts, curv) {
    brush.beginShape(curv || 0);
    for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
    brush.endShape(CLOSE);
  }

  // ---- Non-touching Lichtenberg spatial-grid discharge (Ref 077.js) ----
  function gkey(i, j) { return i + "," + j; }

  function reg(x, y, cl) {
    const i = Math.floor(x / CELL), j = Math.floor(y / CELL);
    const k = gkey(i, j);
    (grid[k] = grid[k] || []).push([x, y, cl]);
  }

  function regSeg(a, b, cl) {
    const d = dist(a[0], a[1], b[0], b[1]);
    const sp = max(4, cl * 0.48);
    const n = max(1, Math.ceil(d / sp));
    for (let i = 0; i <= n; i++) reg(lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n), cl);
  }

  function near(x, y, cl, sx, sy, sr) {
    const R = cl * 0.5 + 24;
    const i0 = Math.floor((x - R) / CELL), i1 = Math.floor((x + R) / CELL);
    const j0 = Math.floor((y - R) / CELL), j1 = Math.floor((y + R) / CELL);
    for (let i = i0; i <= i1; i++) {
      for (let j = j0; j <= j1; j++) {
        const arr = grid[gkey(i, j)];
        if (!arr) continue;
        for (let k = 0; k < arr.length; k++) {
          const p = arr[k];
          const ex = p[0] - sx, ey = p[1] - sy;
          if (ex * ex + ey * ey < sr * sr) continue;
          const dx = p[0] - x, dy = p[1] - y;
          const lim = (cl + p[2]) * 0.44;
          if (dx * dx + dy * dy < lim * lim) return true;
        }
      }
    }
    return false;
  }

  function grow(b) {
    const cl = constrain(b.len * 0.4, 5, 42);
    const n = max(4, Math.floor(b.len / 11));
    const step = b.len / n;
    const sr = cl * 2.3;
    let a = b.a, x = b.x, y = b.y, full = true;
    const bend = random(-1, 1) * random(9, 28);
    let pts = [[x, y]];
    for (let i = 1; i <= n; i++) {
      a += bend / n + random(-8, 8) * (1 - 0.04 * b.depth);
      x += cos(a) * step;
      y += sin(a) * step;
      if (x < -40 || x > 1240 || y < -60 || y > 895) { full = false; break; }
      if (near(x, y, cl, b.x, b.y, sr)) { full = false; break; }
      pts.push([x, y]);
    }
    if (pts.length < 2) return null;
    for (let i = 1; i < pts.length; i++) regSeg(pts[i - 1], pts[i], cl);
    return { pts, full, ang: a };
  }

  function generateLightning() {
    grid = {}; segs = []; halos = [];
    let queue = [
      { x: 145, y: -35, a: 45, len: 255, depth: 0 },
      { x: 355, y: -30, a: 72, len: 165, depth: 2 }
    ];
    let count = 0;
    while (queue.length && count < MAXB) {
      const b = queue.shift();
      const r = grow(b);
      if (!r) continue;
      count++;
      segs.push({ pts: r.pts, depth: b.depth, len: b.len });
      if (!r.full) continue;
      if (b.depth >= MAXD || b.len < 8) continue;

      const tip = r.pts[r.pts.length - 1];
      if (b.depth >= 2 && b.depth <= 6 && random() < 0.30 && halos.length < 55) {
        halos.push({ x: tip[0], y: tip[1], r: constrain(b.len * 0.65, 12, 62) });
      }
      const nch = b.depth < 2 ? 2 : (random() < 0.19 ? 3 : 2);
      const spread = random(17, 36) * (b.depth < 2 ? 1.12 : 1);
      const steer = b.depth < 3 ? (41 - r.ang) * 0.25 : 0;
      const base = r.ang + steer + random(-5, 5);
      let angs = nch === 2
        ? [base + spread * random(0.65, 1.3), base - spread * random(0.65, 1.3)]
        : [base + spread * random(0.9, 1.35), base + random(-7, 7), base - spread * random(0.9, 1.35)];
      for (const ang of angs) {
        queue.push({ x: tip[0], y: tip[1], a: ang, len: b.len * random(0.60, 0.79), depth: b.depth + 1 });
      }
    }
  }

  function jit(pts, m) {
    return pts.map(p => [p[0] + random(-m, m), p[1] + random(-m, m)]);
  }

  function stroke2(pts, curv) {
    if (pts.length < 3) brush.line(pts[0][0], pts[0][1], pts[pts.length - 1][0], pts[pts.length - 1][1]);
    else brush.spline(pts, curv);
  }

  function drawMonsoonThunderheads() {
    resetState();
    brush.wash("#1E1D33", 255);
    brush.rect(0, 0, 1200, 1200, "corner");
    brush.noWash();

    // Monumental billowing bruised-violet & slate thunderclouds (NO blocky horizontal lines!)
    brush.fillBleed(0.55, "out");
    brush.fillTexture(0.5, 0.22);

    // Towering cumulus anvil silhouette illuminated along lightning path
    const clouds = [
      { x: 185, y: 140, r: 265, col: "#44406B", a: 140 },
      { x: 465, y: 215, r: 285, col: "#524E78", a: 135 },
      { x: 830, y: 185, r: 270, col: "#312E4F", a: 155 },
      { x: 1095, y: 265, r: 245, col: "#24223B", a: 175 },
      { x: 255, y: 420, r: 295, col: "#39355C", a: 130 },
      { x: 645, y: 445, r: 280, col: "#4B4773", a: 120 },
      { x: 980, y: 485, r: 260, col: "#2D2A47", a: 150 },
      // Deep dark storm underbelly clouds
      { x: 110, y: 635, r: 230, col: "#171626", a: 185 },
      { x: 1085, y: 625, r: 240, col: "#161524", a: 195 }
    ];
    for (const c of clouds) {
      brush.fill(c.col, c.a);
      brush.circle(c.x, c.y, c.r, 0.65);
    }

    // Subtle warm terracotta dusk bounce low behind the Malaysian taman skyline
    brush.fill("#A8523A", 48);
    brush.fillBleed(0.58, "out");
    brush.rect(-20, 725, 1240, 210, "corner");
    brush.noFill();
  }

  function renderLightning() {
    resetState();
    brush.fillBleed(0.55, "out");
    brush.fillTexture(0.45, 0.15);

    // Dramatic lightning flash glow illuminating cloud edges around primary trunk!
    brush.fill("#B4C4FA", 46);
    brush.circle(175, 65, 200, 0.8);
    brush.circle(335, 215, 175, 0.8);
    brush.circle(478, 375, 150, 0.8);
    brush.fill("#CBD6FF", 30);
    for (const h of halos) brush.circle(h.x, h.y, h.r, 0.85);
    brush.noFill();

    segs.sort((a, b) => b.depth - a.depth);
    for (const s of segs) {
      const d = s.depth, p = s.pts;
      if (d <= 2) {
        brush.set("spray", "#8E9CE6", 2.2 - d * 0.35);
        stroke2(jit(p, 5), 0.9);
        brush.set("spray", "#E8EEFF", 1.5 - d * 0.25);
        stroke2(jit(p, 2.5), 0.9);
      } else if (d <= 4) {
        brush.set("spray", "#7F8BD4", 0.9);
        stroke2(jit(p, 2), 0.9);
      }
      if (d <= 3) {
        brush.set("charcoal", "#121020", 1.55 - d * 0.3);
        stroke2(jit(p, 4.0), 0.9);
      }
      let name, col, w;
      if (d <= 1) { name = "charcoal"; col = "#FFFFFF"; w = 2.15 - d * 0.45; }
      else if (d <= 3) { name = "2B"; col = "#E8EEFF"; w = 1.38 - (d - 2) * 0.28; }
      else if (d <= 5) { name = "HB"; col = "#C4D0FA"; w = 0.88 - (d - 4) * 0.14; }
      else if (d <= 7) { name = "2H"; col = "#9BA8DC"; w = 0.62 - (d - 6) * 0.08; }
      else { name = "2H"; col = "#7B88BC"; w = 0.42 - (d - 8) * 0.04; }

      brush.set(name, col, max(0.18, w));
      stroke2(p, 0.85);
      if (d <= 2) {
        brush.set("2H", "#FFFFFF", max(0.55, w * 0.58));
        stroke2(p, 0.85);
      }
      if (d >= 7 && random() < 0.38) {
        const t = p[p.length - 1], a = random(360);
        brush.set("2H", "#B8C4F0", 0.28);
        brush.line(t[0], t[1], t[0] + cos(a) * random(5, 16), t[1] + sin(a) * random(5, 16));
      }
    }
  }

  function drawMalaysianTamanRoofs() {
    // Receding rows of Malaysian suburban terrace gables + tiny cozy glowing rain-night windows!
    resetState();
    const bgRoofs = [
      { pts: [[0, 910], [155, 808], [335, 910], [335, 1020], [0, 1020]], wx: 135, wy: 878 },
      { pts: [[260, 922], [435, 822], [625, 922], [625, 1040], [260, 1040]], wx: 422, wy: 888 },
      { pts: [[560, 930], [725, 845], [905, 930], [905, 1050], [560, 1050]], wx: 0, wy: 0 },
      { pts: [[865, 912], [1055, 818], [1220, 902], [1220, 1050], [865, 1050]], wx: 1035, wy: 882 }
    ];
    for (const r of bgRoofs) {
      brush.wash("#161526", 248);
      polyShape(r.pts);
      brush.noWash();
      // Electric lightning glint along distant roof gable slopes
      brush.set("2H", "#A6B4D8", 0.8);
      brush.line(r.pts[0][0], r.pts[0][1], r.pts[1][0], r.pts[1][1]);
      brush.line(r.pts[1][0], r.pts[1][1], r.pts[2][0], r.pts[2][1]);
      // Distant glowing amber Malaysian terrace living-room window (waiting for Astro signal!)
      if (r.wx > 0) {
        brush.wash("#E8A444", 175);
        brush.rect(r.wx, r.wy, 28, 22, "corner");
        brush.noWash();
      }
    }
    // Retro Yagi TV aerial & distant swaying palm silhouette on left roof
    brush.set("2H", "#646F92", 0.9);
    brush.line(155, 808, 155, 718);
    brush.line(122, 738, 188, 732);
    for (let ax = 128; ax <= 182; ax += 13) brush.line(ax, 723, ax, 748);

    // HERO FOREGROUND WET SCALLOPED TERRACOTTA MALAYSIAN ROOF EAVES!
    resetState();
    const eavePoly = [[-20, 940], [505, 868], [1220, 965], [1220, 1220], [-20, 1220]];
    brush.wash("#592A20", 252);
    polyShape(eavePoly);
    brush.noWash();

    brush.fill("#A8523A", 148);
    brush.fillBleed(0.18, "out");
    brush.fillTexture(0.55, 0.35);
    polyShape([[-20, 940], [505, 868], [1220, 965], [1220, 1140], [-20, 1120]]);
    brush.noFill();

    brush.hatchStyle("charcoal", "#1A121C", 1.12);
    brush.hatch(14, 38, { rand: 0.14 });
    polyShape([[-20, 955], [505, 882], [1220, 980], [1220, 1220], [-20, 1220]]);
    brush.noHatch();

    // Wet Marseille terracotta tile scallops catching electric lightning shimmer
    for (let row = 0; row < 5; row++) {
      const yBase = 928 + row * 58;
      for (let x = -10; x < 1210; x += 48) {
        const slopeOff = x < 505 ? (505 - x) * 0.135 : (x - 505) * 0.132;
        const ty = yBase + slopeOff - 55;
        if (ty > 1210) continue;
        brush.set("charcoal", "#1A1016", 1.2);
        brush.spline([[x, ty], [x + 24, ty + 14], [x + 48, ty]], 0.7);
        brush.set("2H", "#DCE5FF", row < 2 ? 1.0 : 0.62);
        brush.spline([[x + 6, ty - 5], [x + 22, ty + 2], [x + 38, ty - 5]], 0.6);
      }
    }
    brush.set("charcoal", "#120D18", 2.2);
    brush.line(-10, 940, 505, 868);
    brush.line(505, 868, 1210, 965);
    brush.set("2H", "#FFFFFF", 1.5);
    brush.line(80, 926, 505, 865);
    brush.line(505, 865, 1140, 952);
  }

  function drawAstroDish() {
    // UNMISTAKABLE ELLIPTICAL GREY ASTRO SATELLITE DISH + CANTILEVERED LNB FEED HORN!
    resetState();
    const cx = 795, cy = 668;
    const tilt = -30; // Aimed boldly upward-left toward the lightning thunderhead!
    const rx = 205, ry = 132;

    // 1. Galvanized roof mast & heavy mounting plate
    brush.set("charcoal", "#111420", 3.8);
    brush.spline([[845, 956], [845, 808], [822, 740], [800, 704]], 0.35);
    brush.wash("#191D2C", 252);
    polyShape([[808, 932], [884, 938], [888, 978], [804, 972]]);
    brush.noWash();
    brush.set("2H", "#C8D4EE", 1.05);
    brush.line(838, 942, 838, 808);
    brush.line(838, 808, 816, 740);

    // 2. Elliptical concave dish geometry
    const dishPts = [];
    const innerPts = [];
    const centerPts = [];
    for (let a = 0; a < 360; a += 10) {
      const lx = cos(a) * rx, ly = sin(a) * ry;
      dishPts.push([cx + lx * cos(tilt) - ly * sin(tilt), cy + lx * sin(tilt) + ly * cos(tilt)]);
      const ilx = cos(a) * rx * 0.90, ily = sin(a) * ry * 0.88;
      innerPts.push([cx - 6 + ilx * cos(tilt) - ily * sin(tilt), cy - 4 + ilx * sin(tilt) + ily * cos(tilt)]);
      const clx = cos(a) * rx * 0.52, cly = sin(a) * ry * 0.50;
      centerPts.push([cx - 12 + clx * cos(tilt) - cly * sin(tilt), cy - 8 + clx * sin(tilt) + cly * cos(tilt)]);
    }

    // Thick dish rear shell rim offset behind
    brush.wash("#131624", 255);
    polyShape(dishPts.map(p => [p[0] + 18, p[1] + 14]));
    // Smooth parabolic metallic Astro-grey dish body
    brush.wash("#485266", 252);
    polyShape(dishPts);
    brush.wash("#67748A", 230);
    polyShape(innerPts);
    brush.wash("#8A97AD", 175);
    polyShape(centerPts);
    brush.noWash();

    // Smooth curved lower-right concave shadow crescent (NO harsh straight cut!)
    const shadowArc = [];
    for (let a = -10; a <= 155; a += 10) {
      const lx = cos(a) * rx * 0.96, ly = sin(a) * ry * 0.96;
      shadowArc.push([cx + lx * cos(tilt) - ly * sin(tilt), cy + lx * sin(tilt) + ly * cos(tilt)]);
    }
    for (let a = 155; a >= -10; a -= 12) {
      const lx = cos(a) * rx * 0.42, ly = sin(a) * ry * 0.42;
      shadowArc.push([cx + 22 + lx * cos(tilt) - ly * sin(tilt), cy + 16 + lx * sin(tilt) + ly * cos(tilt)]);
    }
    brush.wash("#1E2334", 175);
    polyShape(shadowArc);
    brush.noWash();
    brush.hatchStyle("charcoal", "#141724", 0.98);
    brush.hatch(11, 46, { rand: 0.14 });
    polyShape(shadowArc);
    brush.noHatch();

    // Minimalist curved satellite-arc emblem centered on the grey dish (geometric strokes, zero text!)
    brush.set("2B", "#262E40", 1.45);
    brush.spline([[cx - 64, cy + 14], [cx - 8, cy - 34], [cx + 58, cy - 38]], 0.6);
    brush.spline([[cx - 40, cy + 32], [cx + 12, cy - 10], [cx + 68, cy - 12]], 0.6);
    brush.circle(cx - 22, cy + 6, 8, 0.15);

    // Clean dish rim outline + blazing electric-white lightning catchlight along top-left lip
    brush.set("charcoal", "#0E101A", 2.1);
    polyShape(dishPts);
    brush.set("2H", "#FFFFFF", 1.9);
    const rimArc = [];
    for (let a = 160; a <= 338; a += 10) {
      const lx = cos(a) * rx, ly = sin(a) * ry;
      rimArc.push([cx + lx * cos(tilt) - ly * sin(tilt), cy + lx * sin(tilt) + ly * cos(tilt)]);
    }
    brush.spline(rimArc, 0.45);

    // 3. LONG CANTILEVERED LNB FEED-HORN ARM JUTTING BOLDLY OUT PAST THE DISH INTO THE STORM SKY!
    const armBase = [cx + 42, cy + 94];
    const armElbow = [cx - 86, cy + 122];
    const lnbTip = [cx - 218, cy - 86]; // Juts well OUTSIDE the dish ellipse for iconic silhouette!

    // Bold dark silhouetted arm & twin support struts
    brush.set("charcoal", "#0D101A", 3.2);
    brush.line(armBase[0], armBase[1], armElbow[0], armElbow[1]);
    brush.line(armElbow[0], armElbow[1], lnbTip[0], lnbTip[1]);
    brush.set("charcoal", "#141826", 1.5);
    brush.line(cx - 110, cy + 44, lnbTip[0] + 22, lnbTip[1] + 28);
    brush.line(cx + 68, cy - 42, lnbTip[0] + 26, lnbTip[1] + 22);

    // Unmistakable LNB Feed-Horn Receiver Head silhouetted cleanly against the violet storm sky!
    brush.wash("#191E30", 255);
    polyShape([
      [lnbTip[0] - 26, lnbTip[1] - 18], [lnbTip[0] + 18, lnbTip[1] - 32],
      [lnbTip[0] + 34, lnbTip[1] + 10], [lnbTip[0] - 10, lnbTip[1] + 24]
    ]);
    // White conical LNB cap facing back toward dish center
    brush.wash("#CFD8EC", 240);
    polyShape([
      [lnbTip[0] + 18, lnbTip[1] - 26], [lnbTip[0] + 32, lnbTip[1] - 18],
      [lnbTip[0] + 42, lnbTip[1] + 8], [lnbTip[0] + 30, lnbTip[1] + 12]
    ]);
    brush.noWash();

    // Electric-white lightning rim highlight gleaming along cantilevered arm & LNB head!
    brush.set("2H", "#FFFFFF", 1.5);
    brush.line(armElbow[0] - 3, armElbow[1] - 4, lnbTip[0] - 3, lnbTip[1] - 4);
    brush.line(lnbTip[0] - 26, lnbTip[1] - 18, lnbTip[0] + 18, lnbTip[1] - 32);

    // Coaxial cable curving neatly back to the mast
    brush.set("charcoal", "#121522", 1.15);
    brush.spline([[lnbTip[0] + 14, lnbTip[1] + 24], [cx - 72, cy + 148], [cx + 48, cy + 135], [840, 868]], 0.7);
  }

  function drawRainSlashes() {
    resetState();
    brush.set("2H", "#C8D5F2", 0.55);
    for (let i = 0; i < 190; i++) {
      const rx = random(-40, 1240), ry = random(-20, 1180), len = random(48, 135);
      brush.line(rx, ry, rx - len * 0.25, ry + len);
    }
    brush.set("spray", "#E8EEFF", 1.05);
    for (let i = 0; i < 34; i++) {
      const x = random(585, 960), y = random(535, 735);
      brush.line(x, y, x + random(-14, 14), y - random(8, 22));
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(4329);
    noiseSeed(4329);
    background("#24233B");

    drawMonsoonThunderheads();
    generateLightning();
    renderLightning();
    drawMalaysianTamanRoofs();
    drawAstroDish();
    drawRainSlashes();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
