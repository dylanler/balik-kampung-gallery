(function () {
  // Scene 033: Aiskrim Malaysia Frozen Tubes (Aiskrim Malaysia 20 Sen)
  // Style: Polarised Frosted-Crystal Facet Mosaic (BA #023 inspired)

  const W = 1200, H = 1200;
  const OX = 600, OY = 594, R = 498;
  const INK = "#100d19";

  const PIGMENTS = {
    bandung: ["#5e1635", "#c83c6d", "#EE6D92", "#ffc2d8"], // Rose Sirap Bandung
    corn:    ["#734c14", "#cc9522", "#F2C646", "#fff4b3"], // Sweetcorn Citrine
    asam:    ["#5c2810", "#b86320", "#D98A36", "#ffd392"], // Asam Boi Amber
    milo:    ["#2c150c", "#583420", "#8b5638", "#d4a682"], // Rich Cocoa Milo
    pandan:  ["#104036", "#1d856a", "#47c99e", "#aef5da"], // Emerald Pandan
    grape:   ["#2e174a", "#673698", "#a466d8", "#e4c2ff"], // Ribena Violet
    frost:   ["#162a3e", "#4680a6", "#9ad2ea", "#e6f8ff"], // Icy Freezer Vapor
    plum:    ["#14070e", "#38121e", "#63222e", "#94484d"]  // Asam Boi Preserved Plum
  };

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function shape(pts) {
    if (pts.length < 3) return;
    brush.beginShape(0);
    for (const q of pts) brush.vertex(q[0], q[1]);
    brush.endShape(CLOSE);
  }

  function flat(pts, col, a = 255) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, a);
    shape(pts);
    brush.noWash();
  }

  function glaze(pts, col, a) {
    if (pts.length < 3) return;
    brush.noStroke();
    brush.noWash();
    brush.fill(col, a);
    shape(pts);
    brush.noFill();
  }

  function strokePath(pts, col, w = 0.28, tool = "rotring", curve = 0) {
    brush.noFill();
    brush.noWash();
    brush.set(tool, col, w);
    if (pts.length === 2) brush.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
    else brush.spline(pts, curve);
  }

  function mix(a, b, t) {
    return lerpColor(color(a), color(b), constrain(t, 0, 1));
  }

  function blendPt(a, b, t) {
    return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  }

  function cross2(a, b, c) {
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  }

  function centroid(pts) {
    let sx = 0, sy = 0;
    for (const p of pts) { sx += p[0]; sy += p[1]; }
    return [sx / pts.length, sy / pts.length];
  }

  function cropPoly(pts, vx, vy, thresh) {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const u = a[0] * vx + a[1] * vy - thresh;
      const v = b[0] * vx + b[1] * vy - thresh;
      if (u >= 0) out.push(a);
      if ((u < 0) !== (v < 0)) out.push(blendPt(a, b, u / (u - v)));
    }
    return out;
  }

  function facet(pts, key, light = 0.85, wet = false) {
    if (pts.length < 3) return;
    const sw = PIGMENTS[key];
    const ang = random(360) * Math.PI / 180;
    const vx = Math.cos(ang), vy = Math.sin(ang);
    const proj = pts.map(q => q[0] * vx + q[1] * vy);
    const lo = Math.min(...proj), hi = Math.max(...proj);
    if (hi - lo < 0.6) return;
    const tone = (c, m) => mix(INK, c, Math.min(1, light * m));

    flat(pts, tone(mix(sw[0], sw[1], random(0.25, 0.7)), 1.02));
    const bandA = cropPoly(pts, vx, vy, lerp(lo, hi, 0.25));
    const bandB = cropPoly(pts, vx, vy, lerp(lo, hi, 0.62));
    if (bandA.length >= 3) flat(bandA, tone(mix(sw[1], sw[2], 0.4), 1.06), 228);
    if (bandB.length >= 3) flat(bandB, tone(sw[2], 1.08), 210);
    if (wet && bandA.length >= 3) glaze(bandA, tone(mix(sw[2], sw[3], 0.45), 1.12), 78);
    if (light > 0.62 && random() < 0.36) {
      const hiBand = cropPoly(pts, vx, vy, lerp(lo, hi, 0.84));
      if (hiBand.length >= 3) flat(hiBand, tone(sw[3], 0.96), 165);
    }
  }

  function insideTri(q, a, b, c) {
    return cross2(a, b, q) >= -1e-5 && cross2(b, c, q) >= -1e-5 && cross2(c, a, q) >= -1e-5;
  }

  function crystalMesh(poly, spacing, paletteFn, glint = true, wetRate = 0.30) {
    const p = poly.map(q => q.slice());
    let area = 0;
    for (let i = 0; i < p.length; i++) {
      const s = p[(i + 1) % p.length];
      area += p[i][0] * s[1] - p[i][1] * s[0];
    }
    if (area < 0) p.reverse();

    const rim = p.map((_, i) => i);
    const tri = [];
    while (rim.length > 3) {
      let cut = false;
      for (let j = 0; j < rim.length; j++) {
        const a = rim[(j + rim.length - 1) % rim.length], b = rim[j], c = rim[(j + 1) % rim.length];
        if (cross2(p[a], p[b], p[c]) < 0.001) continue;
        if (rim.some(k => k !== a && k !== b && k !== c && insideTri(p[k], p[a], p[b], p[c]))) continue;
        tri.push([a, b, c]);
        rim.splice(j, 1);
        cut = true;
        break;
      }
      if (!cut) break;
    }
    if (rim.length === 3) tri.push(rim.slice());

    const xs = p.map(q => q[0]), ys = p.map(q => q[1]);
    for (let y = Math.min(...ys) + spacing * 0.45; y < Math.max(...ys); y += spacing * 0.86) {
      for (let x = Math.min(...xs) + spacing * 0.45; x < Math.max(...xs); x += spacing) {
        const q = [x + random(-0.34, 0.34) * spacing, y + random(-0.32, 0.32) * spacing];
        if (p.some(v => Math.hypot(v[0] - q[0], v[1] - q[1]) < spacing * 0.28)) continue;
        const k = tri.findIndex(t => insideTri(q, p[t[0]], p[t[1]], p[t[2]]));
        if (k < 0) continue;
        const [a, b, c] = tri[k];
        const d = p.push(q) - 1;
        tri[k] = [a, b, d];
        tri.push([b, c, d], [c, a, d]);
      }
    }

    const edgeKey = (a, b) => a < b ? a + ":" + b : b + ":" + a;
    function getEdges() {
      const m = new Map();
      tri.forEach((t, i) => {
        for (let j = 0; j < 3; j++) {
          const a = t[j], b = t[(j + 1) % 3], c = t[(j + 2) % 3];
          const k = edgeKey(a, b);
          if (!m.has(k)) m.set(k, []);
          m.get(k).push([a, b, c, i]);
        }
      });
      return m;
    }
    const cot = (a, b, c) =>
      ((a[0] - c[0]) * (b[0] - c[0]) + (a[1] - c[1]) * (b[1] - c[1])) /
      Math.max(1e-5, Math.abs(cross2(a, b, c)));

    for (let pass = 0; pass < 12; pass++) {
      const locked = new Set();
      for (const v of getEdges().values()) {
        if (v.length !== 2) continue;
        const [a, b, c, i] = v[0], [, , d, j] = v[1];
        if (locked.has(i) || locked.has(j)) continue;
        if (cross2(p[c], p[d], p[b]) <= 0.001 || cross2(p[d], p[c], p[a]) <= 0.001) continue;
        if (cot(p[a], p[b], p[c]) + cot(p[a], p[b], p[d]) >= -0.015) continue;
        tri[i] = [c, d, b];
        tri[j] = [d, c, a];
        locked.add(i); locked.add(j);
      }
      if (!locked.size) break;
    }

    for (const t of tri) {
      const v = [p[t[0]], p[t[1]], p[t[2]]];
      const [cx, cy] = centroid(v);
      const [key, light] = paletteFn(cx, cy);
      facet(v, key, light, random() < wetRate);
    }

    for (const v of getEdges().values()) {
      const [a, b] = v[0];
      const d = Math.hypot(p[a][0] - p[b][0], p[a][1] - p[b][1]);
      strokePath([p[a], p[b]], v.length === 1 ? "#1b1024" : "#241630", v.length === 1 ? 0.44 : random(0.16, 0.28));
      if (glint && d > 22 && random() < 0.26) {
        const q = p[v[0][2]];
        strokePath([
          blendPt(blendPt(p[a], p[b], 0.12), q, 0.06),
          blendPt(blendPt(p[a], p[b], random(0.45, 0.8)), q, 0.06)
        ], random(["#e6f8ff", "#fff0b5", "#ffc2d8", "#9ef5da"]), 0.14, "pen");
      }
    }
  }

  function around(x, y, r, deg) {
    const rad = deg * Math.PI / 180;
    return [x + Math.cos(rad) * r, y + Math.sin(rad) * r];
  }

  function drawOpticalField() {
    flat([[0, 0], [W, 0], [W, H], [0, H]], "#040308");
    brush.noStroke();
    brush.wash("#0e0a18", 255);
    brush.circle(OX, OY, R + 6, 0);
    brush.wash("#0b0814", 255);
    brush.circle(OX, OY, R - 4, 0);
    brush.noWash();

    // Organic billowing frosted chest-freezer rim & crystal vapor cloud curving around the tubes!
    const frostCloud = [];
    for (let a = 122; a <= 346; a += 12) {
      frostCloud.push(around(OX, OY, R - 20, a));
    }
    // Billowing jagged crystalline mist edge drifting across the dark optical field
    frostCloud.push(
      [940, 480], [895, 560], [925, 650], [835, 725], [785, 815],
      [675, 865], [585, 920], [450, 925]
    );
    crystalMesh(frostCloud, 68, (x, y) => {
      const d = Math.hypot(x - OX, y - OY) / R;
      const edgeFade = x > 760 || y > 800 ? 0.24 : 0.42;
      return ["frost", constrain(edgeFade + (1 - d) * 0.38 + noise(x * 0.01, y * 0.01) * 0.22, 0.20, 0.72)];
    }, false, 0.18);

    // Floating crystalline optical dust & miniature birefringent frost sparkles across the dark void!
    for (let i = 0; i < 260; i++) {
      const q = around(OX, OY, Math.sqrt(random()) * (R - 18), random(360));
      const l = random(1.5, 6.5), a = random(360) * Math.PI / 180;
      strokePath([q, [q[0] + Math.cos(a) * l, q[1] + Math.sin(a) * l]],
        random(["#241d38", "#20364a", "#3a2548", "#4d677a"]), 0.14, "pen");
    }
    for (let i = 0; i < 24; i++) {
      const q = around(OX + 110, OY + 165, random(40, 260), random(-45, 110));
      if (Math.hypot(q[0] - OX, q[1] - OY) > R - 35) continue;
      const a = random(360) * Math.PI / 180, l = random(8, 22);
      const u = [q[0] + Math.cos(a) * l, q[1] + Math.sin(a) * l];
      const v = [q[0] + Math.cos(a + 1.4) * l * 0.45, q[1] + Math.sin(a + 1.4) * l * 0.45];
      flat([q, u, v], random(["#3b6684", "#6e467c", "#987c42", "#6c3658"]), random(130, 220));
    }

    // Crisp metallic microscope aperture bezel rings
    for (let i = 0; i < 8; i++) {
      const a0 = i * 45 + 1, a1 = (i + 1) * 45 - 1;
      brush.set("rotring", i < 4 ? "#4b394a" : "#6a5264", 0.46);
      brush.arc(OX, OY, R + 4, a0, a1);
      brush.set("rotring", "#241d30", 0.24);
      brush.arc(OX, OY, R - 3, a0 + 1, a1 - 1);
    }
    brush.set("rotring", "#a98ca0", 0.34);
    brush.arc(OX, OY, R + 7, 200, 265);
    brush.set("rotring", "#7cb8d2", 0.30);
    brush.arc(OX, OY, R + 7, 15, 62);
  }

  function drawAiskrimTube(x0, y0, angleDeg, len, halfW, flavorKey, hasPlum) {
    const rad = angleDeg * Math.PI / 180;
    const ca = Math.cos(rad), sa = Math.sin(rad);
    const P = (lx, ly) => [x0 + lx * ca - ly * sa, y0 + lx * sa + ly * ca];

    const body = [
      P(0, -halfW * 0.45), P(18, -halfW * 0.96), P(len * 0.28, -halfW),
      P(len * 0.62, -halfW * 0.96), P(len * 0.88, -halfW * 0.82), P(len, -halfW * 0.30),
      P(len, halfW * 0.30), P(len * 0.88, halfW * 0.82), P(len * 0.62, halfW * 0.96),
      P(len * 0.28, halfW), P(18, halfW * 0.96), P(0, halfW * 0.45)
    ];

    crystalMesh(body, Math.max(26, halfW * 1.04), (x, y) => {
      const dx = x - x0, dy = y - y0;
      const ly = -dx * sa + dy * ca;
      const rim = Math.abs(ly) / halfW;
      const light = constrain(1.04 - rim * 0.34 + (noise(x * 0.02, y * 0.02) - 0.5) * 0.24, 0.56, 1.0);
      return [flavorKey, light];
    }, true, 0.28);

    // Clearly visible dark preserved plum (asam boi) suspended inside the golden amber tube!
    if (hasPlum) {
      const plumPoly = [
        P(len * 0.56, -halfW * 0.52), P(len * 0.70, -halfW * 0.58),
        P(len * 0.79, -halfW * 0.14), P(len * 0.73, halfW * 0.50),
        P(len * 0.58, halfW * 0.54), P(len * 0.49, halfW * 0.10)
      ];
      crystalMesh(plumPoly, 18, () => ["plum", random(0.75, 1.0)], true, 0.2);
    }

    // Frosty specular plastic tube gleam
    flat([P(24, -halfW * 0.72), P(len * 0.82, -halfW * 0.62), P(len * 0.80, -halfW * 0.34), P(28, -halfW * 0.42)], "#ffffff", 102);
    strokePath([P(24, -halfW * 0.68), P(len * 0.80, -halfW * 0.58)], "#eefaff", 0.22, "pen");

    // Iconic tied plastic knot & flared translucent plastic tail!
    const knot = [
      P(len - 4, -halfW * 0.38), P(len + 14, -halfW * 0.55), P(len + 26, -halfW * 0.22),
      P(len + 24, halfW * 0.26), P(len + 12, halfW * 0.56), P(len - 4, halfW * 0.38)
    ];
    crystalMesh(knot, 16, () => ["frost", random(0.76, 1.0)], true, 0.18);

    const tail = [
      P(len + 22, -halfW * 0.22), P(len + 58, -halfW * 0.84), P(len + 76, -halfW * 0.25),
      P(len + 70, halfW * 0.45), P(len + 52, halfW * 0.86), P(len + 22, halfW * 0.22)
    ];
    crystalMesh(tail, 20, () => ["frost", random(0.58, 0.94)], true, 0.16);
  }

  function drawFrostSpherulite(cx, cy, maxR) {
    const N = 48;
    const phase = 22;
    const rings = [[], [], []];
    const nucleus = [cx, cy];
    const angles = [];

    for (let i = 0; i < N; i++) {
      const a = phase + (i * 360) / N + random(-1.2, 1.2);
      angles.push(a);
      const r = maxR + 5 * Math.sin(5 * a * Math.PI / 180) + random(-3, 3);
      rings[0].push(around(cx, cy, r * random(0.22, 0.30), a));
      rings[1].push(around(cx, cy, r * random(0.55, 0.68), a));
      rings[2].push(around(cx, cy, r, a));
    }

    flat(rings[2], "#120c1c");
    const keys = ["frost", "bandung", "frost", "corn", "pandan", "frost"];
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      const aMid = (angles[i] + (j ? angles[j] : angles[0] + 360)) * 0.5;
      const dark = Math.pow(Math.abs(Math.sin(2 * (aMid - phase) * Math.PI / 180)), 0.58);
      const ext = constrain((dark - 0.22) / 0.56, 0, 1);
      const key = keys[Math.floor(i / 8) % keys.length];
      facet([nucleus, rings[0][i], rings[0][j]], key, 0.16 + ext * 0.72, false);
      for (let k = 0; k < 2; k++) {
        facet([rings[k][i], rings[k + 1][i], rings[k + 1][j], rings[k][j]],
          key, 0.12 + ext * random(0.62, 0.96), ext > 0.55 && k === 0);
      }
      strokePath([rings[0][i], rings[2][i]], "#1d142c", 0.18);
      if (ext > 0.62 && random() < 0.6) {
        strokePath([around(cx, cy, maxR * 0.4, aMid), around(cx, cy, maxR * 0.95, aMid)],
          random(["#e6f8ff", "#fff0b5", "#ffc2d8"]), 0.14, "pen");
      }
    }
    flat([[cx - 6, cy - 4], [cx + 6, cy - 5], [cx + 7, cy + 5], [cx - 5, cy + 6]], "#e6f8ff");
  }

  function drawFrostNeedles() {
    const shards = [
      [[420, 810], [525, 775], [618, 745], [538, 785]],
      [[585, 865], [685, 822], [774, 784], [696, 834]],
      [[675, 922], [765, 875], [842, 835], [772, 888]],
      [[788, 295], [848, 250], [902, 215], [855, 260]],
      [[836, 355], [908, 326], [964, 308], [912, 336]]
    ];
    shards.forEach((p, idx) => {
      const f = ["frost", "pandan", "bandung", "frost", "corn"][idx];
      facet([p[0], p[1], p[3]], f, 0.92, false);
      facet([p[1], p[2], p[3]], "frost", 0.80, false);
      strokePath([p[0], p[1], p[2]], "#2b1d38", 0.25);
      strokePath([blendPt(p[0], p[1], 0.25), p[1], blendPt(p[1], p[2], 0.75)], "#e6f8ff", 0.16, "pen");
    });
  }

  function drawScaleBar() {
    const c = "#b8c7d4", x = 865, y = 1094;
    strokePath([[x, y], [x + 115, y]], c, 0.38);
    strokePath([[x, y - 6], [x, y + 6]], c, 0.32);
    strokePath([[x + 115, y - 6], [x + 115, y + 6]], c, 0.32);
    strokePath([[x + 57.5, y - 3], [x + 57.5, y + 3]], c, 0.22);

    const g2 = [[[0, 0], [8, 0], [8, 5], [0, 5], [0, 11], [8, 11]]];
    const g0 = [[[0, 0], [8, 0], [8, 11], [0, 11], [0, 0]]];
    const gS = [[[8, 0], [0, 0], [0, 5], [8, 5], [8, 11], [0, 11]]];
    const gE = [[[8, 0], [0, 0], [0, 11], [8, 11]], [[0, 5], [6, 5]]];
    const gN = [[[0, 11], [0, 0], [8, 11], [8, 0]]];
    const seq = [g2, g0, gS, gE, gN];
    let bx = x + 22;
    for (let i = 0; i < seq.length; i++) {
      for (const path of seq[i]) strokePath(path.map(([u, v]) => [bx + u, y + 14 + v]), c, 0.24, "pen");
      bx += i === 1 ? 18 : 13;
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(3323);
    noiseSeed(3323);
    background("#040308");
    brush.noField();
    brush.fillBleed(0.14, "in");
    brush.fillTexture(0.32, 0.18);

    drawOpticalField();

    // Radiant fan of knotted Malaysian Aiskrim tubes filling the microscope aperture!
    drawAiskrimTube(335, 285, 34, 415, 33, "grape", false);
    drawAiskrimTube(290, 392, 20, 440, 34, "milo", false);
    drawAiskrimTube(248, 520, 8, 455, 34, "pandan", false);
    drawAiskrimTube(285, 650, -6, 448, 35, "corn", false);

    // Mid & Hero Foreground tubes: clear Asam Boi amber with visible dark plum + hero lifted Bandung pink!
    drawAiskrimTube(348, 595, -4, 470, 37, "corn", false);
    drawAiskrimTube(312, 748, -20, 480, 38, "milo", false);
    drawAiskrimTube(330, 365, 14, 475, 39, "asam", true);     // Asam Boi amber with clearly visible preserved plum!
    drawAiskrimTube(375, 520, -14, 495, 43, "bandung", false);// HERO lifted Rose Sirap Bandung tube!

    drawFrostNeedles();
    drawFrostSpherulite(328, 795, 122);

    brush.noFill();
    brush.noWash();
    brush.set("rotring", "#7c687c", 0.55);
    brush.circle(OX, OY, R + 4, 0);

    drawScaleBar();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
