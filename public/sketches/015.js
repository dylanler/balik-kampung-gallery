(function () {
  // Scene 015: Galah Panjang at Golden Hour
  // Style: Golden Heat-Haze Mirage Shimmer (inspired by BrushArena ref 001.js)

  const HL = 718; // low sunset horizon line so an immense luminous apricot-lemon sky dominates!
  const OCH = ["#E89C34", "#F2B644", "#D97C28", "#F7C85C", "#CC6A26"];
  const MIRAGE_COLS = ["#F5AA4A", "#F7C866", "#FFBE78", "#E68256", "#FCE9B5", "#F8C2CE"];
  const DUST_COLS = ["#FFFFFF", "#FFF7D6", "#FCE9B5", "#F7C552"];

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    // Exact atmospheric shimmer brush suite from ref 001.js (delicate low opacities so forms breathe!)
    brush.add("haze", {
      type: "marker", weight: 5.2, scatter: 0.55, opacity: 125, spacing: 0.4,
      pressure: [0.7, 1.15, 0.7], markerTip: false, noise: 0.5
    });
    brush.add("hazeMid", {
      type: "marker", weight: 5.8, scatter: 0.75, opacity: 62, spacing: 0.4,
      pressure: [0.6, 1.15, 0.6], markerTip: false, noise: 0.6
    });
    brush.add("hazeSoft", {
      type: "marker", weight: 6.5, scatter: 0.95, opacity: 26, spacing: 0.4,
      pressure: [0.5, 1.1, 0.5], markerTip: false, noise: 0.7
    });
    brush.add("veil", {
      type: "marker", weight: 28, scatter: 1.2, opacity: 14, spacing: 0.35,
      pressure: [0.4, 1.2, 0.4], markerTip: false, noise: 0.6
    });
    brush.add("ribbon", {
      type: "marker", weight: 7.5, scatter: 0.7, opacity: 24, spacing: 0.4,
      pressure: [0.3, 1.2, 0.3], markerTip: false, noise: 0.6
    });
    brush.add("sandgrain", {
      type: "spray", weight: 2.0, scatter: 10, opacity: 175, spacing: 1.2,
      pressure: [0.8, 1.2, 0.8]
    });
    brush.add("mist", {
      type: "spray", weight: 1.7, scatter: 5.0, opacity: 225, spacing: 0.9,
      pressure: [1.3, 0.5]
    });

    brush.addField("shimmer", (_t, field) => {
      const D = Math.PI / 180;
      for (let c = 0; c < field.length; c++) {
        for (let r = 0; r < field[0].length; r++) {
          field[c][r] =
            9.5 * Math.sin((c * 21 + r * 37) * D) +
            5.0 * Math.sin((c * 9 - r * 53 + 40) * D) +
            3.0 * Math.sin((c * 47 + r * 11) * D);
        }
      }
      return field;
    });
  }

  // Horizontal slice builder for Galah Panjang line guards (wide outstretched arms!) & agile runners
  function playerSlices(p) {
    const out = [];
    const h = p.h, W = p.W;
    const dt = 3.0 / h;
    const hair = "#241224";

    for (let t = 0; t <= 1.0001; t += dt) {
      const segs = [];
      const leanX = p.lean * (0.5 - t) * h * 0.24;

      // Head
      const tc = 0.145, ry = 0.082;
      if (abs(t - tc) < ry) {
        const hw = h * 0.058 * sqrt(max(0, 1 - sq((t - tc) / ry)));
        segs.push({ cx: leanX, hw, col: t < tc - 0.025 ? hair : p.skin });
      }
      // Neck
      if (t >= 0.22 && t < 0.26) segs.push({ cx: leanX, hw: W * 0.36, col: p.skin });

      // Wide outstretched wing-like arms for Guards, pumping arms for Sprinting Runners!
      if (p.role === "guard") {
        if (t >= 0.28 && t <= 0.365) {
          const u = (t - 0.28) / 0.085;
          const span = W * p.armSpan;
          const thick = sin(u * 180) * 0.55 + 0.45;
          segs.push({ cx: leanX - span * 0.56, hw: span * 0.46 * thick, col: p.skin });
          segs.push({ cx: leanX + span * 0.56, hw: span * 0.46 * thick, col: p.skin });
        }
      } else {
        if (t >= 0.26 && t <= 0.48) {
          const u = (t - 0.26) / 0.22;
          segs.push({ cx: leanX + lerp(W * 0.9, W * 2.5, u), hw: W * 0.34, col: p.skin });
          segs.push({ cx: leanX + lerp(-W * 0.9, -W * 2.4, u), hw: W * 0.34, col: p.skin });
        }
      }

      // Torso (vibrant backlit kampung jerseys!)
      if (t >= 0.25 && t < 0.54) {
        const u = (t - 0.25) / 0.29;
        segs.push({ cx: leanX, hw: W * lerp(1.12, 0.86, u), col: p.shirt });
      }
      // Shorts
      if (t >= 0.54 && t <= 0.68) {
        const u = (t - 0.54) / 0.14;
        segs.push({ cx: leanX * 0.55, hw: W * lerp(0.95, 1.06, u), col: p.shorts });
      }
      // Athletic stance legs
      if (t >= 0.67 && t <= 1.0) {
        const u = (t - 0.67) / 0.33;
        const spreadL = p.role === "guard" ? lerp(-W * 0.48, -W * 2.0, u) : lerp(-W * 0.35, -W * 2.6, u);
        const spreadR = p.role === "guard" ? lerp(W * 0.48, W * 2.0, u) : lerp(W * 0.35, W * 2.4, u);
        segs.push({ cx: leanX * 0.3 + spreadL, hw: W * lerp(0.38, 0.26, u), col: p.skin });
        segs.push({ cx: leanX * 0.3 + spreadR, hw: W * lerp(0.38, 0.26, u), col: p.skin });
      }

      out.push({ t, segs });
    }
    return out;
  }

  function drawUprightPlayer(p, slices) {
    brush.noField();
    const top = p.footY - p.h;
    // 1. Subtle horizontal heat-vibration ghosts
    for (const s of slices) {
      const y = top + s.t * p.h;
      const amp = 1.2 + 3.6 * s.t;
      const dx = amp * sin(y * 30 + p.phase);
      for (const g of s.segs) {
        const x = p.x + g.cx + dx;
        const off = random(5, 12) * (random() < 0.5 ? -1 : 1);
        brush.set("hazeSoft", g.col, 1);
        brush.line(x - g.hw + off - 3, y, x + g.hw + off + 3, y + random(-0.4, 0.4));
      }
    }
    // 2. Crisp trembling body slices (rich & readable!)
    for (const s of slices) {
      const y = top + s.t * p.h;
      const amp = 1.0 + 3.0 * s.t;
      const dx = amp * sin(y * 30 + p.phase) + random(-0.7, 0.7);
      for (const g of s.segs) {
        const x = p.x + g.cx + dx;
        const hw = max(g.hw, 2.0);
        brush.set("haze", g.col, 1.05);
        brush.line(x - hw, y, x + hw, y);
      }
    }
    brush.noStroke();
  }

  function drawMirageReflection(p, slices) {
    // Soft trembling inverted heat-mirage shadow echo shimmering below feet!
    brush.field("shimmer");
    const echoH = p.h * 0.65;
    for (const s of slices) {
      const tt = 1 - s.t;
      const y = p.footY + 6 + tt * echoH;
      if (y > 1205) continue;
      if (sin(y * 11 + p.phase * 2) > 0.65) continue;
      if (random() < 0.25) continue;
      const dx = 9 * sin(y * 17 + p.phase) + tt * 28;
      for (const g of s.segs) {
        const L = max(g.hw * 2.2, 5);
        const x0 = p.x + g.cx * 1.12 - L * 0.5 + dx;
        brush.set(tt > 0.48 ? "hazeSoft" : "hazeMid", tt > 0.4 ? "#4a3248" : g.col, 0.92);
        brush.flowLine(x0, y, L, 0);
      }
    }
    brush.noField();
    brush.noStroke();
  }

  function drawDustSplash(cx, cy, s, n) {
    brush.noField();
    for (let i = 0; i < n; i++) {
      const a = random(205, 335);
      const r = s * random(0.45, 1.1);
      const ex = cos(a) * r, ey = sin(a) * r;
      brush.set("mist", random(DUST_COLS), random(0.55, 1.2));
      brush.spline([[cx, cy], [cx + ex * 0.55, cy + ey * 0.65], [cx + ex, cy + ey * 0.8 + r * 0.1]], 0.6);
    }
    brush.noStroke();
  }

  function drawKampungHorizon() {
    brush.noField();

    // Soft misty distant tropical hills melting into sunset haze
    brush.noStroke();
    brush.fillBleed(0.28);
    brush.fillTexture(0.25, 0.12);
    brush.fill("#e0985c", 90);
    brush.beginShape(0.45);
    brush.vertex(-30, HL + 12);
    brush.vertex(180, HL - 56);
    brush.vertex(420, HL - 30);
    brush.vertex(680, HL - 58);
    brush.vertex(960, HL - 40);
    brush.vertex(1230, HL - 26);
    brush.vertex(1230, HL + 18);
    brush.vertex(-30, HL + 18);
    brush.endShape(true);
    brush.noFill();

    // Graceful pitched timber kampung stilt-houses along left & right horizon
    const houses = [
      { x: 138, w: 122, h: 52 },
      { x: 298, w: 92, h: 40 },
      { x: 968, w: 134, h: 54 }
    ];
    for (const hs of houses) {
      for (let dy = 0; dy < hs.h; dy += 4) {
        const y = HL - 10 - hs.h + dy;
        const frac = dy < hs.h * 0.52 ? dy / (hs.h * 0.52) : 0.82;
        const hw = hs.w * 0.5 * max(0.1, frac);
        const jit = 2.6 * sin(y * 26);
        brush.set("hazeMid", dy < hs.h * 0.52 ? "#6b4348" : "#80544c", 0.92);
        brush.line(hs.x - hw + jit, y, hs.x + hw + jit, y);
      }
      // Stilts
      brush.set("hazeMid", "#5e383c", 0.7);
      for (const sx of [-0.32, 0, 0.32]) {
        brush.line(hs.x + sx * hs.w, HL - 10, hs.x + sx * hs.w, HL + 4);
      }
    }

    // Swaying coastal/kampung coconut palms framing left & right edges (leaving glowing center clear!)
    const palms = [
      [68, HL + 4, 210, 26], [218, HL + 2, 175, -18],
      [918, HL + 2, 165, -20], [1078, HL + 4, 218, -26], [1148, HL + 5, 172, 16]
    ];
    for (const [px, py, ph, lean] of palms) {
      for (let y = py; y >= py - ph; y -= 5.2) {
        const u = (py - y) / ph;
        const cx = px + lean * u * u + 2.0 * sin(y * 24);
        const w = lerp(6.8, 2.6, u);
        brush.set("hazeMid", "#6e4c42", 0.88);
        brush.line(cx - w, y, cx + w, y);
      }
      const topX = px + lean, topY = py - ph;
      for (let f = 0; f < 7; f++) {
        const ang = -170 + f * 52 + random(-9, 9);
        const len = random(52, 90);
        brush.set("hazeMid", f % 2 === 0 ? "#6e8547" : "#785a44", 0.88);
        brush.spline([
          [topX, topY],
          [topX + cos(ang) * len * 0.55, topY + sin(ang) * len * 0.45 - 8],
          [topX + cos(ang) * len, topY + sin(ang) * len + 18]
        ], 0.5);
      }
    }
    brush.noStroke();
  }

  function drawChalkCourt() {
    // Crisp, gleaming perspective white chalk Galah Panjang court lines!
    const vpX = 600;
    const project = (u, v) => {
      const y = lerp(HL + 18, 1185, Math.pow(v, 1.38));
      const halfW = lerp(185, 750, Math.pow(v, 1.36));
      return [vpX + u * halfW, y];
    };

    const drawChalkLine = (pA, pB, wt = 1.35) => {
      const steps = 16;
      const pts1 = [], pts2 = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = lerp(pA[0], pB[0], t), y = lerp(pA[1], pB[1], t);
        const sh = 3.5 * sin(y * 20);
        pts1.push([x + sh, y]);
        pts2.push([x - sh * 0.5 + 1.8, y + 2.2]);
      }
      brush.set("haze", "#fffdf2", wt);
      brush.spline(pts1, 0.35);
      brush.set("hazeMid", "#f7e7c4", wt * 0.8);
      brush.spline(pts2, 0.35);
    };

    brush.noField();
    // Side borders & central spine line
    drawChalkLine(project(-1, 0.04), project(-1, 1.0), 1.4);
    drawChalkLine(project(1, 0.04), project(1, 1.0), 1.4);
    drawChalkLine(project(0, 0.04), project(0, 1.0), 1.5);
    // 4 Horizontal guard lines across the kampung yard
    for (const v of [0.06, 0.28, 0.56, 0.86]) {
      drawChalkLine(project(-1, v), project(1, v), 1.2 + v * 0.55);
    }
    brush.noStroke();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(1509);
    noiseSeed(1509);

    // 1. IMMENSE, RADIANT, BREATHING APRICOT-LEMON LATE-AFTERNOON SKY (inspired by ref 001.js!)
    background("#fcf4c8");

    brush.noStroke();
    brush.noField();
    brush.fillBleed(0.28);
    brush.fillTexture(0.22, 0.08);
    brush.fill("#fce29c", 115);
    brush.rect(-30, 160, 1260, 320);
    brush.fill("#f7bc62", 125);
    brush.rect(-30, 380, 1260, 260);
    brush.fill("#f09446", 125);
    brush.rect(-30, 560, 1260, 180);
    brush.noFill();

    // Soft whisper-translucent sky heat-veils ONLY near lower golden horizon (no dark stripes!)
    brush.field("shimmer");
    for (let i = 0; i < 32; i++) {
      const y = random(320, HL - 12);
      brush.set("veil", random(["#fff6d0", "#fce29c", "#f7bd64", "#f5a254"]), random(0.6, 1.1));
      brush.flowLine(random(-160, 960), y, random(280, 740), 0);
    }
    brush.noField();

    // 2. GLOWING MELTING GOLDEN-HOUR SUN (explicit brush.noStroke() — ZERO ring outlines!)
    brush.noStroke();
    brush.noFill();
    const sunX = 600, sunY = 475;
    for (let r = 215; r >= 72; r -= 24) {
      brush.wash("#fff5c8", r > 140 ? 28 : 65);
      brush.circle(sunX, sunY, r, 0.04);
    }
    brush.wash("#fffef2", 242);
    brush.circle(sunX, sunY, 74, 0.02);
    brush.noWash();

    // Delicate pale-gold heat shimmer slices gently melting the sun's lower edge
    brush.field("shimmer");
    for (let i = 0; i < 12; i++) {
      const y = random(420, 555);
      brush.set("hazeSoft", "#fff9d8", random(0.6, 1.0));
      brush.flowLine(sunX - random(70, 180), y, random(140, 360), 0);
    }
    brush.noField();
    brush.noStroke();

    // 3. SHIMMERING KAMPUNG HORIZON (HOUSES & PALMS)
    drawKampungHorizon();

    // 4. SUN-BAKED EARTH COURT BASE + GRAINY OCHRE SPRAY + SOFT MIRAGE VEILS
    brush.noStroke();
    brush.fillBleed(0.24);
    brush.fillTexture(0.28, 0.1);
    brush.fill("#e8983c", 155);
    brush.rect(-30, HL, 1260, 520);
    brush.fill("#d96a38", 115);
    brush.rect(-30, HL + 150, 1260, 380);
    brush.noFill();

    // Warm ochre sandgrain spray across dusty kampung earth
    brush.noField();
    for (let i = 0; i < 88; i++) {
      const x0 = random(-60, 580), yy = random(HL + 8, 1190);
      brush.set("sandgrain", random(OCH), random(0.45, 1.15));
      brush.spline([[x0, yy + random(-4, 4)], [x0 + 340, yy + random(-5, 5)], [x0 + 680, yy + random(-4, 4)]], 0.5);
    }

    // Soft pastel heat-mirage veils across the lower court (translucent, never muddy!)
    brush.field("shimmer");
    for (let i = 0; i < 65; i++) {
      const y = random(HL + 10, 1190);
      brush.set("veil", random(MIRAGE_COLS), random(0.55, 1.25));
      brush.flowLine(random(-180, 960), y, random(240, 780), 0);
    }
    brush.noField();
    brush.noStroke();

    // 5. PERSPECTIVE WHITE CHALK GALAH PANJANG COURT
    drawChalkCourt();

    // 6. HERO GALAH PANJANG LINE GUARDS & SPRINTING RUNNERS!
    // Positioned so their upper torsos & wide wing-like defending arms rise BOLDLY above HL against the glowing sky!
    const players = [
      // Far center-line guard straddling rear chalk line
      { x: 600, footY: 758, h: 162, W: 14, role: "guard", armSpan: 4.8, lean: 0, shirt: "#4a3248", shorts: "#2b1c30", skin: "#4e2a24", phase: 22 },
      // Agile left runner bolting diagonally past guard!
      { x: 350, footY: 825, h: 205, W: 17.5, role: "runner", armSpan: 2.3, lean: -0.75, shirt: "#d93c34", shorts: "#2b385c", skin: "#5c2e22", phase: 95 },
      // Midground center-line guard stretching arms wide horizontally across the court!
      { x: 610, footY: 862, h: 225, W: 19.5, role: "guard", armSpan: 5.4, lean: 0.1, shirt: "#3d2646", shorts: "#24172e", skin: "#4c2820", phase: 168 },
      // Right-side sprinting runner feinting past the right lane!
      { x: 856, footY: 892, h: 238, W: 20.5, role: "runner", armSpan: 2.5, lean: 0.8, shirt: "#2c6ea8", shorts: "#221830", skin: "#5a2c20", phase: 245 },
      // HERO FOREGROUND GUARD straddling the front chalk line with monumental wing-like arms!
      { x: 468, footY: 988, h: 274, W: 24, role: "guard", armSpan: 5.5, lean: -0.08, shirt: "#382140", shorts: "#201329", skin: "#44221b", phase: 315 }
    ];

    const allSlices = players.map((p) => playerSlices(p));

    // Inverted heat-mirage echoes pooling beneath feet FIRST
    for (let i = 0; i < players.length; i++) drawMirageReflection(players[i], allSlices[i]);

    // Upright vibrating silhouetted players SECOND (so they read crisply against sky & chalk!)
    for (let i = 0; i < players.length; i++) drawUprightPlayer(players[i], allSlices[i]);

    // 7. DELICATE LUMINOUS HEAT-SHIMMER RIBBONS ONLY IN LOWER FOREGROUND MIRAGE ZONE
    brush.field("shimmer");
    for (let i = 0; i < 48; i++) {
      const y = random(HL + 145, 1188);
      const L = random(110, 420);
      brush.set("ribbon", random(MIRAGE_COLS), random(0.4, 0.85));
      brush.flowLine(random(80, 1060) - L * 0.5, y, L, 0);
    }
    // Delicate pale-lemon heat glints wavering across horizon
    for (let i = 0; i < 14; i++) {
      const L = random(65, 210);
      brush.set("hazeSoft", "#fcf4c8", random(0.55, 0.95));
      brush.flowLine(random(200, 980) - L * 0.5, random(695, 860), L, 0);
    }
    brush.noField();

    // Kicked-up sunlit dust clouds around sprinting feet!
    drawDustSplash(350, 822, 54, 8);
    drawDustSplash(856, 890, 66, 9);
    drawDustSplash(468, 984, 72, 10);

    brush.noStroke();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
