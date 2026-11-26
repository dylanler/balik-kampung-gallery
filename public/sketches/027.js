(function () {
  // Scene 027: Wrapping Textbooks in Clear Plastic (Balut Buku Teks Awal Tahun)
  // Style: Antique Celestial Book-Sphere Catalogue (inspired by BrushArena ref 034.js)

  const CX = 600, CY = 600, R = 434;
  const SEPIA = "#4A2C12";
  const BOOKCOLS = [
    "#3B77B5", // Bahasa Melayu cobalt
    "#D65042", // Matematik crimson
    "#527D5C", // Sains emerald
    "#D89B4E", // Buku Latihan honey brown
    "#8E5A3B", // Classic brown exercise book
    "#2A5D8F", // Bahasa Inggeris navy
    "#B84A39", // Kajian Tempatan terracotta
    "#3E7A72"  // Pendidikan Seni teal
  ];
  let nodes = [];

  function proj(lon, lat) {
    return [R * cos(lat) * sin(lon), -R * sin(lat), cos(lat) * cos(lon)];
  }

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

  function drawParchmentGround() {
    // Warm tea-stained antique parchment with corner patina & aging speckles
    resetBrush();
    brush.fillBleed(0.38, "out");
    brush.fillTexture(0.65, 0.45);
    const stains = [
      [110, 120, 290, 42], [1080, 110, 270, 38], [130, 1080, 280, 44],
      [1090, 1080, 300, 46], [580, 120, 210, 26], [620, 1080, 220, 28]
    ];
    for (const [x, y, r, a] of stains) {
      brush.fill("#B8894A", a);
      brush.circle(x, y, r, 0.3);
    }
    resetBrush();

    // Fine antique parchment aging speckles (short delicate organic stipples, not harsh streaks!)
    brush.set("spray", "#8A683A", 0.52);
    for (let i = 0; i < 85; i++) {
      const sx = random(25, 1175), sy = random(25, 1175);
      brush.line(sx, sy, sx + random(-18, 18), sy + random(-12, 12));
    }

    // Subtle antique corner compass fleurons in the outer parchment corners
    brush.set("rotring", SEPIA, 0.5);
    brush.rect(34, 34, 1132, 1132);
    brush.set("2H", "#8B693E", 0.45);
    brush.rect(42, 42, 1116, 1116);
    resetBrush();
  }

  function drawBrassAndVerdigrisRing() {
    // Ornate verdigris & graduated brass equatorial collar framing the globe
    resetBrush();
    brush.wash("#1D7A6E", 255);
    brush.circle(0, 0, R + 94);
    brush.wash("#C89626", 255);
    brush.circle(0, 0, R + 50);
    brush.wash("#3A2210", 255);
    brush.circle(0, 0, R + 25);
    resetBrush();

    // Verdigris patina texture speckles
    for (let i = 0; i < 65; i++) {
      const rr = random(R + 54, R + 90);
      const a0 = random(360);
      brush.set("spray", random() < 0.58 ? "#115C52" : "#8AD0C2", random(0.6, 1.25));
      brush.arc(0, 0, rr, a0, a0 + random(12, 55));
    }
    resetBrush();

    // Precision concentric rings & brass degree ticks
    brush.set("pen", "#103B34", 1.2);
    brush.arc(0, 0, R + 93, 0, 360);
    brush.arc(0, 0, R + 51, 0, 360);
    brush.set("pen", "#F5D782", 0.75);
    brush.arc(0, 0, R + 37, 0, 360);

    for (let a = 0; a < 360; a += 5) {
      const isMajor = a % 15 === 0;
      const r0 = R + 27, r1 = isMajor ? R + 48 : R + 40;
      brush.set("pen", "#3A2210", isMajor ? 1.1 : 0.65);
      brush.line(r0 * cos(a), r0 * sin(a), r1 * cos(a), r1 * sin(a));
    }
    resetBrush();
  }

  function drawHeroWrappedTextbookMedallion() {
    // Center front equatorial showcase: a large Malaysian Buku Teks being wrapped in clear shiny plastic!
    // Drawn curving smoothly over the central sphere gores so the scene reads unmistakably as textbook wrapping!
    push();
    rotate(8);

    // Translucent clear plastic wrapper sheet unfurled diagonally underneath & folding over corners!
    const wrapSheet = [
      [-186, -124], [192, -112], [210, 128], [-172, 138]
    ];
    resetBrush();
    brush.wash("#F7F5EE", 155);
    brush.beginShape(0);
    for (const [x, y] of wrapSheet) brush.vertex(x, y);
    brush.endShape(CLOSE);
    resetBrush();

    // Textbook shadow on the plastic wrapper
    brush.wash("#4A2C12", 95);
    brush.rect(-128, -88, 268, 186);
    resetBrush();

    // Iconic Royal-Blue & Ochre Malaysian School Textbook Cover (Buku Teks)
    brush.wash("#3B77B5", 252);
    brush.rect(-136, -96, 264, 184);
    // Darker spine strip on left
    brush.wash("#234E7D", 255);
    brush.rect(-136, -96, 28, 184);
    // Warm cream & crimson geometric textbook cover stripe
    brush.wash("#F4EFE2", 245);
    brush.rect(-94, -76, 204, 52);
    brush.wash("#D65042", 245);
    brush.rect(-94, -24, 204, 14);
    brush.wash("#D89B4E", 235);
    brush.rect(-94, 52, 204, 18);
    resetBrush();

    // Crisp white adhesive Name Label Sticker ("Nama / Tahun / Subjek") in lower-center of cover!
    brush.wash("#FAF8F0", 255);
    brush.rect(-54, -2, 136, 46);
    resetBrush();
    brush.set("rotring", "#3B77B5", 0.65);
    brush.rect(-54, -2, 136, 46);
    brush.rect(-50, 2, 128, 38);
    // Ruled name lines inside sticker (pure vector lines, zero text())
    brush.set("2H", "#6B86A8", 0.55);
    brush.line(-42, 14, 70, 14);
    brush.line(-42, 25, 70, 25);
    brush.line(-42, 35, 70, 35);
    // Neat mock-handwriting ink squiggles on the name sticker!
    brush.set("rotring", SEPIA, 0.52);
    brush.spline([[-34, 12], [-18, 9], [-2, 12], [14, 9], [30, 12], [46, 10]], 0.5);
    brush.spline([[-34, 23], [-14, 20], [8, 23], [26, 21]], 0.5);
    resetBrush();

    // Crisp folded triangular clear-plastic wrapper flaps wrapping neatly over the 4 corners!
    const flaps = [
      [[-186, -124], [-118, -96], [-136, -54]],
      [[192, -112], [128, -54], [96, -96]],
      [[210, 128], [98, 88], [128, 48]],
      [[-172, 138], [-136, 48], [-102, 88]]
    ];
    for (const fl of flaps) {
      resetBrush();
      brush.wash("#FFFFFF", 135);
      brush.beginShape(0);
      for (const [x, y] of fl) brush.vertex(x, y);
      brush.endShape(CLOSE);
      brush.set("rotring", SEPIA, 0.62);
      brush.beginShape(0);
      for (const [x, y] of fl) brush.vertex(x, y);
      brush.endShape(CLOSE);
      resetBrush();
    }

    // Glossy diagonal clear-plastic sheen reflections slicing across the wrapped cover!
    brush.wash("#FFFFFF", 88);
    brush.beginShape(0);
    brush.vertex(-112, -108); brush.vertex(-64, -108);
    brush.vertex(-146, 114); brush.vertex(-178, 114);
    brush.endShape(CLOSE);
    brush.beginShape(0);
    brush.vertex(28, -106); brush.vertex(52, -106);
    brush.vertex(-36, 118); brush.vertex(-58, 118);
    brush.endShape(CLOSE);
    resetBrush();

    // Crisp sepia outlines of textbook & outer plastic wrapper sheet
    brush.set("pen", SEPIA, 1.35);
    brush.rect(-136, -96, 264, 184);
    brush.line(-108, -96, -108, 88);
    brush.set("rotring", SEPIA, 0.72);
    brush.beginShape(0);
    for (const [x, y] of wrapSheet) brush.vertex(x, y);
    brush.endShape(CLOSE);
    resetBrush();

    // === GLEAMING SILVER SCHOOL SCISSORS (lower-right gore beside wrapped book) ===
    push();
    translate(168, 134);
    rotate(-36);
    // Twin gleaming steel blades
    resetBrush();
    brush.wash("#DCE2E8", 255);
    brush.beginShape(0);
    brush.vertex(-6, -4); brush.vertex(-118, -22); brush.vertex(-10, 12);
    brush.endShape(CLOSE);
    brush.wash("#BFC7D1", 255);
    brush.beginShape(0);
    brush.vertex(-6, 4); brush.vertex(-112, 26); brush.vertex(-10, -10);
    brush.endShape(CLOSE);
    // Pivot screw
    brush.wash(SEPIA, 255);
    brush.circle(-16, 1, 4.5);
    resetBrush();
    brush.set("pen", SEPIA, 1.0);
    brush.beginShape(0);
    brush.vertex(-6, -4); brush.vertex(-118, -22); brush.vertex(-10, 12);
    brush.endShape(CLOSE);
    brush.beginShape(0);
    brush.vertex(-6, 4); brush.vertex(-112, 26); brush.vertex(-10, -10);
    brush.endShape(CLOSE);
    // Crimson plastic finger loops
    brush.set("pen", "#C93B32", 3.6);
    brush.circle(26, -19, 20);
    brush.circle(26, 21, 20);
    brush.set("rotring", SEPIA, 0.7);
    brush.circle(26, -19, 20);
    brush.circle(26, 21, 20);
    resetBrush();
    pop();

    // === CELLOPHANE TAPE ROLL & STRIPS (upper-left gore) ===
    push();
    translate(-172, -148);
    resetBrush();
    brush.wash("#EFE8CF", 242);
    brush.circle(0, 0, 44);
    brush.wash("#D89B4E", 255);
    brush.circle(0, 0, 26);
    brush.wash("#DCC48F", 255);
    brush.circle(0, 0, 20);
    // Unspooled translucent tape strip sticking toward book
    brush.wash("#FAF6E6", 175);
    brush.beginShape(0);
    brush.vertex(24, 34); brush.vertex(84, 72); brush.vertex(68, 92); brush.vertex(10, 44);
    brush.endShape(CLOSE);
    resetBrush();
    brush.set("pen", SEPIA, 1.0);
    brush.circle(0, 0, 44);
    brush.circle(0, 0, 26);
    brush.set("rotring", SEPIA, 0.65);
    brush.line(24, 34, 84, 72);
    brush.line(10, 44, 68, 92);
    resetBrush();
    pop();

    pop();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(2712);
    noiseSeed(2712);
    background("#E6D3A3");

    drawParchmentGround();

    push();
    translate(CX, CY);
    rotate(-14);

    drawBrassAndVerdigrisRing();

    // ---- Sphere base: warm antique parchment & tea-stained patina ----
    resetBrush();
    brush.wash("#DCC48F", 255);
    brush.circle(0, 0, R);
    resetBrush();

    brush.fillBleed(0.28, "in");
    brush.fillTexture(0.75, 0.55);
    brush.fill("#8A5A2A", 82);
    brush.circle(0, 0, R - 6, 0.05);
    for (let i = 0; i < 8; i++) {
      const a = random(360), d = random(0, R * 0.62);
      brush.fill("#7A4A1E", random(28, 62));
      brush.circle(d * cos(a), d * sin(a), random(65, 165), 0.35);
    }
    resetBrush();

    // ---- Curved latitude shelves across the celestial book-sphere ----
    for (let lat = -75; lat <= 75; lat += 12.5) {
      resetBrush();
      brush.wash("#5A3414", 215);
      brush.beginShape(0.2);
      for (let lon = -90; lon <= 90; lon += 6) { const p = proj(lon, lat); brush.vertex(p[0], p[1]); }
      for (let lon = 90; lon >= -90; lon -= 6) { const p = proj(lon, lat - 1.9); brush.vertex(p[0], p[1]); }
      brush.endShape(CLOSE);
      resetBrush();

      const major = Math.abs((lat + 75) % 25) < 0.1;
      brush.set("pen", SEPIA, major ? 1.45 : 0.85);
      brush.beginShape(0.3);
      for (let lon = -90; lon <= 90; lon += 5) { const p = proj(lon, lat); brush.vertex(p[0], p[1]); }
      brush.endShape(false);
    }
    resetBrush();

    // ---- Curving Malaysian Buku Teks & striped Buku Latihan spines packed along every gore! ----
    nodes = [];
    for (let lat = -75; lat < 75; lat += 12.5) {
      for (let g = -90; g < 90; g += 30) {
        let lon = g + 1.0;
        while (lon < g + 30 - 1.0) {
          const w = random(3.2, 6.4);
          if (lon + w > g + 30 - 0.8) break;
          if (random() < 0.1) { lon += w * 0.7; continue; }
          // Keep central showcase window clear for the hero wrapped textbook!
          const midLon = lon + w / 2, midLat = lat + 5;
          if (abs(midLon) < 28 && abs(midLat) < 20) {
            lon += w + 0.5;
            continue;
          }
          const h = random(0.58, 0.88) * 12.5 - 1.6;
          const depth = cos(lat + 4) * cos(midLon);
          if (depth > 0.06) {
            const base = color(random(BOOKCOLS));
            const shade = pow(1 - depth, 1.35) * 0.72;
            const col = lerpColor(base, color("#2A1808"), shade);
            const lean = random() < 0.09 ? random(-1.4, 1.4) : 0;
            const a = proj(lon, lat + 1.4), b = proj(lon + w, lat + 1.4);
            const c = proj(lon + w + lean, lat + 1.4 + h), d = proj(lon + lean, lat + 1.4 + h);

            resetBrush();
            brush.wash(col, 250);
            brush.set("rotring", SEPIA, 0.52);
            brush.beginShape(0);
            brush.vertex(a[0], a[1]); brush.vertex(b[0], b[1]);
            brush.vertex(c[0], c[1]); brush.vertex(d[0], d[1]);
            brush.endShape(CLOSE);
            resetBrush();

            // Spine white label sticker & glossy diagonal clear-plastic wrapper highlight!
            if (depth > 0.28) {
              const t1 = proj(lon + 0.5, lat + 1.4 + h * 0.64);
              const t2 = proj(lon + w - 0.5, lat + 1.4 + h * 0.64);
              brush.set("pen", "#F5EBD0", 0.75);
              brush.line(t1[0], t1[1], t2[0], t2[1]);
              if (random() < 0.42) {
                const s1 = proj(lon + 0.4, lat + 1.4 + h * 0.22);
                const s2 = proj(lon + w - 0.4, lat + 1.4 + h * 0.85);
                brush.set("2H", "#FFFFFF", 0.55);
                brush.line(s1[0], s1[1], s2[0], s2[1]);
              }
            }
            if (depth > 0.34 && random() < 0.16) {
              const m = proj(midLon, lat + 1.4 + h * 0.5);
              nodes.push([m[0], m[1]]);
            }
          }
          lon += w + random(0.15, 0.65);
        }
      }
    }
    resetBrush();

    // ---- Sweeping meridian gore lines ----
    for (let lon = -90; lon <= 90; lon += 30) {
      brush.set("pen", SEPIA, 1.55);
      brush.beginShape(0.3);
      for (let lat = -90; lat <= 90; lat += 6) { const p = proj(lon, lat); brush.vertex(p[0], p[1]); }
      brush.endShape(false);
    }
    for (let lon = -75; lon <= 75; lon += 30) {
      brush.set("2H", "#6A4420", 0.75);
      brush.beginShape(0.3);
      for (let lat = -90; lat <= 90; lat += 6) { const p = proj(lon, lat); brush.vertex(p[0], p[1]); }
      brush.endShape(false);
    }
    resetBrush();

    // ---- Dotted celestial constellation lines linking textbook clusters ----
    for (let k = 0; k < 8 && nodes.length > 5; k++) {
      const seed = random(nodes);
      let near = nodes.filter(n => dist(n[0], n[1], seed[0], seed[1]) < 175 && n !== seed);
      shuffle(near, true);
      near = near.slice(0, floor(random(3, 5)));
      const chain = [seed, ...near];
      for (let i = 0; i < chain.length - 1; i++) {
        const A = chain[i], B = chain[i + 1];
        const len = dist(A[0], A[1], B[0], B[1]);
        const steps = max(2, floor(len / 9));
        brush.set("rotring", "#3A2614", 0.85);
        for (let j = 0; j < steps; j++) {
          const t = (j + 0.5) / steps;
          const x = lerp(A[0], B[0], t), y = lerp(A[1], B[1], t);
          brush.line(x, y, x + 1.4, y + 1.0);
        }
      }
      for (const n of chain) {
        resetBrush();
        brush.wash("#E8B93A", 255);
        brush.set("pen", SEPIA, 0.8);
        brush.circle(n[0], n[1], random(3.5, 5.8), 0.25);
      }
    }
    resetBrush();

    // ---- Hero Center Equatorial Showcase: Wrapping a Textbook in Clear Plastic! ----
    drawHeroWrappedTextbookMedallion();

    // ---- Shadowed 3D crescent limb: umber wash + triple crosshatching ----
    const crescent = (k, a0, a1, steps) => {
      brush.beginShape(0.3);
      for (let i = 0; i <= steps; i++) {
        const t = i / steps, th = lerp(a0, a1, t);
        brush.vertex((R - 2) * cos(th), (R - 2) * sin(th));
      }
      for (let i = steps; i >= 0; i--) {
        const t = i / steps, th = lerp(a0, a1, t);
        const rr = (R - 2) * (1 - k * sin(t * 180));
        brush.vertex(rr * cos(th), rr * sin(th));
      }
      brush.endShape(CLOSE);
    };

    resetBrush();
    brush.fillBleed(0.24, "in");
    brush.fillTexture(0.55, 0.28);
    brush.fill("#4A2A10", 65);
    crescent(0.38, -65, 155, 36);
    brush.fill("#3A1E0A", 65);
    crescent(0.20, -50, 140, 36);
    resetBrush();

    brush.hatchStyle("2H", "#3B2410", 0.9);
    brush.hatch(7.2, 40, { rand: 0.15 });
    crescent(0.36, -65, 155, 36);
    brush.hatch(5.8, 130, { rand: 0.15 });
    crescent(0.20, -52, 142, 36);
    brush.hatch(4.5, 75, { rand: 0.18 });
    crescent(0.09, -40, 130, 36);
    resetBrush();

    // ---- Master globe sepia rim & brass polar pins ----
    brush.set("pen", SEPIA, 1.85);
    brush.circle(0, 0, R, 0.02);
    resetBrush();
    brush.wash("#C89626", 255);
    brush.circle(0, -R, 12);
    brush.circle(0, R, 12);
    resetBrush();
    brush.set("pen", "#3A2210", 1.1);
    brush.circle(0, -R, 12, 0.08);
    brush.circle(0, R, 12, 0.08);
    brush.line(0, -R - 11, 0, -R - 30);
    brush.line(0, R + 11, 0, R + 30);
    resetBrush();

    pop();

    // Final delicate antique corner grain (avoiding center textbook showcase!)
    brush.set("spray", "#6B4A24", 0.38);
    for (let i = 0; i < 42; i++) {
      const gx = random(width), gy = random(height);
      if (dist(gx, gy, CX, CY) < 280) continue;
      brush.line(gx, gy, gx + random(-16, 16), gy + random(-12, 12));
    }
    resetBrush();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
