(function () {
  // Scene 083: Sparklers (Bunga Api) in the Front Yard (Main Bunga Api di Halaman Rumah)
  // Style: X-Ray Diffraction Sparkler Starburst (ref 010.js)

  const BGc = [10, 12, 18];
  const BG = "#0A0C12";
  const Wc = [255, 248, 224];     // incandescent white-gold
  const Gc = [247, 181, 56];      // rich marigold gold
  const Tc = [230, 104, 56];      // sizzling tangerine
  const Mc = [245, 98, 152];      // festive magenta-rose accent
  const Bc = [86, 146, 206];      // cool midnight indigo-blue halo

  function mix(a, b, t) {
    t = Math.max(0, Math.min(1, t));
    t = Math.round(t * 20) / 20;
    const c = [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * t));
    return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
  }

  function hsh(n, s) {
    const v = Math.sin(n * 12.9898 + s * 78.233) * 43758.5453;
    return v - Math.floor(v);
  }

  function resetBrush() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noField();
    brush.noClip();
  }

  function dab(x, y, col, w) {
    const a = random(0, Math.PI * 2);
    const dx = Math.cos(a) * 1.7;
    const dy = Math.sin(a) * 1.7;
    brush.set("spray", col, w);
    brush.line(x - dx, y - dy, x + dx, y + dy);
  }

  function drawPolyWash(pts, col, alpha = 255, curve = 0.22) {
    resetBrush();
    brush.wash(col, alpha);
    brush.beginShape(curve);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(true);
    brush.noWash();
  }

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function drawNocturnalSky() {
    background(BG);

    // Velvety charcoal crosshatched night sky (ref 010.js)
    resetBrush();
    brush.hatchStyle("charcoal", "#13192B", 1.0);
    brush.hatch(10, 35, { rand: 0.25 });
    brush.rect(0, 0, 1200, 960, "corner");
    brush.hatchStyle("charcoal", "#0F1422", 1.0);
    brush.hatch(13, -52, { rand: 0.25 });
    brush.rect(0, 0, 1200, 960, "corner");
    brush.noHatch();

    // Soft atmospheric night glow behind sparklers
    resetBrush();
    brush.wash("#121B33", 85); brush.circle(475, 395, 535);
    brush.wash("#182240", 75); brush.circle(475, 395, 370);
    brush.wash("#1E2845", 70); brush.circle(810, 455, 325);
    brush.noWash();

    // Distant neighborhood festive fireworks blooming softly above suburban rooftops
    for (const [fx, fy, rad, colArr] of [[146, 175, 54, Tc], [1042, 162, 62, Mc], [964, 252, 42, Gc]]) {
      for (let k = 0; k < 14; k++) {
        const a = k * (360 / 14) + random(-6, 6);
        const r = rad * random(0.65, 1.08);
        const tx = fx + cos(a) * r;
        const ty = fy + sin(a) * r;
        resetBrush();
        brush.set("pen", mix(BGc, colArr, 0.55), 0.35);
        brush.line(fx, fy, tx, ty);
        dab(tx, ty, mix(BGc, Wc, 0.85), 0.08);
      }
    }
  }

  function drawDiffractionSparkler(cx, cy, scale = 1.0, primary = true) {
    const a = 78 * scale;
    const S3 = Math.sqrt(3);

    // 1. Concentric powder rings & grainy spray halos
    const ringN = primary
      ? [1, 3, 4, 7, 9, 12, 16, 19, 25, 31, 39]
      : [1, 3, 4, 7, 9, 12, 16, 21];

    for (let i = 0; i < ringN.length; i++) {
      const r = a * Math.sqrt(ringN[i]);
      const f = Math.exp(-r / (290 * scale));
      if (i % 2 === 0 || r < 210 * scale) {
        resetBrush();
        brush.set("pen", mix(BGc, i % 3 === 0 ? Gc : Bc, 0.09 + 0.32 * f), 0.32);
        brush.circle(cx, cy, r);
      }
      const cnt = Math.floor(r * (primary ? 0.13 : 0.1));
      for (let j = 0; j < cnt; j++) {
        const ang = random(0, Math.PI * 2);
        const rr = r + randomGaussian() * 3.8;
        const x = cx + Math.cos(ang) * rr;
        const y = cy + Math.sin(ang) * rr;
        if (x < 10 || x > 1190 || y < 10 || y > 840) continue;
        const pick = random();
        const cc = pick < 0.45 ? Gc : pick < 0.72 ? Tc : pick < 0.9 ? Wc : Mc;
        dab(x, y, mix(BGc, cc, (0.24 + 0.55 * f) * random(0.6, 1)), random(0.06, 0.16));
      }
    }

    // 2. Crosshatched diffraction rays linking symmetric sparkler axes
    const segs = [
      [34 * scale, 155 * scale, 0.46],
      [155 * scale, 295 * scale, 0.28],
      [295 * scale, 435 * scale, 0.16]
    ];
    resetBrush();
    for (let k = 0; k < 6; k++) {
      const wdt = k % 2 === 0 ? 11 * scale : 7 * scale;
      for (const sg of segs) {
        const col = mix(BGc, k % 2 === 0 ? Gc : Tc, sg[2] * (k % 2 === 0 ? 1 : 0.85));
        for (const hang of [45, -45]) {
          push();
          translate(cx, cy);
          rotate(k * 30);
          brush.hatchStyle("pen", col, 0.28);
          brush.hatch(7, hang, { rand: 0.08 });
          brush.rect(sg[0], -wdt / 2, sg[1] - sg[0], wdt);
          brush.rect(-sg[1], -wdt / 2, sg[1] - sg[0], wdt);
          pop();
        }
      }
    }
    brush.noHatch();

    // 3. Crystalline hexagonal constellation chords
    const shells = primary
      ? [[1, 0, 0.42], [3, 30, 0.34], [4, 0, 0.26], [9, 0, 0.18]]
      : [[1, 15, 0.36], [3, 45, 0.28], [4, 15, 0.2]];
    for (const sh of shells) {
      const r = a * Math.sqrt(sh[0]);
      resetBrush();
      brush.set("pen", mix(BGc, Gc, sh[2]), 0.3);
      for (let k = 0; k < 6; k++) {
        const a1 = ((sh[1] + k * 60) * Math.PI) / 180;
        const a2 = ((sh[1] + (k + 1) * 60) * Math.PI) / 180;
        brush.line(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r, cx + Math.cos(a2) * r, cy + Math.sin(a2) * r);
      }
    }

    // 4. Soft radiant incandescent sparkler burst core (blended washes + dense sizzling spray sparks!)
    resetBrush();
    brush.wash("#522814", 48); brush.circle(cx, cy, 138 * scale);
    brush.wash("#9C4818", 56); brush.circle(cx, cy, 94 * scale);
    brush.wash("#E88C28", 76); brush.circle(cx, cy, 60 * scale);
    brush.wash("#FFF0A6", 145); brush.circle(cx, cy, 34 * scale);
    brush.wash("#FFFFFF", 245); brush.circle(cx, cy, 16 * scale);
    brush.noWash();

    // Dense sizzling radial sparkler needles shooting straight from the hot burning wire tip
    const rayCnt = primary ? 36 : 24;
    for (let i = 0; i < rayCnt; i++) {
      const ang = i * (360 / rayCnt) + random(-4, 4);
      const len = (36 + random(24, 96)) * scale;
      resetBrush();
      brush.set("pen", i % 3 === 0 ? "#FFFFFF" : i % 3 === 1 ? "#FFF3B0" : "#F7B538", random(0.32, 0.65));
      brush.line(cx + cos(ang) * 8 * scale, cy + sin(ang) * 8 * scale, cx + cos(ang) * len, cy + sin(ang) * len);
    }

    for (let i = 0; i < (primary ? 175 : 110); i++) {
      const ang = random(0, Math.PI * 2);
      const rr = 14 * scale + Math.abs(randomGaussian()) * 36 * scale;
      const t = Math.exp(-(rr - 14 * scale) / (44 * scale));
      const cc = random() < 0.16 ? Mc : random() < 0.42 ? Tc : random() < 0.76 ? Gc : Wc;
      dab(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr, mix(BGc, cc, 0.35 + 0.65 * t), random(0.06, 0.22));
    }

    // 5. Hexagonal diffraction lattice of blazing sparks
    const spots = [];
    const maxR = (primary ? 490 : 320) * scale;
    const hLim = primary ? 7 : 5;
    for (let h = -hLim; h <= hLim; h++) {
      for (let k = -hLim; k <= hLim; k++) {
        const n = h * h + h * k + k * k;
        if (n === 0) continue;
        const x = a * (h + k / 2);
        const y = (a * k * S3) / 2;
        const r = Math.sqrt(x * x + y * y);
        if (r > maxR) continue;
        const px = cx + x;
        const py = cy + y;
        if (px < 12 || px > 1188 || py < 12 || py > 835) continue;

        let I = Math.min(1, (0.32 + 0.68 * hsh(n, 1)) * 1.65 * Math.exp(-r / (245 * scale)));
        const hc = hsh(n, 5);
        let col = hc < 0.2 ? Mc : hc < 0.48 ? Tc : hc < 0.78 ? Gc : Wc;
        if (n === 1) { col = Wc; I = 1.0; }
        else if (n === 3) { col = Gc; I = 0.9; }
        else if (n === 4) { col = Tc; I = 0.8; }
        else if (n === 7) { col = Wc; I = 0.66; }
        else if (n === 9) { col = Mc; I = 0.56; }
        if (I < 0.08) continue;

        spots.push({ x: px, y: py, r, I, col, ux: x / r, uy: y / r });
      }
    }

    for (const s of spots) {
      const reps = s.I > 0.55 ? 2 : 1;
      for (let i = 0; i < reps; i++) {
        dab(s.x, s.y, mix(BGc, s.col, 0.5 + 0.5 * s.I), (0.05 + 0.14 * s.I) * scale);
      }
    }
    for (const s of spots) {
      const L = (10 + 54 * s.I) * scale;
      resetBrush();
      brush.set("pen", mix(BGc, s.col, 0.28 + 0.45 * s.I), 0.32 + 0.45 * s.I);
      brush.line(s.x, s.y, s.x - s.ux * L, s.y - s.uy * L);
      if (s.I > 0.35) {
        brush.set("pen", mix(BGc, Wc, 0.35 * s.I), 0.28);
        brush.line(s.x, s.y, s.x + s.ux * L * 0.32, s.y + s.uy * L * 0.32);
      }
    }
    const groups = new Map();
    for (const s of spots) {
      const col = mix(BGc, s.col, 0.62 + 0.38 * s.I);
      if (!groups.has(col)) groups.set(col, []);
      groups.get(col).push([s.x, s.y, (1.5 + 6.4 * s.I) * scale]);
    }
    resetBrush();
    for (const [col, arr] of groups) {
      brush.wash(col, 255);
      for (const c of arr) brush.circle(c[0], c[1], c[2]);
    }
    brush.wash("#FFFFFF", 255);
    for (const s of spots) {
      if (s.I > 0.34) brush.circle(s.x, s.y, (1.5 + 6.4 * s.I) * 0.45 * scale);
    }
    brush.noWash();

    for (const s of spots) {
      if (s.I > 0.5) {
        const L = (1.6 + 6.8 * s.I) * 2.2 * scale;
        resetBrush();
        brush.set("pen", mix(BGc, Wc, 0.72 + 0.28 * s.I), 0.35);
        brush.line(s.x - L, s.y, s.x + L, s.y);
        brush.line(s.x, s.y - L, s.x, s.y + L);
      }
    }
  }

  function drawSwirlingLightRibbons() {
    // Luminous golden long-exposure figure-8 light ribbon traced across the night yard!
    const loopPts = [];
    for (let i = 0; i <= 48; i++) {
      const t = (i / 48) * 360;
      const x = 618 + 162 * sin(t);
      const y = 642 + 66 * sin(t * 2) - 18 * cos(t);
      loopPts.push([x, y]);
    }
    resetBrush();
    brush.set("spray", "#E66838", 0.95); brush.spline(loopPts, 0.5);
    brush.set("spray", "#F7B538", 0.58); brush.spline(loopPts, 0.5);
    brush.set("pen", "#FFF3B0", 0.98); brush.spline(loopPts, 0.5);
    brush.set("pen", "#FFFFFF", 0.44); brush.spline(loopPts, 0.5);

    for (let i = 0; i < 40; i++) {
      const p = loopPts[floor(random(loopPts.length))];
      dab(p[0] + random(-24, 24), p[1] + random(-24, 24), random() < 0.5 ? "#FFF3B0" : "#F7B538", random(0.06, 0.14));
    }
  }

  function drawSuburbanPorchAndYard() {
    // Atmospheric Malaysian terrace house porch glowing softly behind the front yard!
    // Pitched suburban roof eaves & neighborhood silhouette
    drawPolyWash([
      [0, 745], [88, 695], [358, 698], [412, 748],
      [796, 748], [858, 692], [1132, 696], [1200, 740],
      [1200, 960], [0, 960]
    ], "#0E1424", 252, 0.05);

    // Subtle porch roof overhang fascia & vertical porch support pillars
    drawPolyWash([[0, 742], [418, 742], [418, 758], [0, 758]], "#192238", 255, 0);
    drawPolyWash([[788, 742], [1200, 742], [1200, 758], [788, 758]], "#192238", 255, 0);

    // Warmly lit open Malaysian sliding glass doors with fine grille mullions & soft interior curtains
    function drawWarmSlidingDoor(x, y, w, h) {
      // Soft ambient golden spill onto porch wall
      resetBrush();
      brush.wash("#B86E22", 42); brush.circle(x + w * 0.5, y + h * 0.5, w * 0.72);
      brush.noWash();
      // Interior warm golden glow (layered depth, never flat yellow block!)
      drawPolyWash([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], "#964E1E", 235, 0.02);
      drawPolyWash([[x + 12, y + 10], [x + w - 12, y + 10], [x + w - 12, y + h], [x + 12, y + h]], "#D88934", 200, 0.02);
      drawPolyWash([[x + 36, y + 22], [x + w - 36, y + 22], [x + w - 36, y + h], [x + 36, y + h]], "#F5C464", 165, 0.02);
      // Draped sheer living room curtain silhouette on left & right door edges
      drawPolyWash([[x, y], [x + 42, y], [x + 26, y + h], [x, y + h]], "#4C291C", 185, 0.25);
      drawPolyWash([[x + w - 42, y], [x + w, y], [x + w, y + h], [x + w - 26, y + h]], "#4C291C", 185, 0.25);
      // Classic Malaysian sliding door frame & geometric wrought-iron window grille!
      resetBrush();
      brush.set("pen", "#121626", 0.95);
      brush.rect(x, y, w, h, "corner");
      brush.line(x + w * 0.5, y, x + w * 0.5, y + h);
      brush.set("pen", "#2A1F24", 0.42);
      for (let gx = x + 32; gx < x + w - 10; gx += 32) brush.line(gx, y, gx, y + h);
      brush.line(x, y + h * 0.36, x + w, y + h * 0.36);
      brush.line(x, y + h * 0.68, x + w, y + h * 0.68);
    }

    drawWarmSlidingDoor(38, 766, 212, 152);
    drawWarmSlidingDoor(952, 766, 212, 152);

    // Potted tropical hibiscus / fern bush silhouettes & iconic stacked red plastic open-house chairs!
    drawPolyWash([[268, 868], [312, 868], [306, 918], [274, 918]], "#4A221A", 240, 0.08);
    for (const [bx, by, br] of [[272, 854, 22], [292, 842, 26], [312, 856, 20]]) {
      resetBrush(); brush.wash("#14281E", 245); brush.circle(bx, by, br); brush.noWash();
    }
    // Stacked red plastic open-house chairs on right porch edge
    for (let s = 0; s < 3; s++) {
      const cy = 862 - s * 10;
      drawPolyWash([[902, cy], [942, cy], [946, cy + 56], [898, cy + 56]], "#8C2224", 230, 0.08);
      resetBrush();
      brush.set("pen", "#E88B6E", 0.4);
      brush.line(902, cy, 942, cy);
    }

    // Glowing festive fairy-light garlands strung across the porch eaves!
    resetBrush();
    brush.set("pen", "#3A4868", 0.42);
    brush.spline([[0, 748], [210, 778], [420, 750]], 0.5);
    brush.spline([[785, 750], [990, 778], [1200, 748]], 0.5);
    for (let i = 0; i < 11; i++) {
      const t = i / 10;
      const lx = lerp(18, 405, t), ly = 750 + sin(t * 180) * 26;
      const rx = lerp(795, 1182, t), ry = 750 + sin(t * 180) * 26;
      const col = i % 3 === 0 ? "#FFF3B0" : i % 3 === 1 ? "#F7B538" : "#6EE6B8";
      resetBrush();
      brush.wash(col, 75); brush.circle(lx, ly, 12); brush.circle(rx, ry, 12);
      brush.wash("#FFFFFF", 230); brush.circle(lx, ly, 3.2); brush.circle(rx, ry, 3.2);
      brush.noWash();
    }

    // Dark front yard driveway apron & warm reflected golden sparkler shimmer
    drawPolyWash([[0, 918], [1200, 918], [1200, 1200], [0, 1200]], "#0A0E1A", 255, 0);
    resetBrush();
    brush.wash("#3E2916", 65); brush.circle(475, 1052, 225);
    brush.wash("#382416", 55); brush.circle(810, 1055, 175);
    brush.noWash();

    for (let i = 0; i < 55; i++) {
      const gx = random(160, 1040);
      const gy = random(936, 1180);
      resetBrush();
      brush.set("pen", random() < 0.55 ? "#8C6E3A" : "#3E5078", 0.34);
      brush.line(gx, gy, gx + random(18, 52), gy);
    }
  }

  function drawChildrenSilhouettes() {
    // Expressive, joyful, natural silhouettes of 3 Malaysian kids gazing up at the blazing bunga api!
    const SIL = "#070912";
    const RIM = "#FFE082";

    // --- CHILD 1 (Left): Boy in baju Melayu, sampin & tilted songkok reaching high with hero sparkler! ---
    // Head tilted upward joyfully + classic Malay songkok
    drawPolyWash([
      [278, 822], [332, 812], [339, 840], [282, 848]
    ], SIL, 255, 0.12);
    resetBrush();
    brush.wash(SIL, 255); brush.circle(312, 864, 27); brush.noWash();
    // Neck, curved natural shoulders, loose baju Melayu tunic & sampin fold + lively stepping legs
    drawPolyWash([
      [300, 888], [326, 886], [358, 908], [362, 978], [368, 1034],
      [348, 1044], [358, 1178], [326, 1178], [312, 1068], [292, 1178],
      [258, 1178], [268, 1042], [254, 1026], [262, 956], [274, 908]
    ], SIL, 255, 0.34);
    // Natural bent arm reaching joyously upward-right holding wire sparkler
    drawPolyWash([
      [344, 906], [386, 872], [412, 816], [428, 824], [398, 888], [356, 932]
    ], SIL, 255, 0.35);
    // Other hand tucked excitedly at hip
    drawPolyWash([
      [274, 916], [244, 964], [256, 998], [272, 988], [262, 964], [284, 934]
    ], SIL, 255, 0.35);
    // Slender iron wire sparkler straight into hero diffraction burst (475, 395)
    resetBrush();
    brush.set("pen", "#9BA4B8", 0.58);
    brush.line(420, 818, 475, 395);
    brush.set("pen", "#FFF3B0", 0.72);
    brush.line(466, 464, 475, 395);
    // Warm golden firelight rim kissing songkok, uplifted nose/cheek, shoulder & raised arm
    brush.set("pen", RIM, 0.9);
    brush.spline([[332, 814], [339, 840], [338, 866], [332, 882], [358, 906], [412, 820]], 0.38);

    // --- CHILD 2 (Center): Younger little sister/brother hopping mid-skip tracing the golden figure-8! ---
    resetBrush();
    brush.wash(SIL, 255); brush.circle(594, 922, 24); brush.noWash();
    // Playful hair tuft / ponytail silhouette
    drawPolyWash([[612, 908], [634, 902], [638, 924], [616, 928]], SIL, 255, 0.45);
    // Natural playful body leaning slightly into the swirl with one knee lifted in a hop!
    drawPolyWash([
      [582, 944], [608, 944], [630, 964], [636, 1046], [626, 1084],
      [648, 1152], [620, 1164], [596, 1096], [574, 1178], [548, 1178],
      [554, 1068], [552, 976], [566, 956]
    ], SIL, 255, 0.35);
    // Raised left arm sweeping the sparkler across the figure-8 loop
    drawPolyWash([
      [568, 960], [536, 928], [514, 876], [530, 868], [552, 916], [580, 948]
    ], SIL, 255, 0.35);
    // Outstretched right balance arm
    drawPolyWash([
      [626, 968], [662, 996], [652, 1012], [618, 986]
    ], SIL, 255, 0.35);
    resetBrush();
    brush.set("pen", "#B8C2D6", 0.52);
    brush.line(521, 872, 488, 694);
    dab(488, 694, "#FFF3B0", 0.24);
    brush.set("pen", RIM, 0.8);
    brush.spline([[572, 908], [594, 898], [614, 908]], 0.45);
    brush.spline([[568, 956], [520, 874]], 0.35);

    // --- CHILD 3 (Right): Older sister in graceful flowing baju kurung & draped tudung holding 2nd sparkler! ---
    // Curved natural head & draped tudung falling smoothly over shoulders
    drawPolyWash([
      [858, 826], [898, 824], [918, 856], [932, 916], [916, 942],
      [856, 938], [842, 898], [842, 854]
    ], SIL, 255, 0.42);
    // Flowing graceful baju kurung silhouette & long draped kain skirt
    drawPolyWash([
      [848, 918], [928, 918], [946, 1022], [954, 1178],
      [824, 1178], [834, 1038], [838, 958]
    ], SIL, 255, 0.35);
    // Raised graceful arm reaching up-left toward second diffraction burst (810, 455)
    drawPolyWash([
      [852, 924], [818, 882], [798, 820], [814, 814], [836, 872], [866, 912]
    ], SIL, 255, 0.35);
    // Iron wire sparkler into second starburst
    resetBrush();
    brush.set("pen", "#9BA4B8", 0.58);
    brush.line(806, 816, 810, 455);
    brush.set("pen", "#FFF3B0", 0.72);
    brush.line(809, 514, 810, 455);
    // Warm golden rimlight dancing along her face, tudung fold, arm, and flowing baju kurung edge
    brush.set("pen", RIM, 0.9);
    brush.spline([[858, 828], [844, 860], [848, 912], [802, 822]], 0.38);
    brush.spline([[842, 944], [834, 1044], [826, 1170]], 0.25);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(8303);
    noiseSeed(8303);

    drawNocturnalSky();
    drawDiffractionSparkler(475, 395, 1.0, true);
    drawDiffractionSparkler(810, 455, 0.68, false);
    drawSwirlingLightRibbons();
    drawSuburbanPorchAndYard();
    drawChildrenSilhouettes();

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
