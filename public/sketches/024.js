(function () {
  // Scene 024: The Swiss-Army Magnetic Pencil Case (Kotak Pensel Magnet Berbutang)
  // Style: Skeuomorphic Tactile Gadget Grid (inspired by BrushArena ref 003.js)

  let ox = 0, oy = 0, k = 1, rot = 0, pvx = 50, pvy = 50;

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function resetBrush() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noField();
    brush.noClip();
  }

  function setL(x, y, kk) { ox = x; oy = y; k = kk; rot = 0; }
  function P(x, y) {
    if (rot) {
      const dx = x - pvx, dy = y - pvy, c = cos(rot), s = sin(rot);
      x = pvx + dx * c - dy * s;
      y = pvy + dx * s + dy * c;
    }
    return [ox + x * k, oy + y * k];
  }

  function rr(x, y, w, h, r) {
    let rs = Array.isArray(r) ? r : [r, r, r, r];
    const m = Math.min(w, h) / 2 - 0.01;
    rs = rs.map(v => Math.max(0, Math.min(v, m)));
    const cs = [
      [x + w - rs[1], y + rs[1], -90, rs[1]],
      [x + w - rs[2], y + h - rs[2], 0, rs[2]],
      [x + rs[3], y + h - rs[3], 90, rs[3]],
      [x + rs[0], y + rs[0], 180, rs[0]]
    ];
    brush.beginShape(0);
    for (const [cx, cy, a0, rad] of cs) {
      if (rad < 0.05) {
        const q = P(cx, cy); brush.vertex(q[0], q[1]);
      } else {
        for (let a = 0; a <= 90; a += 18) {
          const q = P(cx + rad * cos(a0 + a), cy + rad * sin(a0 + a));
          brush.vertex(q[0], q[1]);
        }
      }
    }
    brush.endShape(CLOSE);
  }

  function circ(cx, cy, r) { rr(cx - r, cy - r, 2 * r, 2 * r, r); }
  function poly(pts) {
    brush.beginShape(0);
    for (const p of pts) { const q = P(p[0], p[1]); brush.vertex(q[0], q[1]); }
    brush.endShape(CLOSE);
  }
  function rrPts(x, y, w, h, r) {
    const out = [];
    const cs = [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]];
    for (const [cx, cy, a0] of cs) {
      for (let a = 0; a <= 90; a += 15) out.push([cx + r * cos(a0 + a), cy + r * sin(a0 + a)]);
    }
    out.push(out[0].slice());
    return out;
  }

  function W(col, op, fn) { resetBrush(); brush.wash(col, op); fn(); resetBrush(); }
  function F(col, op, fn, bleed = 0.08, tex = 0.12) {
    resetBrush();
    brush.fill(col, op);
    brush.fillBleed(bleed);
    brush.fillTexture(tex, 0.05);
    fn();
    resetBrush();
  }
  function H(bn, col, wt, dist, ang, fn, rand = 0.12) {
    resetBrush();
    brush.hatchStyle(bn, col, wt);
    brush.hatch(dist, ang, { rand });
    fn();
    resetBrush();
  }
  function L(bn, col, wt) { resetBrush(); brush.set(bn, col, wt); }
  function ln(x1, y1, x2, y2) { const a = P(x1, y1), b = P(x2, y2); brush.line(a[0], a[1], b[0], b[1]); }
  function sp(pts, c = 0.5) { brush.spline(pts.map(p => P(p[0], p[1])), c); }

  function stitch(pts, dash, gap) {
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      const len = Math.hypot(x1 - x0, y1 - y0);
      if (len < 0.1) continue;
      let d = 0;
      while (d < len) {
        const d2 = Math.min(len, d + dash);
        ln(lerp(x0, x1, d / len), lerp(y0, y1, d / len), lerp(x0, x1, d2 / len), lerp(y0, y1, d2 / len));
        d += dash + gap;
      }
    }
  }

  function scribble(x0, x1, y, amp) {
    const pts = [], st = 3.2;
    let i = 0;
    for (let x = x0; x <= x1; x += st, i++) {
      pts.push([x, i % 2 ? y - amp * random(0.45, 1) : y - random(0, amp * 0.2)]);
    }
    if (pts.length > 1) sp(pts, 0.65);
  }

  const SEG = { 0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc", 5: "afgcd", 6: "afgedc", 7: "abc", 8: "abcdefg", 9: "abfgcd" };
  function seven(x, y, w, h, d) {
    const m = h / 2;
    const sg = { a: [0, 0, w, 0], b: [w, 0, w, m], c: [w, m, w, h], d: [0, h, w, h], e: [0, m, 0, h], f: [0, 0, 0, m], g: [0, m, w, m] };
    for (const c of SEG[d]) { const q = sg[c]; ln(x + q[0], y + q[1], x + q[2], y + q[3]); }
  }

  function vgrad(x, y, w, h, r, col, op, n) {
    F(col, op, () => {
      for (let i = 1; i <= n; i++) {
        const hh = h * (1 - i / (n + 1));
        rr(x, y + h - hh, w, hh, [2, 2, r, r]);
      }
    }, 0.08, 0.1);
  }

  function drawTileGloss(w, h, r) {
    const top = [];
    for (let a = 180; a <= 270; a += 18) top.push([r + (r - 1.5) * cos(a), r + (r - 1.5) * sin(a)]);
    for (let a = 270; a <= 360; a += 18) top.push([w - r + (r - 1.5) * cos(a), r + (r - 1.5) * sin(a)]);
    const a1 = top.slice(), a2 = top.slice();
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      a1.push([w - 2 - (w - 4) * t, h * 0.30 + h * 0.13 * sin(180 * t)]);
      a2.push([w - 2 - (w - 4) * t, h * 0.18 + h * 0.05 * sin(180 * t)]);
    }
    W("#FFFFFF", 52, () => poly(a1));
    W("#FFFFFF", 34, () => poly(a2));
    L("pen", "#FFFFFF", 0.9);
    sp([[r * 0.5, 4.5], [w * 0.25, 2.2], [w * 0.5, 1.8], [w * 0.75, 2.2], [w - r * 0.5, 4.5]], 0.5);
    resetBrush();
  }

  function tileBase(w, h, r, col, dark, edgeCol) {
    F("#0A0A0E", 82, () => {
      rr(-4, 6, w + 8, h + 6, r + 3);
      rr(0, 5, w, h + 4, r + 1);
    }, 0.18, 0.05);
    W(col, 255, () => rr(0, 0, w, h, r));
    vgrad(1.5, 1.5, w - 3, h - 3, r - 1.5, dark, 58, 4);
    L("rotring", edgeCol, 0.9);
    rr(0.5, 0.5, w - 1, h - 1, r);
    resetBrush();
  }

  function drawLinenGround() {
    setL(0, 0, 1);
    const full = () => brush.rect(0, 0, 1200, 1200);
    H("2H", "#5E606D", 1.0, 7, 2, full, 0.15);
    H("2H", "#5E606D", 1.0, 7, 92, full, 0.15);
    H("2H", "#25262C", 1.0, 10, 178, full, 0.2);
    H("2H", "#25262C", 1.0, 10, 88, full, 0.2);
    H("HB", "#6F7182", 1.0, 28, 3, full, 0.35);
    H("HB", "#6F7182", 1.0, 28, 93, full, 0.35);

    // Top skeuomorphic status strip ("10:15" recess time + school signal bars!)
    for (let i = 0; i < 5; i++) {
      W(i < 4 ? "#ECEBF3" : "#7A7C8D", 255, () => rr(56 + i * 13, 62 - (8 + i * 4.5), 8, 8 + i * 4.5, 2));
    }
    L("HB", "#ECEBF3", 1.0);
    scribble(132, 224, 61, 11);
    L("pen", "#ECEBF3", 1.5);
    seven(550, 42, 10, 20, 1);
    seven(568, 42, 10, 20, 0);
    seven(598, 42, 10, 20, 1);
    seven(616, 42, 10, 20, 5);
    W("#ECEBF3", 255, () => { circ(588, 48, 2); circ(588, 57, 2); });
    // Mini magnetic battery gauge on right
    L("pen", "#ECEBF3", 1.2);
    rr(1088, 42, 52, 21, 4);
    W("#ECEBF3", 255, () => rr(1142, 48.5, 4.5, 8, 1.2));
    W("#5BD19F", 255, () => rr(1092.5, 46, 36, 13, 2));
    resetBrush();
  }

  function drawOuterCaseTray() {
    // Open molded cobalt-blue & coral-pink pencil case outer chassis framing the gadget modules
    setL(0, 0, 1);
    F("#09090D", 95, () => rr(52, 96, 1096, 868, 42), 0.16, 0.05);
    // Cobalt case outer shell
    W("#1F5499", 255, () => rr(56, 92, 1088, 860, 38));
    W("#2E6EC2", 255, () => rr(64, 100, 1072, 844, 34));
    // Coral-pink inner molded rubber bumper trim!
    W("#E85D78", 255, () => rr(78, 114, 1044, 816, 28));
    // Deep recessed slate-blue velvety tray interior
    W("#283042", 255, () => rr(92, 128, 1016, 788, 22));
    vgrad(94, 130, 1012, 784, 20, "#191E2A", 65, 3);

    // Molded plastic magnetic clasp tabs on left & right case lips
    for (const [cx, cy] of [[44, 330], [44, 650], [1140, 330], [1140, 650]]) {
      W("#DCE1EB", 255, () => rr(cx, cy, 18, 92, 6));
      W("#96A0B5", 255, () => rr(cx + 3, cy + 56, 12, 32, 3));
      L("rotring", "#1E2533", 0.9);
      rr(cx, cy, 18, 92, 6);
    }
    // Stitched highlight rim around coral bumper
    L("rotring", "#F8B3C1", 0.9);
    stitch(rrPts(84, 120, 1032, 804, 25), 9, 7);
    resetBrush();
  }

  // === MODULE 1: Push-Button Pop-Out Sharpener (Top-Left) ===
  function modSharpener(x, y) {
    setL(x, y, 2.75);
    tileBase(108, 112, 16, "#2E6EC2", "#1C498A", "#16386B");
    L("rotring", "#85B8FA", 0.8);
    stitch(rrPts(5, 5, 98, 102, 12), 3.5, 2.5);

    // 4 tactile candy-colored push-buttons along the top row!
    const btnCols = [
      ["#E85D78", "#B53952"],
      ["#F4C438", "#C2921B"],
      ["#3EA67E", "#237354"],
      ["#60B5F0", "#3280BA"]
    ];
    for (let i = 0; i < 4; i++) {
      const bx = 11 + i * 22.5;
      W("#153059", 255, () => rr(bx, 14.5, 18.5, 15, 3.5));
      W(btnCols[i][0], 255, () => rr(bx, 11, 18.5, 14.5, 3.5));
      W(btnCols[i][1], 255, () => rr(bx + 1, 21, 16.5, 4, [0, 0, 3, 3]));
      L("pen", "#FFFFFF", 0.85);
      ln(bx + 3, 13, bx + 15.5, 13);
      // Tiny button icon dot
      W("#FFFFFF", 210, () => circ(bx + 9.2, 18, 2.4));
    }

    // Popped-out silver & coral dual-hole sharpener drawer!
    F("#132A4A", 80, () => rr(15, 38, 80, 62, 7), 0.1, 0.05);
    W("#D8DCE6", 255, () => rr(13, 35, 80, 60, 7));
    vgrad(14, 36, 78, 58, 6, "#9AA2B5", 52, 3);
    H("2H", "#F4F6FA", 0.8, 4.5, 1, () => rr(15, 37, 76, 56, 5), 0.25);

    // Large & small pencil sharpener holes + gleaming steel blade + brass screw
    W("#272C3B", 255, () => circ(33, 62, 11.5));
    W("#161922", 255, () => circ(33, 62, 8.2));
    W("#272C3B", 255, () => circ(33, 82, 6.8));
    // Tilted stainless razor blade & brass screw
    W("#EDF0F7", 255, () => poly([[52, 44], [79, 44], [75, 86], [48, 86]]));
    L("rotring", "#5D657A", 0.9);
    poly([[52, 44], [79, 44], [75, 86], [48, 86]]);
    ln(54, 46, 51, 84);
    W("#E6B84C", 255, () => circ(65, 65, 4.5));
    L("rotring", "#7A5B1C", 0.8);
    ln(62.5, 63.5, 67.5, 66.5);

    // Curled golden wood shaving peeking out!
    W("#F2D08A", 255, () => poly([[52, 84], [62, 92], [78, 88], [86, 97], [66, 100], [48, 93]]));
    L("rotring", "#C95264", 0.9);
    sp([[52, 85], [64, 94], [82, 92]], 0.5);

    drawTileGloss(108, 112, 16);
  }

  // === MODULE 2: Flip-Up Magnifying Lens & Compass (Top-Center) ===
  function modMagnifier(x, y) {
    setL(x, y, 2.75);
    tileBase(108, 112, 16, "#3EA67E", "#247356", "#1A5741");

    // Subtle squared math notebook paper peeking behind lens!
    W("#F5F2E6", 255, () => rr(9, 9, 90, 94, 10));
    L("rotring", "#B2D2E8", 0.55);
    for (let gx = 17; gx < 96; gx += 10) ln(gx, 11, gx, 101);
    for (let gy = 17; gy < 100; gy += 10) ln(11, gy, 97, gy);

    // Pop-up magnifying glass arm & shiny silver ring
    F("#1D4A3A", 75, () => circ(54, 57, 34), 0.1, 0.05);
    W("#E85D78", 255, () => rr(46, 82, 16, 22, 4));
    W("#5A6478", 255, () => circ(54, 52, 33));
    W("#DCE1EB", 255, () => circ(54, 52, 30.5));
    // Translucent cyan-tinted convex glass lens
    W("#CBEAF7", 230, () => circ(54, 52, 25));
    // Magnified larger grid lines inside the lens!
    L("rotring", "#68A8D4", 0.85);
    ln(37, 36, 37, 68); ln(54, 29, 54, 75); ln(71, 36, 71, 68);
    ln(34, 42, 74, 42); ln(34, 62, 74, 62);
    // Tiny toy compass rose inside corner of lens bezel
    W("#FFFFFF", 255, () => circ(85, 22, 10.5));
    L("rotring", "#394459", 0.85);
    circ(85, 22, 10.5);
    W("#E85D78", 255, () => poly([[85, 14], [88, 22], [82, 22]]));
    W("#2E6EC2", 255, () => poly([[85, 30], [88, 22], [82, 22]]));

    // Signature curved glass reflection crescent inside magnifying lens
    W("#FFFFFF", 165, () => circ(44, 42, 9));
    L("pen", "#FFFFFF", 1.3);
    const ar = [];
    for (let a = 195; a <= 285; a += 15) ar.push([54 + 19 * cos(a), 52 + 19 * sin(a)]);
    sp(ar, 0.5);

    drawTileGloss(108, 112, 16);
  }

  // === MODULE 3: Yellow Ruled Class Timetable Card (Top-Right) ===
  function modTimetable(x, y) {
    setL(x, y, 2.75);
    tileBase(108, 112, 16, "#F4C438", "#C7961C", "#8F6A10");

    // Cream ruled timetable card tucked under plastic corner clips
    F("#8A6212", 70, () => rr(11, 13, 88, 90, 6), 0.1, 0.05);
    W("#FFF9DE", 255, () => rr(10, 11, 88, 90, 6));
    // Coral header strip ("JADUAL WAKTU")
    W("#E85D78", 255, () => rr(10, 11, 88, 18, [6, 6, 0, 0]));
    L("pen", "#FFF7F8", 1.0);
    scribble(24, 52, 23, 4.5);
    scribble(57, 84, 23, 4.5);

    // Classic Malaysian exercise-book blue horizontal lines & double red margin!
    L("rotring", "#8CBDE3", 0.65);
    for (let gy = 39; gy <= 94; gy += 11) ln(12, gy, 96, gy);
    L("rotring", "#E67373", 0.8);
    ln(28, 29, 28, 100);
    ln(30.5, 29, 30.5, 100);

    // Colored weekday chips & neat handwritten gel-pen timetable scribbles!
    const dayCols = ["#E85D78", "#2E6EC2", "#3EA67E", "#E69532", "#8E64C7"];
    for (let r = 0; r < 5; r++) {
      const ry = 32 + r * 11;
      W(dayCols[r], 255, () => rr(14, ry, 10, 6.5, 1.5));
      L("pen", r % 2 === 0 ? "#2E5B9E" : "#6B4A8A", 0.85);
      scribble(34, 58, ry + 5.2, 3.6);
      scribble(64, 90, ry + 5.2, 3.6);
    }

    // Clear triangular plastic corner holders
    W("#FFFFFF", 145, () => {
      poly([[10, 84], [27, 101], [10, 101]]);
      poly([[98, 84], [81, 101], [98, 101]]);
    });
    L("rotring", "#D4C6A3", 0.7);
    ln(10, 84, 27, 101); ln(98, 84, 81, 101);

    drawTileGloss(108, 112, 16);
  }

  // === MODULE 4: Metallic Rainbow Glitter Gel Pen Rack (Middle-Left Wide Tile) ===
  function modPenRack(x, y) {
    setL(x, y, 2.75);
    tileBase(228, 134, 16, "#2E6EC2", "#1A4482", "#12315E");

    // Molded glossy white inner pen tray cradle
    W("#EEF2F8", 255, () => rr(8, 10, 212, 114, 11));
    vgrad(9, 11, 210, 112, 10, "#C7D0E0", 52, 3);

    // 5 glossy rainbow glitter gel pens + 1 iconic yellow-black 2B pencil neatly clipped in grooves!
    const pens = [
      { col: "#E85D78", dark: "#B0324C", hi: "#FFADBE", name: "pink" },
      { col: "#F28A30", dark: "#BD5E15", hi: "#FFD199", name: "orange" },
      { col: "#F4C438", dark: "#BA8C14", hi: "#FFF0A8", name: "pencil2B" },
      { col: "#3EA67E", dark: "#217052", hi: "#9BE6C7", name: "green" },
      { col: "#32A8D9", dark: "#1B6F99", hi: "#A6E5FF", name: "cyan" },
      { col: "#8C63C9", dark: "#583591", hi: "#D7BFFF", name: "violet" }
    ];

    for (let i = 0; i < pens.length; i++) {
      const py = 18 + i * 17.5;
      const p = pens[i];

      // Recessed pen groove shadow
      W("#A4AFC4", 190, () => rr(15, py + 2.5, 198, 11.5, 5));

      if (p.name === "pencil2B") {
        // Iconic Malaysian yellow-black striped 2B pencil!
        W("#F4C438", 255, () => rr(24, py, 162, 11, 1.5));
        W("#242730", 255, () => rr(24, py + 3.8, 162, 3.4, 0));
        // Pink eraser ferrule on left
        W("#D8DDE8", 255, () => rr(16, py, 10, 11, 1));
        W("#E87A90", 255, () => rr(12, py + 0.5, 5, 10, 2));
        // Sharpened wood tip + graphite point
        W("#F0D19E", 255, () => poly([[186, py], [206, py + 5.5], [186, py + 11]]));
        W("#2A2E38", 255, () => poly([[199, py + 3.6], [207, py + 5.5], [199, py + 7.4]]));
        L("rotring", "#242730", 0.7);
        rr(24, py, 162, 11, 1.5);
      } else {
        // Sleek 90s glittery metallic gel pen!
        W(p.col, 255, () => rr(20, py, 164, 11.5, 4));
        W(p.dark, 255, () => rr(20, py + 7.5, 164, 4, [0, 0, 4, 4]));
        // Translucent grip & metallic cone tip
        W(p.hi, 215, () => rr(148, py + 0.6, 32, 10.2, 2));
        W("#DCE2ED", 255, () => poly([[182, py + 1], [204, py + 5.7], [182, py + 10.5]]));
        W(p.dark, 255, () => circ(205, py + 5.7, 1.3));
        // Glossy white specular ridge + glitter dots
        L("pen", "#FFFFFF", 0.85);
        ln(26, py + 2.8, 174, py + 2.8);
        W("#FFFFFF", 215, () => {
          circ(52 + i * 11, py + 5.5, 1.0);
          circ(96 + i * 7, py + 4.8, 0.9);
          circ(132 - i * 6, py + 6.0, 1.0);
        });
        // Chrome pocket clip on left cap
        W("#E8ECF5", 255, () => rr(24, py - 1.2, 34, 3.2, 1.5));
        L("rotring", p.dark, 0.65);
        rr(20, py, 164, 11.5, 4);
      }
    }

    // Center molded cobalt spring-clip bridge holding all 6 pens snugly!
    W("#265AA6", 255, () => rr(104, 12, 18, 110, 4));
    W("#4888DB", 255, () => rr(106, 13, 6, 108, 2));
    L("rotring", "#16386B", 0.85);
    rr(104, 12, 18, 110, 4);

    drawTileGloss(228, 134, 16);
  }

  // === MODULE 5: Pop-Out Scented Strawberry Eraser Drawer (Middle-Right) ===
  function modEraserDrawer(x, y) {
    setL(x, y, 2.75);
    tileBase(108, 134, 16, "#E85D78", "#B33952", "#87253B");
    L("rotring", "#FFC2CE", 0.8);
    stitch(rrPts(5, 5, 98, 124, 12), 3.5, 2.5);

    // Recessed drawer tray bed
    W("#9E2D45", 255, () => rr(13, 14, 82, 92, 9));
    W("#FFE8EE", 255, () => rr(15, 16, 78, 88, 8));

    // Chunky glossy white-and-strawberry scented eraser angled jauntily inside!
    rot = -12; pvx = 54; pvy = 58;
    F("#C26B7D", 75, () => rr(27, 30, 56, 60, 6), 0.1, 0.05);
    // White rubber exposed ends
    W("#FFFFFF", 255, () => rr(26, 26, 54, 60, 5));
    // Glossy pastel-pink cardboard sleeve around middle
    W("#F79CB0", 255, () => rr(26, 40, 54, 34, 1));
    W("#FFCFD9", 255, () => rr(26, 40, 54, 8, 0));
    // Cute geometric strawberry motif in center of sleeve
    W("#E03A58", 255, () => poly([[53, 49], [61, 56], [53, 68], [45, 56]]));
    W("#3EA67E", 255, () => poly([[48, 49], [53, 46], [58, 49], [53, 52]]));
    W("#FFF2A6", 255, () => { circ(51, 56, 0.9); circ(55, 58, 0.9); circ(53, 62, 0.9); });
    L("rotring", "#9E3B50", 0.8);
    rr(26, 26, 54, 60, 5);
    rot = 0;

    // Chrome finger-pull drawer tab at bottom
    W("#DCE2ED", 255, () => rr(34, 112, 40, 11, 5));
    L("rotring", "#68738A", 0.8);
    rr(34, 112, 40, 11, 5);

    drawTileGloss(108, 134, 16);
  }

  // === BOTTOM GLASS DOCK: 15cm Emerald Ruler, Mini Flag Eraser & Geometry Tools ===
  function drawBottomStationeryDock() {
    setL(0, 0, 1);
    // Translucent 3D skeuomorphic glass shelf echoing ref 003.js!
    F("#0A0A0E", 75, () => rr(24, 1112, 1152, 22, 6), 0.15, 0.05);
    W("#C5C8D9", 82, () => poly([[76, 986], [1124, 986], [1186, 1108], [14, 1108]]));
    W("#E6E8F2", 52, () => poly([[76, 986], [1124, 986], [1146, 1028], [54, 1028]]));
    W("#8F92A8", 225, () => rr(14, 1108, 1172, 10, 2));
    L("pen", "#F4F4FB", 1.1);
    ln(76, 986, 1124, 986);
    resetBrush();

    // Clear emerald-tinted 15cm plastic ruler resting proudly across the dock!
    F("#0B0C12", 78, () => rr(96, 1018, 690, 74, 8), 0.14, 0.05);
    W("#3EA67E", 205, () => rr(92, 1006, 690, 74, 8));
    W("#9CE8C8", 110, () => rr(96, 1010, 682, 24, [6, 6, 0, 0]));
    L("rotring", "#F4FFF9", 0.9);
    for (let mm = 0; mm <= 60; mm++) {
      const rx = 114 + mm * 10.8;
      const tickH = mm % 10 === 0 ? 26 : (mm % 5 === 0 ? 18 : 11);
      ln(rx, 1008, rx, 1008 + tickH);
    }
    L("pen", "#1A523E", 1.1);
    rr(92, 1006, 690, 74, 8);
    resetBrush();

    // Mini triangular yellow set-square on right dock
    F("#0B0C12", 75, () => poly([[824, 1084], [954, 1084], [824, 976]]), 0.12, 0.05);
    W("#F4C438", 225, () => poly([[818, 1076], [948, 1076], [818, 968]]));
    W("#C5C8D9", 180, () => poly([[838, 1058], [898, 1058], [838, 1006]]));
    L("rotring", "#876310", 1.0);
    poly([[818, 1076], [948, 1076], [818, 968]]);
    resetBrush();

    // Bonus tiny nostalgic Jalur Gemilang flag eraser sitting beside set-square!
    F("#0B0C12", 80, () => rr(984, 1014, 118, 68, 6), 0.12, 0.05);
    W("#FFFFFF", 255, () => rr(980, 1006, 118, 66, 6));
    for (let s = 0; s < 7; s++) {
      if (s % 2 === 0) W("#D63638", 255, () => rr(992, 1012 + s * 7.6, 98, 7.6, 0));
    }
    W("#1E4A8C", 255, () => rr(992, 1012, 46, 30, 0));
    W("#F4C438", 255, () => { circ(1010, 1027, 8); });
    W("#1E4A8C", 255, () => { circ(1013, 1027, 6.5); });
    W("#F4C438", 255, () => { circ(1024, 1027, 4.5); });
    L("rotring", "#2A3042", 0.9);
    rr(980, 1006, 118, 66, 6);
    resetBrush();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(2411);
    noiseSeed(2411);
    background("#3A3B41");

    drawLinenGround();
    drawOuterCaseTray();

    // Top row: 3 tactile skeuomorphic gadget modules
    modSharpener(122, 162);
    modMagnifier(452, 162);
    modTimetable(782, 162);

    // Middle row: wide rainbow gel pen rack + pop-out scented strawberry eraser drawer
    modPenRack(122, 506);
    modEraserDrawer(782, 506);

    // Bottom glass dock with ruler, set-square & mini flag eraser
    drawBottomStationeryDock();

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
