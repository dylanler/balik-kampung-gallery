(function () {
  // Scene 038: Aiskrim Motor & Rainbow Bread (Aiskrim Roti Pelangi Pakcik Motor)
  // Style: Pastel Divisionist Impressionist Dabs (BA #086 inspired — ZERO outlines, RICH OPTICAL CONTRAST!)

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    // Custom luminous opaque-pastel Impressionist divisionist brushstroke (zero outlines!)
    brush.add("oilDab", {
      type: "marker",
      weight: 5.4,
      scatter: 0.14,
      opacity: 238,
      spacing: 0.24,
      pressure: [0.85, 1.0, 0.85],
      markerTip: false,
      noise: 0.16
    });
  }

  function dab(x, y, col, len, ang, w = 1.0) {
    brush.noFill();
    brush.noWash();
    brush.set("oilDab", col, w);
    const rad = ang * Math.PI / 180;
    brush.line(x, y, x + Math.cos(rad) * len, y + Math.sin(rad) * len);
  }

  function washBlob(x, y, r, col, op) {
    brush.noStroke();
    brush.noHatch();
    brush.noMass();
    brush.fill(col, op);
    brush.fillBleed(0.55, "out");
    brush.fillTexture(0.55, 0.28);
    brush.circle(x, y, r, 0.55);
    brush.noFill();
  }

  function inEllipse(x, y, cx, cy, rx, ry) {
    const dx = (x - cx) / rx, dy = (y - cy) / ry;
    return dx * dx + dy * dy <= 1;
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(3886);
    noiseSeed(3886);
    background("#F6F0DF");
    brush.noField();

    // 1. AIRY WATERCOLOUR UNDER-WASHES (Warm cream paper + deep dappled tree shade + sunny glow!)
    brush.noStroke();
    brush.fill("#efe4c4", 95);
    brush.fillBleed(0.28);
    brush.fillTexture(0.4, 0.2);
    brush.rect(0, 0, 1200, 1200, "corner");
    brush.noFill();

    // Tropical afternoon sunlit sky + cool cerulean shade + emerald angsana canopy underwashes
    washBlob(290, 250, 400, "#f5dc82", 85);
    washBlob(820, 260, 440, "#9bc6de", 75);
    washBlob(220, 95, 360, "#2f7854", 92);
    washBlob(620, 75, 420, "#246648", 92);
    washBlob(1030, 130, 380, "#225c46", 95);
    // Cool shady roadside asphalt behind foreground bread
    washBlob(600, 960, 780, "#8f9fb2", 88);
    washBlob(910, 560, 320, "#6484a6", 85); // Stainless ice-cream box underwash
    washBlob(450, 760, 310, "#e67ca0", 78); // Hero rainbow bread glow!
    washBlob(435, 625, 220, "#f2c640", 85); // Golden sweetcorn scoop glow!
    washBlob(555, 615, 215, "#78489c", 85); // Deep yam scoop glow!

    // 2. SUNLIT TROPICAL SKY & MALAYSIAN SCHOOL GATE HINTS (pure side-by-side dabs!)
    const skyCols = ["#f8ebba", "#f5da78", "#a8d2e8", "#7fb5d4", "#f5c4cc", "#e8f2dc"];
    for (let i = 0; i < 420; i++) {
      const x = random(-10, 1210), y = random(0, 470);
      dab(x, y, random(skyCols), random(16, 36), random(-16, 16), random(0.85, 1.35));
    }

    // Distant warm terracotta school roof & sunlit vertical gate bars on left horizon
    for (let i = 0; i < 160; i++) {
      const x = random(20, 410), y = random(295, 485);
      const c = y < 355 ? random(["#c86844", "#df8a5c", "#a84c36"]) : random(["#d8b482", "#5a768e", "#e8cf96", "#3e5872"]);
      dab(x, y, c, random(12, 26), y < 355 ? random(-15, 15) : random(78, 102), random(0.85, 1.25));
    }

    // 3. LUSH OVERARCHING RAIN-TREE / ANGSANA CANOPY (Rich emerald, viridian & golden sun-flecks!)
    const leafCols = ["#1c593e", "#2b7854", "#3d996c", "#62bd86", "#98d886", "#f2d658", "#174636", "#56b596"];
    for (let b = 0; b < 34; b++) {
      const x0 = random(-20, 1220);
      const len = random(150, 330);
      const sway = random(-60, 60);
      const steps = int(random(16, 26));
      for (let j = 0; j < steps; j++) {
        const t = j / steps;
        const x = x0 + sway * t + random(-14, 14);
        const y = t * len + random(-12, 12);
        dab(x, y, random(leafCols), random(16, 34), random(55, 125), random(0.95, 1.45));
      }
    }
    // Blazing afternoon sunlight holes peeking through foliage
    for (let i = 0; i < 110; i++) {
      dab(random(0, 1200), random(0, 265), random(["#fff6be", "#f5db6e", "#dff2fa"]), random(10, 22), random(-25, 25), 1.0);
    }

    // 4. DAPPLED COOL SHADE & GOLDEN SUNLIT ROADSIDE GROUND
    for (let i = 0; i < 720; i++) {
      const x = random(-10, 1210), y = random(465, 1210);
      const inShade = noise(x * 0.0055, y * 0.0055) > 0.44;
      const c = inShade
        ? random(["#546b84", "#687f98", "#465a75", "#7a7294", "#5c8084", "#8a9cb0"])
        : random(["#e8c87a", "#f2dc94", "#d6b478", "#f6e8b8", "#c8a472"]);
      dab(x, y, c, random(18, 42), random(-10, 10), random(0.9, 1.4));
    }

    // 5. MIDGROUND RIGHT: PAKCIK'S MOTORBIKE & GLEAMING STAINLESS ICE-CREAM BOX!
    // Deep shadow beneath parked motorbike
    for (let i = 0; i < 120; i++) {
      dab(random(730, 1140), random(755, 835), random(["#243044", "#32425c", "#1d283a"]), random(18, 36), random(-8, 8), 1.25);
    }
    // Motorbike dark spoke rear tire & front tire glimpse
    for (let i = 0; i < 170; i++) {
      const a = random(360) * Math.PI / 180;
      const r = random(38, 84);
      dab(985 + Math.cos(a) * r, 728 + Math.sin(a) * r, random(["#1f2838", "#34425a", "#141a26", "#647894"]), random(10, 22), random(0, 180), 1.15);
    }
    // Classic glossy crimson Malaysian kapchai motorbike body & seat!
    for (let i = 0; i < 190; i++) {
      dab(random(735, 1135), random(612, 698), random(["#c92d38", "#e0484e", "#941e2a", "#f28274", "#2a3448"]), random(14, 28), random(-18, 18), 1.2);
    }

    // ICONIC GLEAMING INSULATED STAINLESS-STEEL ICE-CREAM BOX (x: 724..1084, y: 356..620)!
    for (let i = 0; i < 480; i++) {
      const x = random(726, 1082), y = random(358, 618);
      let c;
      if (y < 412) {
        // Gleaming sunlit top lid!
        c = random(["#ffffff", "#f4f8fc", "#c8e0f0", "#fff4bc", "#9cc0da"]);
      } else if (x > 978) {
        // Cool cobalt-steel shaded right side of box!
        c = random(["#436080", "#587898", "#344e6c", "#6c84a4"]);
      } else {
        // Brushed metallic front steel panel catching sky blue & warm sun!
        c = random(["#b8ccd8", "#d8e6f0", "#8aa4bc", "#eef5fa", "#7490aa"]);
      }
      dab(x, y, c, random(14, 28), y < 412 ? random(-8, 8) : random(78, 102), random(0.95, 1.35));
    }

    // Vivid Malaysian Flavor Sticker Chart patched onto the stainless box!
    const chartCols = ["#e84c7c", "#34b888", "#f4c830", "#7c48a6", "#f07228", "#ffffff"];
    for (let i = 0; i < 155; i++) {
      dab(random(762, 945), random(455, 578), random(chartCols), random(10, 20), random(-12, 12), 1.15);
    }
    // Gleaming golden brass handbell glint hanging near the motorbike rack!
    for (let i = 0; i < 65; i++) {
      dab(710 + random(-24, 24), 584 + random(-26, 26), random(["#f4c428", "#ffea78", "#d48c18", "#ffffff"]), random(9, 18), random(60, 120), 1.15);
    }

    // 6. HERO FOREGROUND CENTER-LEFT: FOLDED MARBLED PASTEL RAINBOW BREAD (ROTI AISKRIM PELANGI)!
    const bx = 468, by = 780;

    // Deep cool violet-blue cast shadow beneath the hero folded bread so it POPS OFF THE CANVAS!
    for (let i = 0; i < 180; i++) {
      const a = random(360) * Math.PI / 180, r = Math.sqrt(random(1));
      dab(bx + 24 + Math.cos(a) * 285 * r, by + 175 + Math.sin(a) * 145 * r,
        random(["#364462", "#4a5678", "#2b3650", "#5a5478"]), random(18, 38), random(-12, 12), 1.25);
    }

    // Crisp creamy white wax-paper V-wrapper cradling the lower half of the folded bread!
    for (let i = 0; i < 420; i++) {
      const t = random(0, 1);
      const y = lerp(752, 1145, t);
      const halfSpan = lerp(262, 128, t);
      const x = bx + random(-halfSpan, halfSpan);
      const c = x > bx + 45
        ? random(["#c8d8e6", "#b0c4d6", "#e6eef4", "#d4d0dc"])
        : random(["#ffffff", "#fffdf2", "#f6eed8", "#fff6dc"]);
      dab(x, y, c, random(16, 36), random(68, 112), random(1.0, 1.45));
    }

    // SCULPTURAL THICK FOLDED SQUARE RAINBOW BREAD SLICE (Unmistakable thick U-fold cradling the scoops!)
    const breadPink = ["#ec5688", "#f682a8", "#d63c72", "#faa6c2"];
    const breadMint = ["#36b88a", "#62d4aa", "#22966e", "#98e8ca"];
    const breadLemon = ["#f5c636", "#fae078", "#e8b020", "#fff2a8"];
    const breadCream = ["#fffaf0", "#f8eed6", "#ffeec6"];
    const crustCols = ["#b86822", "#9a5018", "#d68a38", "#7d3e12", "#e8a854"];

    for (let i = 0; i < 1450; i++) {
      // Sculpt thick square-rounded folded slice cheeks rising up left & right around the ice cream!
      const a = random(-32, 212) * Math.PI / 180;
      const rad = random(0.42, 1.0);
      const x = bx + Math.cos(a) * 278 * rad + random(-12, 12);
      const y = by + Math.sin(a) * 246 * rad + random(-12, 12);

      // Hollow center cradle holds the two big frosty ice-cream scoops!
      if (inEllipse(x, y, bx, by - 102, 146, 116)) continue;

      const distOut = Math.hypot((x - bx) / 278, (y - by) / 246);
      let c;
      if (distOut > 0.85) {
        c = random(crustCols); // Rich golden-brown toasted bread crust!
      } else {
        // Bold swirling marbled Malaysian rainbow bread crumb (vivid pink, pandan mint, lemon & cream!)
        const sw = noise(x * 0.015 + 3, y * 0.015 + 7);
        if (sw < 0.36) c = random(breadPink);
        else if (sw < 0.58) c = random(breadMint);
        else if (sw < 0.78) c = random(breadLemon);
        else c = random(breadCream);
      }
      const tang = Math.atan2(y - by, x - bx) * 180 / Math.PI + 90;
      dab(x, y, c, random(12, 26), tang + random(-22, 22), random(1.0, 1.48));
    }

    // 7. TWO LUSH, HIGH-CONTRAST FROSTY SCOOPS OF SWEETCORN GOLD & PURPLE YAM ICE CREAM!
    // Left Hero Scoop: Golden Sweetcorn (Jagung) Ice Cream!
    for (let i = 0; i < 520; i++) {
      const a = random(360) * Math.PI / 180, r = Math.sqrt(random(1));
      const x = bx - 72 + Math.cos(a) * 124 * r;
      const y = by - 150 + Math.sin(a) * 108 * r;
      let c;
      if (y < by - 196 && x < bx - 48) c = random(["#ffffff", "#fffbe0", "#fae888"]);
      else if (y > by - 95) c = random(["#cc8818", "#dfa024", "#b87414"]); // Warm shaded underside!
      else c = random(["#f5c42a", "#fae068", "#ebb01e", "#fff2a6", "#f2b824"]);
      dab(x, y, c, random(11, 24), random(-35, 35), random(1.0, 1.45));
    }

    // Right Hero Scoop: Deep Velvety Purple Yam (Keladi) Ice Cream!
    for (let i = 0; i < 540; i++) {
      const a = random(360) * Math.PI / 180, r = Math.sqrt(random(1));
      const x = bx + 82 + Math.cos(a) * 130 * r;
      const y = by - 164 + Math.sin(a) * 114 * r;
      let c;
      if (y < by - 212 && x < bx + 115) c = random(["#f0e2fc", "#ffffff", "#d2aef0"]);
      else if (y > by - 102) c = random(["#4d2270", "#5f3085", "#3c1a5c"]); // Deep sculptural shadow!
      else c = random(["#7e4aa6", "#9a66c4", "#683690", "#b888dc", "#a46ec6"]);
      dab(x, y, c, random(11, 24), random(-35, 35), random(1.0, 1.45));
    }

    // Sweet creamy melting drips trickling down across the rainbow bread fold!
    const drips = [
      [bx - 88, by - 60, 92, "#f5c42a", "#fff4b0"],
      [bx - 8, by - 52, 118, "#8c54b4", "#e4cdf8"],
      [bx + 76, by - 64, 98, "#723c9c", "#c8a0e6"]
    ];
    for (const [dx, dy, dLen, c1, c2] of drips) {
      for (let k = 0; k < 32; k++) {
        const t = k / 32;
        dab(dx + random(-9, 9), dy + t * dLen, k % 3 === 0 ? c2 : c1, random(10, 20), random(76, 104), 1.15);
      }
    }

    // 8. LUMINOUS WATERCOLOUR GLAZES & SPARKLING SUN-DAPPLE WAVE FLOW-LINES!
    washBlob(bx - 70, by - 150, 145, "#f5c42a", 30);
    washBlob(bx + 82, by - 162, 155, "#7e4aa6", 28);
    washBlob(bx - 150, by + 40, 160, "#ec5688", 28);
    washBlob(bx + 150, by + 35, 160, "#36b88a", 28);
    washBlob(895, 480, 190, "#8eb4d4", 24);

    brush.field("waves");
    for (let i = 0; i < 180; i++) {
      const x = random(40, 1160), y = random(60, 1140);
      brush.set("oilDab", random(["#ffffff", "#fff8c8", "#ffe4ee", "#dcfaee"]), random(0.55, 0.9));
      brush.flowLine(x, y, random(10, 24), random(360));
    }
    brush.noField();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
