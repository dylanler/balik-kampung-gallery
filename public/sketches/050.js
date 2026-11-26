(function () {
  // 050 — Kelekatu Circling the Porch Light (Kelekatu Mengelilingi Lampu Beranda)
  // Style: Lumière Autochrome Nocturnal Stipple (Ref 042.js)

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

  function softHalo(cx, cy, rx, ry, col, alpha, bleed) {
    // Seamless closed feathered watercolor ellipse (ZERO brush.circle seam notch & zero hard step rings!)
    resetState();
    brush.fill(col, alpha);
    brush.fillBleed(bleed === undefined ? 0.72 : bleed, "out");
    brush.fillTexture(0.38, 0.16);
    brush.beginShape(0.65);
    for (let a = 0; a < 360; a += 20) {
      const irr = random(0.94, 1.06);
      brush.vertex(cx + cos(a) * rx * irr, cy + sin(a) * ry * irr);
    }
    brush.endShape(CLOSE);
    brush.noFill();
  }

  function stippleEllipse(cx, cy, rx, ry, count, col, weight, falloff) {
    brush.set("spray", col, weight);
    const pwr = falloff || 0.62;
    for (let i = 0; i < count; i++) {
      const a = random(360);
      const r = Math.pow(random(), pwr);
      const x = cx + cos(a) * rx * r;
      const y = cy + sin(a) * ry * r;
      brush.line(x, y, x + random(-2.2, 2.2), y + random(-2.2, 2.2));
    }
  }

  function stippleLine(x1, y1, x2, y2, count, spread, col, weight) {
    brush.set("spray", col, weight);
    for (let i = 0; i < count; i++) {
      const t = random();
      const x = lerp(x1, x2, t) + random(-spread, spread);
      const y = lerp(y1, y2, t) + random(-spread, spread);
      brush.line(x, y, x + random(-2.0, 2.0), y + random(-2.0, 2.0));
    }
  }

  // Gossamer-delicate unmistakable Malaysian winged kelekatu (4 translucent pearlescent wings + slender body!)
  function drawKelekatu(x, y, headingDeg, sc, warmth) {
    const wingCol = warmth > 0.62 ? "#FFF7D6" : (warmth > 0.34 ? "#F7CC62" : "#D4BC8E");
    const bodyCol = warmth > 0.5 ? "#5C2E12" : "#2D2220";
    const len = 24 * sc;

    for (const side of [-1, 1]) {
      for (const spread of [22, 46]) {
        const wa = headingDeg + 180 + side * spread;
        const tipX = x + cos(wa) * len, tipY = y + sin(wa) * len;
        const midX = lerp(x, tipX, 0.58), midY = lerp(y, tipY, 0.58);
        const nx = -sin(wa) * 3.6 * sc, ny = cos(wa) * 3.6 * sc;

        resetState();
        brush.wash(wingCol, warmth > 0.5 ? 168 : 112);
        brush.beginShape(0.45);
        brush.vertex(x, y); brush.vertex(midX + nx, midY + ny);
        brush.vertex(tipX, tipY); brush.vertex(midX - nx, midY - ny);
        brush.endShape(CLOSE);
        brush.noWash();

        brush.set("2H", wingCol, 0.85 * sc);
        brush.line(x, y, tipX, tipY);
      }
    }
    brush.set("2H", bodyCol, 1.35 * sc);
    brush.line(
      x - cos(headingDeg) * 7 * sc, y - sin(headingDeg) * 7 * sc,
      x + cos(headingDeg) * 8 * sc, y + sin(headingDeg) * 8 * sc
    );
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(5044);
    noiseSeed(5044);
    background("#141A28");

    const bx = 600, by = 325;
    const rx = 600, ry = 885;

    // 1. DEEP VELVETY POST-RAIN NOCTURNAL INDIGO GROUND & SOFT OPTICAL LIGHT CONE
    resetState();
    brush.wash("#141A28", 255);
    brush.rect(0, 0, 1200, 1200, "corner");
    brush.noWash();

    softHalo(600, 515, 560, 520, "#1E2842", 145, 0.72);
    softHalo(600, 420, 420, 390, "#2C395A", 110, 0.72);

    // Porch verandah tiled floor plane
    resetState();
    brush.fill("#23273A", 160);
    brush.fillBleed(0.45, "out");
    brush.beginShape(0.15);
    brush.vertex(-20, 738); brush.vertex(1220, 738); brush.vertex(1220, 1220); brush.vertex(-20, 1220);
    brush.endShape(CLOSE);

    // Warm golden light cone cascading from ceiling bulb onto tiled porch & red water basin
    brush.fill("#7D5420", 65);
    brush.fillBleed(0.65, "out");
    brush.beginShape(0.25);
    brush.vertex(bx - 55, by + 10); brush.vertex(bx + 55, by + 10);
    brush.vertex(1025, 1175); brush.vertex(175, 1175);
    brush.endShape(CLOSE);
    brush.noFill();

    // 2. VERANDAH WROUGHT-IRON GRILLE & DAMP NOCTURNAL TROPICAL FRONDS
    resetState();
    for (const [fx, fy, frx, fry] of [[75, 290, 110, 210], [95, 565, 105, 175], [1125, 310, 110, 210], [1105, 580, 105, 175]]) {
      stippleEllipse(fx, fy, frx, fry, 48, "#1B3338", 1.5, 0.65);
      stippleEllipse(fx, fy, frx * 0.65, fry * 0.65, 26, "#2E4D48", 1.1, 0.6);
    }
    for (const gx of [112, 222, 978, 1088]) {
      stippleLine(gx, 40, gx, 738, 46, 3.5, "#0B101C", 1.35);
      stippleLine(gx + 3, 40, gx + 3, 738, 22, 2.5, "#4A5C80", 0.72);
    }
    stippleLine(0, 738, 1200, 738, 76, 5, "#0D121E", 1.6);
    stippleLine(180, 742, 1020, 742, 46, 4.5, "#785D3E", 0.9);

    for (let tx = 140; tx <= 1060; tx += 115) {
      const distC = Math.abs(tx - 600) / 520;
      stippleLine(tx, 748, tx + (tx - 600) * 0.65, 1192, 26, 2.8, distC < 0.55 ? "#5D524A" : "#242B40", 0.78);
    }
    for (const ty of [805, 890, 995, 1110]) {
      stippleLine(85, ty, 1115, ty, 48, 3.0, "#433C48", 0.76);
    }

    // 3. GRANDMA'S BRIGHT CRIMSON PLASTIC BASIN OF WATER (Besen Merah!)
    softHalo(rx, ry + 78, 268, 88, "#090C14", 195, 0.45);

    resetState();
    brush.fill("#A3282B", 225);
    brush.fillBleed(0.24, "out");
    brush.beginShape(0.35);
    brush.vertex(rx - 264, ry - 8); brush.vertex(rx + 264, ry - 8);
    brush.vertex(rx + 220, ry + 115); brush.vertex(rx + 125, ry + 148);
    brush.vertex(rx - 125, ry + 148); brush.vertex(rx - 220, ry + 115);
    brush.endShape(CLOSE);

    brush.fill("#C83E3E", 242);
    brush.fillBleed(0.18, "out");
    brush.beginShape(0.6);
    for (let a = 0; a < 360; a += 20) brush.vertex(rx + cos(a) * 270, ry - 8 + sin(a) * 88);
    brush.endShape(CLOSE);

    brush.fill("#151E36", 245);
    brush.fillBleed(0.14, "out");
    brush.beginShape(0.6);
    for (let a = 0; a < 360; a += 20) brush.vertex(rx + cos(a) * 240, ry - 10 + sin(a) * 72);
    brush.endShape(CLOSE);
    brush.noFill();

    // Soft feathered golden reflection orb inside the water basin
    softHalo(rx, ry - 8, 148, 48, "#D97E24", 132, 0.55);
    softHalo(rx, ry - 10, 90, 32, "#F7C854", 185, 0.48);
    softHalo(rx, ry - 11, 44, 17, "#FFF8D8", 238, 0.35);

    stippleEllipse(rx, ry + 62, 238, 76, 155, "#C83E3E", 1.3, 0.7);
    stippleEllipse(rx - 72, ry + 48, 122, 48, 88, "#EA6258", 1.15, 0.65);
    stippleEllipse(rx, ry - 10, 266, 86, 125, "#F2746A", 1.05, 0.94);
    stippleEllipse(rx, ry - 10, 128, 42, 115, "#F7C854", 1.15, 0.6);
    stippleEllipse(rx, ry - 11, 58, 22, 70, "#FFF7D4", 1.0, 0.5);

    brush.set("2H", "#FFE8A8", 0.74);
    for (const sc of [0.52, 0.76, 0.92]) {
      const rPts = [];
      for (let a = 0; a <= 360; a += 22) rPts.push([rx + cos(a) * 208 * sc, ry - 10 + sin(a) * 58 * sc]);
      brush.spline(rPts, 0.55);
    }
    for (let i = 0; i < 40; i++) {
      const inBasin = i < 24;
      const wx = inBasin ? rx + random(-195, 195) : rx + random(-365, 365);
      const wy = inBasin ? ry - 10 + random(-48, 48) : ry + random(98, 225);
      const ang = random(360);
      brush.set("2H", inBasin ? "#FFF6CC" : "#C8B898", random(0.68, 1.02));
      brush.line(wx, wy, wx + cos(ang) * random(9, 17), wy + sin(ang) * random(5, 11));
    }

    // 4. SEAMLESS FEATHERED LUMIÈRE AUTOCHROME OPTICAL HALO (Zero hard step circles & zero seam!)
    stippleEllipse(600, 470, 560, 510, 240, "#46587A", 1.5, 0.55);
    stippleEllipse(600, 425, 480, 420, 190, "#6E567E", 1.35, 0.58);

    // 5 smooth feathered watercolor optical blooms melting seamlessly into nocturnal indigo!
    softHalo(bx, by, 355, 340, "#8C4C18", 55, 0.80);
    softHalo(bx, by, 265, 255, "#C97A22", 78, 0.78);
    softHalo(bx, by, 180, 175, "#EEAE3B", 108, 0.72);
    softHalo(bx, by, 112, 108, "#FCE08B", 148, 0.62);
    softHalo(bx, by, 64, 62, "#FFF8D8", 195, 0.48);

    stippleEllipse(bx, by, 385, 355, 340, "#D9862E", 1.38, 0.60);
    stippleEllipse(bx, by, 275, 255, 360, "#F7C854", 1.28, 0.56);
    stippleEllipse(bx, by, 158, 148, 280, "#FFF2BD", 1.18, 0.52);

    // 5. CRISP GLOWING BARE TUNGSTEN MALAYSIAN PORCH BULB & RETRO CONICAL ENAMEL SHADE!
    resetState();
    stippleLine(bx, 0, bx, by - 82, 42, 2.5, "#0B0F1A", 1.3);
    brush.wash("#192234", 252);
    brush.beginShape(0.2);
    brush.vertex(bx - 18, by - 92); brush.vertex(bx + 18, by - 92);
    brush.vertex(bx + 86, by - 46); brush.vertex(bx - 86, by - 46);
    brush.endShape(CLOSE);
    brush.wash("#FFF0B8", 215);
    brush.beginShape(0.25);
    brush.vertex(bx - 82, by - 46); brush.vertex(bx + 82, by - 46);
    brush.vertex(bx + 54, by - 36); brush.vertex(bx - 54, by - 36);
    brush.endShape(CLOSE);

    brush.wash("#FFF9DB", 255);
    brush.beginShape(0.5);
    brush.vertex(bx - 14, by - 38); brush.vertex(bx + 14, by - 38);
    brush.vertex(bx + 32, by - 6); brush.vertex(bx + 34, by + 18);
    brush.vertex(bx + 18, by + 38); brush.vertex(bx - 18, by + 38);
    brush.vertex(bx - 34, by + 18); brush.vertex(bx - 32, by - 6);
    brush.endShape(CLOSE);
    brush.wash("#FFFFFF", 255);
    brush.beginShape(0.6);
    for (let a = 0; a < 360; a += 24) brush.vertex(bx + cos(a) * 21, by + 8 + sin(a) * 21);
    brush.endShape(CLOSE);
    brush.noWash();

    brush.set("2H", "#F59C2A", 1.15);
    brush.spline([[bx - 10, by - 14], [bx - 6, by + 6], [bx, by - 2], [bx + 6, by + 6], [bx + 10, by - 14]], 0.45);

    // 6. HYPNOTIC SWIRLING HALO OF 76 GOSSAMER DOUBLE-WINGED KELEKATU!
    resetState();
    for (let arm = 0; arm < 5; arm++) {
      const baseA = arm * 72 + 15;
      const trailPts = [];
      for (let t = 0; t <= 1; t += 0.08) {
        const ang = baseA + t * 225, rad = lerp(72, 345, t);
        trailPts.push([bx + cos(ang) * rad, by + sin(ang) * rad * 0.86]);
      }
      brush.set("2H", "#F7C854", 0.48);
      brush.spline(trailPts, 0.65);
    }

    for (let i = 0; i < 76; i++) {
      let kx, ky, heading, sc, warmth;
      if (i < 58) {
        const ringFrac = Math.pow(random(), 0.72);
        const rad = lerp(68, 368, ringFrac), ang = random(360);
        kx = bx + cos(ang) * rad; ky = by + sin(ang) * rad * 0.86;
        heading = ang + 90 + random(-22, 22);
        sc = lerp(0.88, 1.32, 1 - ringFrac * 0.42) * random(0.85, 1.15);
        warmth = 1 - ringFrac * 0.76;
      } else {
        const t = random(0.14, 0.92);
        kx = bx + random(-148, 148) * (0.4 + 0.6 * t);
        ky = lerp(by + 165, ry - 48, t);
        heading = 90 + random(-42, 42);
        sc = random(0.88, 1.18);
        warmth = 0.62;
      }
      drawKelekatu(kx, ky, heading, sc, warmth);
    }

    // 7. LUMIÈRE AUTOCHROME STARCH-GRAIN OPTICAL POINTILLISM & DARK PLATE VIGNETTE
    resetState();
    for (const gc of ["#F7C854", "#6B8C78", "#5E5A8A", "#C43B3B"]) {
      brush.set("spray", gc, 0.56);
      for (let i = 0; i < 160; i++) {
        const gx = random(15, 1185), gy = random(15, 1185);
        brush.line(gx, gy, gx + random(-2, 2), gy + random(-2, 2));
      }
    }

    softHalo(40, 40, 260, 260, "#090C14", 138, 0.75);
    softHalo(1160, 40, 260, 260, "#090C14", 138, 0.75);
    softHalo(40, 1160, 260, 260, "#090C14", 138, 0.75);
    softHalo(1160, 1160, 260, 260, "#090C14", 138, 0.75);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
