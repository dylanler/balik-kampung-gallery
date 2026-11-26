(function () {
  // Scene 099: Fireflies Along the Dark Kampung River (Kelip-Kelip di Sungai Kampung)
  // Style: Edo Nocturne Bokashi Woodblock (ref 014.js "ukiyoe striped jelly")
  // Prussian-blue / indigo / moonlit-jade bokashi, crisp sumi keyblock lines, warm wood sampan.

  const SUMI = "#0a0b12";
  const CREAM = "#f3e9cf";
  const SEAL_RED = "#b8382a";
  const LIME = "#ebf56b";
  const GOLD = "#f7c844";
  const CORE = "#fffde6";
  const HORIZON = 548;

  // Bokashi gradient stops [y, r, g, b] — sky melts to moonlit jade, river mirrors it into ink-black
  const STOPS = [
    [0, 6, 13, 30],
    [150, 13, 30, 62],
    [360, 27, 60, 96],
    [490, 52, 104, 112],
    [HORIZON, 96, 150, 138],
    [HORIZON + 22, 50, 98, 102],
    [740, 18, 46, 62],
    [940, 9, 24, 38],
    [1200, 3, 7, 14]
  ];

  function hx(v) {
    const n = Math.max(0, Math.min(255, Math.round(v)));
    return (n < 16 ? "0" : "") + n.toString(16);
  }
  function rgbHex(r, g, b) {
    return "#" + hx(r) + hx(g) + hx(b);
  }
  function gradAt(y) {
    for (let i = 0; i < STOPS.length - 1; i++) {
      const a = STOPS[i], b = STOPS[i + 1];
      if (y <= b[0]) {
        const t = constrain((y - a[0]) / (b[0] - a[0]), 0, 1);
        const s = t * t * (3 - 2 * t);
        return [a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s, a[3] + (b[3] - a[3]) * s];
      }
    }
    const l = STOPS[STOPS.length - 1];
    return [l[1], l[2], l[3]];
  }

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function reset() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
  }

  function washPoly(pts, col, op = 255, curve = 0.2) {
    reset();
    brush.wash(col, op);
    brush.beginShape(curve);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
    brush.noWash();
  }

  function strokePoly(pts, name, col, wt, curve = 0.2, closed = true) {
    reset();
    brush.set(name, col, wt);
    brush.beginShape(curve);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(closed ? CLOSE : undefined);
  }

  function ring(x, y, r, n = 12) {
    const pts = [];
    for (let k = 0; k < n; k++) {
      const a = (k / n) * 360;
      pts.push([x + cos(a) * r, y + sin(a) * r]);
    }
    return pts;
  }

  function lobed(cx, cy, rx, ry, lobes, seed) {
    const pts = [];
    const n = lobes * 5;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * 360;
      const bump = 1 + 0.13 * abs(sin(((k % 5) / 5) * 180)) + 0.05 * sin(k * 47 + seed * 31);
      pts.push([cx + cos(a) * rx * bump, cy + sin(a) * ry * bump]);
    }
    return pts;
  }

  function inPoly(x, y, pts) {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }

  // ---------------------------------------------------------------- geometry
  const LEFT_BANK = [[-20, 512], [150, 520], [300, 538], [430, 566], [470, 584], [400, 602], [270, 628], [130, 668], [-20, 720]];
  const RIGHT_BANK = [[1220, 506], [1040, 516], [900, 536], [770, 566], [728, 586], [800, 606], [930, 634], [1070, 676], [1220, 732]];

  // Canopy puffs [cx, cy, rx, ry]
  const PUFFS_L = [
    [40, 40, 170, 120], [210, 20, 150, 100], [370, 50, 120, 80],
    [60, 190, 160, 110], [230, 175, 140, 92], [390, 210, 112, 72],
    [70, 330, 150, 96], [235, 320, 130, 84], [400, 360, 104, 64], [505, 395, 80, 50],
    [90, 450, 130, 74], [255, 455, 112, 64], [380, 480, 84, 48]
  ];
  const PUFFS_R = PUFFS_L.map(([x, y, rx, ry], i) => [1200 - x + (i % 2 ? 14 : -8), y + (i % 3) * 8 - 6, rx, ry]);

  const BOUGHS_L = [
    [[-10, 560], [90, 470], [230, 410], [380, 392], [520, 405]],
    [[-10, 400], [130, 320], [300, 290], [450, 318]],
    [[-10, 250], [140, 190], [300, 175], [420, 210]],
    [[160, 520], [250, 470], [345, 455]]
  ];
  const BOUGHS_R = BOUGHS_L.map((b) => b.map(([x, y], i) => [1200 - x, y + (i % 2 ? 8 : -4)]));

  function sky() {
    // Bokashi bands (strictly integer-rounded hex — no colour garbage)
    const bands = 150;
    for (let i = 0; i < bands; i++) {
      const y0 = (i * 1200) / bands;
      const c = gradAt(y0 + 4);
      reset();
      brush.wash(rgbHex(c[0], c[1], c[2]), 255);
      brush.rect(0, y0 - 1, 1200, 1200 / bands + 2);
    }
    brush.noWash();

    // Ichimonji bokashi: darker indigo band printed across the very top edge
    washPoly([[0, 0], [1200, 0], [1200, 70], [0, 92]], "#050a1c", 120, 0);
    washPoly([[0, 0], [1200, 0], [1200, 34], [0, 44]], "#03060f", 110, 0);

    // Woodgrain of the cherry keyblock — gentle wandering grain lines
    for (let y = 18; y < 1190; y += 17) {
      const c = gradAt(y);
      const lift = y < HORIZON ? 16 : 12;
      reset();
      brush.set("2H", rgbHex(c[0] + lift, c[1] + lift + 4, c[2] + lift + 6), 0.42);
      const w = random(-6, 6);
      brush.spline([[-10, y], [300, y + w], [620, y - w * 0.6 + random(-3, 3)], [900, y + w * 0.4], [1210, y + random(-4, 4)]], 0.35);
    }
    // Woodgrain knots
    for (const [kx, ky] of [[220, 380], [930, 300], [610, 980], [180, 1060]]) {
      const c = gradAt(ky);
      reset();
      brush.set("2H", rgbHex(c[0] + 20, c[1] + 24, c[2] + 26), 0.45);
      for (let k = 0; k < 4; k++) brush.arc(kx, ky, 14 + k * 9, 190, 350);
    }

    // Stars
    for (let i = 0; i < 70; i++) {
      const sx = random(330, 870), sy = random(60, 440);
      const r = random(0.9, 2.1);
      washPoly(ring(sx, sy, r, 6), "#e6efe6", random(130, 230), 0);
    }
  }

  function moon() {
    const mx = 612, my = 150;
    // Layered soft halo (same colour accumulates in one mask → bokashi falloff)
    reset();
    brush.wash("#bfe0d2", 16);
    for (const r of [210, 160, 118, 86, 62]) washPoly(ring(mx, my, r, 28), "#bfe0d2", 16, 0.3);
    // Moon disc
    washPoly(ring(mx, my, 44, 28), "#f6efcf", 255, 0.3);
    // Crescent bite in the exact sky colour
    const c = gradAt(my - 10);
    washPoly(ring(mx + 19, my - 11, 40, 28), rgbHex(c[0] + 6, c[1] + 10, c[2] + 14), 255, 0.3);
    strokePoly(ring(mx, my, 44, 28).slice(5, 22), "rotring", "#d8cfa8", 0.8, 0.3, false);
  }

  function horizonBend() {
    // Distant dark river-bend treeline
    const tl = [[300, 552]];
    for (let x = 300; x <= 900; x += 20) tl.push([x, 536 - 14 * abs(sin(x * 1.7)) - (x > 450 && x < 760 ? 4 : 10)]);
    tl.push([900, 552]);
    washPoly(tl, "#0f2a32", 245, 0.35);
    strokePoly(tl, "rotring", SUMI, 1.2, 0.35);
    // Moonlit mist ribbons (bokashi strips)
    washPoly([[260, 540], [600, 528], [940, 540], [930, 560], [600, 566], [270, 560]], "#8cc0b0", 70, 0.4);
    washPoly([[330, 555], [600, 548], [880, 556], [860, 572], [340, 572]], "#a8d4c2", 50, 0.4);
  }

  function water() {
    // Mirrored canopy darkness falling onto the water beneath both banks
    for (const [pf, bank] of [[PUFFS_L, LEFT_BANK], [PUFFS_R, RIGHT_BANK]]) {
      for (const [cx, cy, rx, ry] of pf) {
        if (cy < 140) continue;
        const my = 600 + (600 - cy) * 0.62;
        washPoly(lobed(cx, my, rx * 0.95, ry * 0.55, 6, cx), "#04101a", 150, 0.4);
      }
    }

    // Moon glitter road down the centre — broken cream dashes (Hiroshige style)
    for (let y = 580; y < 1150; y += random(9, 15)) {
      const spread = 18 + (y - 580) * 0.16;
      const n = floor(random(1, 3));
      for (let k = 0; k < n; k++) {
        const cx = 612 + random(-spread, spread);
        const w = random(10, 26) * (0.7 + (y - 580) / 900);
        reset();
        brush.set("pen", random() < 0.7 ? "#e9e2bf" : "#a9d0c0", random(0.6, 1.1));
        brush.line(cx - w / 2, y, cx + w / 2, y + random(-1, 1));
      }
    }

    // Calm ukiyo-e ripple lines across open water
    for (let i = 0; i < 46; i++) {
      const y = random(585, 1170);
      const x = random(250, 950);
      const w = random(50, 160) * (0.6 + (y - 580) / 600);
      reset();
      brush.set("pen", random() < 0.5 ? "#4f8a86" : "#33666c", random(0.5, 0.85));
      brush.spline([[x - w / 2, y], [x - w / 4, y - 2.5], [x + w / 4, y + 2], [x + w / 2, y]], 0.5);
    }
  }

  function buildFireflies() {
    const flies = [];
    for (const pf of [PUFFS_L, PUFFS_R]) {
      for (const [cx, cy, rx, ry] of pf) {
        const inner = pf === PUFFS_L ? cx / 520 : (1200 - cx) / 520;
        const n = floor(8 + inner * 12 + (cy > 280 ? 6 : 0));
        for (let k = 0; k < n; k++) {
          const a = random(360), d = sqrt(random());
          flies.push({
            x: cx + cos(a) * rx * 1.05 * d,
            y: cy + sin(a) * ry * 1.05 * d + 10,
            r: random(1.3, 3.3),
            gold: random() < 0.45
          });
        }
      }
    }
    // Along the overhanging boughs (the "breathing" lines of light)
    for (const b of BOUGHS_L.concat(BOUGHS_R)) {
      for (let k = 0; k < 16; k++) {
        const t = random();
        const seg = min(b.length - 2, floor(t * (b.length - 1)));
        const f = t * (b.length - 1) - seg;
        flies.push({
          x: lerp(b[seg][0], b[seg + 1][0], f) + random(-18, 18),
          y: lerp(b[seg][1], b[seg + 1][1], f) + random(-6, 26),
          r: random(1.6, 3.6),
          gold: random() < 0.5
        });
      }
    }
    // Wanderers drifting out over the dark water toward the sampan
    const wand = [[520, 470], [560, 430], [655, 455], [700, 500], [585, 520], [470, 600], [740, 620], [640, 640], [540, 690], [690, 715], [420, 680], [800, 680], [610, 590]];
    for (const [x, y] of wand) flies.push({ x: x + random(-8, 8), y: y + random(-8, 8), r: random(2.2, 3.8), gold: random() < 0.6, wander: true });
    return flies.filter((f) => f.x > -10 && f.x < 1210 && f.y > 20);
  }

  function fireflyReflections(flies) {
    // Vertical shimmering trails mirrored on the glassy river
    const groups = { [GOLD]: [], [LIME]: [] };
    for (const f of flies) {
      if (random() > 0.62 && !f.wander) continue;
      const ry = f.wander ? 1200 - f.y * 0.55 : 600 + (600 - f.y) * 0.62;
      if (ry < 590 || ry > 1170) continue;
      if (inPoly(f.x, ry, LEFT_BANK) || inPoly(f.x, ry, RIGHT_BANK)) continue;
      groups[f.gold ? GOLD : LIME].push([f.x, ry, f.r]);
    }
    for (const col of [GOLD, LIME]) {
      reset();
      for (const [x, y, r] of groups[col]) {
        const n = floor(random(2, 5));
        for (let k = 0; k < n; k++) {
          const yy = y + k * random(5, 9);
          const w = r * random(2.2, 4.5) * (1 - k * 0.15);
          brush.set("pen", col, random(0.5, 0.9));
          brush.line(x - w + random(-2, 2), yy, x + w + random(-2, 2), yy);
        }
      }
    }
    // Soft pooled glow on the water under the canopies
    for (const [x, y] of [[300, 700], [180, 780], [900, 700], [1030, 790], [620, 760]]) {
      washPoly(ring(x, y, 110, 20), GOLD, 9, 0.4);
    }
  }

  function banks() {
    for (const [bank, isL] of [[LEFT_BANK, true], [RIGHT_BANK, false]]) {
      washPoly(bank, "#08151a", 255, 0.25);
      // Moonlit jade rim along the water line
      const rim = bank.slice(3, 6);
      reset();
      brush.set("pen", "#5f9e92", 1.0);
      brush.spline(rim, 0.5);
      strokePoly(bank, "rotring", SUMI, 2.0, 0.25);

      // Arched mangrove stilt roots stepping into the river
      const base = isL ? [[60, 640], [130, 618], [200, 600], [270, 588], [340, 578], [400, 584]] : [[1140, 650], [1070, 626], [1000, 606], [930, 592], [860, 580], [800, 588]];
      for (const [x, y] of base) {
        for (let k = 0; k < 3; k++) {
          const ox = x + (k - 1) * 16;
          reset();
          brush.set("rotring", SUMI, 1.6);
          brush.spline([[ox, y - 70 - k * 8], [ox + (isL ? 10 : -10) + (k - 1) * 10, y - 26], [ox + (k - 1) * 24, y + 6]], 0.5);
        }
        reset();
        brush.set("pen", "#3c6f68", 0.7);
        brush.line(x - 34, y + 8, x + 34, y + 8);
      }
      // Trunks rising into the canopy
      const trunks = isL ? [[90, 640, 70, 360], [220, 600, 200, 380], [330, 578, 330, 420]] : [[1110, 650, 1130, 360], [980, 606, 1000, 380], [870, 582, 880, 420]];
      for (const [x0, y0, x1, y1] of trunks) {
        reset();
        brush.set("marker", "#0b161a", 4.2);
        brush.spline([[x0, y0], [lerp(x0, x1, 0.5) + (isL ? -12 : 12), (y0 + y1) / 2], [x1, y1]], 0.5);
        brush.set("rotring", SUMI, 1.8);
        brush.spline([[x0, y0], [lerp(x0, x1, 0.5) + (isL ? -12 : 12), (y0 + y1) / 2], [x1, y1]], 0.5);
      }
    }
  }

  function canopy() {
    for (const [pf, boughs, isL] of [[PUFFS_L, BOUGHS_L, true], [PUFFS_R, BOUGHS_R, false]]) {
      // Boughs behind the foliage
      for (let i = 0; i < boughs.length; i++) {
        reset();
        brush.set("marker", "#0c171b", i === 0 ? 4.4 : 3.2);
        brush.spline(boughs[i], 0.5);
        brush.set("rotring", SUMI, 1.7);
        brush.spline(boughs[i], 0.5);
      }
      // Foliage masses: deep indigo-green, layered like separate colour blocks
      for (let i = 0; i < pf.length; i++) {
        const [cx, cy, rx, ry] = pf[i];
        const shape = lobed(cx, cy, rx, ry, 7, i + (isL ? 0 : 50));
        washPoly(shape, i % 3 === 0 ? "#0f2a2a" : i % 3 === 1 ? "#0c2124" : "#11302c", 252, 0.4);
        // Moonlit top block (offset upper-inner light plate)
        const lx = cx + (isL ? 0.12 : -0.12) * rx;
        const hl = lobed(lx, cy - ry * 0.32, rx * 0.62, ry * 0.42, 5, i * 3 + 7);
        washPoly(hl, "#1e4b44", 200, 0.4);
        strokePoly(shape, "rotring", SUMI, 1.7, 0.4);
        // Little curl-strokes of leaf pattern (woodblock foliage motif)
        reset();
        brush.set("pen", "#2f6a5e", 0.75);
        for (let k = 0; k < 5; k++) {
          const ax = cx + random(-rx * 0.6, rx * 0.6), ay = cy + random(-ry * 0.4, ry * 0.5);
          brush.arc(ax, ay, random(8, 14), 200, 340);
        }
      }
      // Hanging berembang leaves along the river-facing edges — wash all, then key-line all
      const leaves = [];
      for (let i = 0; i < 46; i++) {
        const b = boughs[i % boughs.length];
        const p = b[1 + floor(random(b.length - 1))];
        const lx = p[0] + random(-40, 40), ly = p[1] + random(4, 46);
        const ang = 90 + random(-35, 35) + (isL ? -12 : 12);
        const L = random(18, 30);
        leaves.push([
          [lx, ly],
          [lx + cos(ang - 22) * L * 0.55, ly + sin(ang - 22) * L * 0.55],
          [lx + cos(ang) * L, ly + sin(ang) * L],
          [lx + cos(ang + 22) * L * 0.55, ly + sin(ang + 22) * L * 0.55]
        ]);
      }
      for (const lf of leaves) washPoly(lf, "#173a34", 240, 0.35);
      for (const lf of leaves) strokePoly(lf, "rotring", SUMI, 0.9, 0.35);
    }
  }

  function drawFireflies(flies) {
    // Pass 1: wide warm halos (accumulating into living clouds of light)
    reset();
    for (const f of flies) washPoly(ring(f.x, f.y, f.r * 7.5, 14), GOLD, 13, 0.4);
    // Pass 2: chartreuse inner glow
    for (const f of flies) washPoly(ring(f.x, f.y, f.r * 3.3, 12), LIME, 38, 0.4);
    // Pass 3: coloured bodies
    for (const f of flies) if (f.gold) washPoly(ring(f.x, f.y, f.r * 1.5, 10), "#ffd95a", 190, 0.4);
    for (const f of flies) if (!f.gold) washPoly(ring(f.x, f.y, f.r * 1.5, 10), "#f1fb86", 190, 0.4);
    // Pass 4: white-hot cores
    for (const f of flies) washPoly(ring(f.x, f.y, f.r * 0.7, 8), CORE, 255, 0.3);
    // Sparkle crosses on the brightest
    reset();
    brush.set("pen", "#fffbd2", 0.6);
    for (const f of flies) {
      if (f.r < 3.0) continue;
      const L = f.r * 3.4;
      brush.line(f.x - L, f.y, f.x + L, f.y);
      brush.line(f.x, f.y - L, f.x, f.y + L);
    }
  }

  function sampan() {
    const WL = 858; // waterline
    const hull = [[292, 770], [346, 800], [600, 816], [846, 800], [902, 764], [878, 812], [806, 846], [600, 862], [400, 852], [328, 818]];

    // Reflection — inverted hull, broken by ripple lines
    const refl = hull.map(([x, y]) => [x, WL + (WL - y) * 0.85]);
    washPoly(refl, "#03080e", 210, 0.3);
    reset();
    brush.set("pen", "#1d3f48", 1.1);
    for (let y = WL + 6; y < WL + 85; y += 7) brush.line(300 + random(0, 30), y, 880 - random(0, 30), y);
    // Lantern reflection
    reset();
    brush.set("pen", GOLD, 0.9);
    for (let k = 0; k < 6; k++) {
      const y = WL + 14 + k * 11;
      const w = 10 - k;
      brush.line(372 - w, y, 372 + w, y);
    }

    // Wake: gently parting V-ripples from the bow (cream & jade keylines)
    reset();
    const wakes = [
      [[300, 836], [230, 870], [140, 900], [40, 925]],
      [[312, 852], [250, 900], [170, 950], [80, 990]],
      [[860, 846], [930, 878], [1030, 905], [1150, 925]],
      [[830, 858], [900, 905], [990, 955], [1100, 995]]
    ];
    for (let i = 0; i < wakes.length; i++) {
      brush.set("pen", i % 2 ? "#79aea4" : "#cfe2cf", i % 2 ? 0.8 : 1.1);
      brush.spline(wakes[i], 0.5);
    }

    // Hull — warm cengal timber lit by kelip-kelip glow
    washPoly(hull, "#3a2418", 255, 0.3);
    // Inner deck plate visible above the gunwale
    const deck = [[346, 800], [600, 806], [846, 800], [826, 790], [600, 794], [372, 790]];
    washPoly(deck, "#6b4529", 255, 0.3);
    // Plank seams
    reset();
    brush.set("pen", "#7c5233", 1.0);
    brush.spline([[322, 812], [460, 832], [600, 838], [760, 830], [880, 806]], 0.5);
    brush.spline([[350, 830], [470, 846], [600, 850], [740, 844], [840, 826]], 0.5);
    // Warm firefly-gold glint along the gunwale
    brush.set("pen", GOLD, 1.2);
    brush.spline([[300, 772], [350, 801], [600, 817], [845, 801], [898, 767]], 0.4);
    strokePoly(hull, "rotring", SUMI, 2.3, 0.3);

    // Prow lantern on a short post
    reset();
    brush.set("rotring", SUMI, 1.6);
    brush.line(372, 798, 372, 752);
    washPoly(ring(372, 744, 36, 18), GOLD, 26, 0.4);
    washPoly(ring(372, 744, 18, 14), "#ffd27a", 70, 0.4);
    washPoly([[363, 734], [381, 734], [384, 756], [360, 756]], "#f7c560", 255, 0.2);
    strokePoly([[363, 734], [381, 734], [384, 756], [360, 756]], "rotring", SUMI, 1.2, 0.2);
    washPoly(ring(372, 745, 4, 8), CORE, 255, 0.2);

    // Seated child pointing up at the fireflies
    const child = [[540, 808], [592, 808], [588, 786], [580, 770], [566, 764], [552, 770], [544, 786]];
    washPoly(child, "#0b1018", 255, 0.35);
    washPoly(ring(566, 752, 11, 14), "#0b1018", 255, 0.35);
    reset();
    brush.set("marker", "#0b1018", 2.2);
    brush.spline([[560, 776], [538, 752], [520, 728]], 0.4);
    brush.set("pen", "#e8cf7a", 0.7);
    brush.spline([[555, 742], [565, 740], [577, 748]], 0.4);
    brush.spline([[580, 772], [590, 788]], 0.3);
    strokePoly(child, "rotring", SUMI, 1.1, 0.35);

    // Boatman with terendak hat, poling at the stern
    const body = [[764, 800], [800, 800], [796, 742], [794, 706], [770, 706], [768, 742]];
    washPoly(body, "#0b1018", 255, 0.2);
    washPoly(ring(782, 694, 11, 14), "#0b1018", 255, 0.3);
    const hat = [[738, 694], [782, 664], [826, 694], [782, 688]];
    washPoly(hat, "#2a2018", 255, 0.25);
    strokePoly(hat, "rotring", SUMI, 1.4, 0.25);
    reset();
    brush.set("pen", "#d9b86a", 0.8);
    brush.line(746, 692, 782, 668);
    // Pole
    brush.set("marker", "#1c140f", 2.0);
    brush.line(742, 618, 848, 900);
    brush.set("rotring", SUMI, 1.0);
    brush.line(742, 618, 848, 900);
    // Arms
    brush.set("marker", "#0b1018", 2.4);
    brush.line(772, 712, 760, 668);
    brush.line(792, 714, 772, 696);
    brush.set("pen", "#e8cf7a", 0.7);
    brush.line(770, 742, 768, 798);
    strokePoly(body, "rotring", SUMI, 1.1, 0.2);
    // Ripple ring where the pole enters the water
    reset();
    brush.set("pen", "#a9cfc2", 0.9);
    brush.arc(848, 900, 30, 200, 340);
    brush.arc(848, 900, 52, 205, 335);
  }

  function foregroundWater() {
    // Stylised Hiroshige ripple scallops along the bottom edge
    for (let row = 0; row < 3; row++) {
      const y = 1080 + row * 38;
      for (let x = -30; x < 1230; x += 64) {
        const ox = x + (row % 2) * 32;
        reset();
        brush.set("pen", row === 0 ? "#4b8580" : "#2f5f63", 0.9);
        brush.arc(ox, y + 14, 30, 200, 340);
        brush.set("pen", "#8fbdb0", 0.55);
        brush.arc(ox, y + 18, 18, 215, 325);
      }
    }
  }

  function cartouche(x, y, w, h) {
    const rect = [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]];
    washPoly(rect, CREAM, 245, 0);
    strokePoly(rect, "rotring", SUMI, 2.4, 0);
    const inner = [[x - w / 2 + 7, y - h / 2 + 7], [x + w / 2 - 7, y - h / 2 + 7], [x + w / 2 - 7, y + h / 2 - 7], [x - w / 2 + 7, y + h / 2 - 7]];
    strokePoly(inner, "rotring", SUMI, 1.0, 0);
    // Faint bokashi blush inside the cartouche
    washPoly([[x - w / 2 + 8, y + h / 2 - 50], [x + w / 2 - 8, y + h / 2 - 50], [x + w / 2 - 8, y + h / 2 - 8], [x - w / 2 + 8, y + h / 2 - 8]], "#9cc4b8", 60, 0);
    // Pseudo-calligraphy (vector strokes only)
    reset();
    const rows = [-h * 0.32, -h * 0.11, h * 0.1, h * 0.3];
    for (let r = 0; r < rows.length; r++) {
      const gy = y + rows[r], hw = w * 0.22;
      brush.set("marker", "#14101c", 2.0);
      brush.line(x, gy - h * 0.055, x, gy + h * 0.055);
      brush.line(x - hw, gy - h * 0.022, x + hw, gy - h * 0.03);
      brush.line(x - hw * 0.78, gy + h * 0.032, x + hw * 0.82, gy + h * 0.028);
      if (r % 2 === 0) {
        brush.set("pen", "#14101c", 1.1);
        brush.line(x - hw * 0.65, gy - h * 0.045, x + hw * 0.62, gy + h * 0.045);
      }
    }
    const sy = y + h / 2 + 32;
    washPoly([[x - w * 0.32, sy - 22], [x + w * 0.32, sy - 22], [x + w * 0.32, sy + 22], [x - w * 0.32, sy + 22]], SEAL_RED, 248, 0);
    reset();
    brush.set("pen", CREAM, 1.4);
    brush.line(x - w * 0.18, sy - 8, x + w * 0.18, sy - 8);
    brush.line(x - w * 0.18, sy + 6, x + w * 0.14, sy + 6);
    brush.set("marker", CREAM, 1.4);
    brush.line(x, sy - 14, x, sy + 14);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(9904);
    noiseSeed(9904);
    background(6, 13, 30);

    sky();
    moon();
    horizonBend();
    water();
    const flies = buildFireflies();
    fireflyReflections(flies);
    banks();
    canopy();
    drawFireflies(flies);
    sampan();
    foregroundWater();
    cartouche(96, 168, 100, 190);

    // Washi paper grain
    reset();
    brush.set("spray", "#f3e9cf", 0.5);
    for (let i = 0; i < 50; i++) {
      const px = random(60, 1140), py = random(60, 1140);
      brush.line(px, py, px + 1, py + 1);
    }

    reset();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
