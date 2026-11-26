// Scene 054: Crispy Apam Balik Folded in Half (Apam Balik Panas Rangup)
// Style: Sunbaked Craquelure & Seasoned Brass Relief (ref 027)
(function () {
  const CLAY = ["#D9B378", "#CFA467", "#DFBE85", "#C3955F", "#E1C18C", "#CFAA77"];
  const INK = "#543324";
  const SOOT = "#242228";
  const BONE = "#F3DCA4";
  const AMBER = "#E6A832";
  const CARAMEL = "#9E5B24";
  const CORN = "#F7DF74";
  const FLAME_BLUE = "#2E86DE";
  const FLAME_CYAN = "#74D8FF";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    brush.add("fissure", {
      type: "default", weight: 1.7, scatter: 0.22, sharpness: 0.75,
      grain: 0.76, opacity: 220, spacing: 0.31, pressure: [0.65, 1, 0.65]
    });
    brush.add("scrub", {
      type: "default", weight: 8, scatter: 0.76, sharpness: 0.38,
      grain: 0.89, opacity: 96, spacing: 0.42, pressure: [0.25, 1, 0.16]
    });
    brush.add("dust", {
      type: "spray", weight: 7, scatter: 2.3, opacity: 74,
      spacing: 0.8, pressure: [0.24, 0.9, 0.2]
    });
  }

  function poly(pts, closed = true) {
    brush.beginShape(0);
    for (const q of pts) brush.vertex(q[0], q[1]);
    brush.endShape(closed);
  }

  function solid(pts, col, alpha = 255) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, alpha);
    poly(pts, true);
    brush.noWash();
  }

  function disk(x, y, r, col, alpha = 255) {
    brush.noStroke();
    brush.noFill();
    brush.wash(col, alpha);
    brush.circle(x, y, r, 0.05);
    brush.noWash();
  }

  function strokePath(pts, col, w = 1, tip = "fissure") {
    brush.noFill();
    brush.noWash();
    brush.set(tip, col, w);
    poly(pts, false);
  }

  function clipCell(p, a, b) {
    const nx = b[0] - a[0];
    const ny = b[1] - a[1];
    const mx = (a[0] + b[0]) * 0.5;
    const my = (a[1] + b[1]) * 0.5;
    const side = (q) => (q[0] - mx) * nx + (q[1] - my) * ny;
    const out = [];
    for (let i = 0; i < p.length; i++) {
      const u = p[i];
      const v = p[(i + 1) % p.length];
      const du = side(u);
      const dv = side(v);
      if (du <= 0) out.push(u);
      if ((du < 0 && dv > 0) || (du > 0 && dv < 0)) {
        const t = du / (du - dv);
        out.push([lerp(u[0], v[0], t), lerp(u[1], v[1], t)]);
      }
    }
    return out;
  }

  function drawBlueFlameRing(cx, cy, r) {
    // Luminous cobalt-blue gas burner glow halo beneath the blackened brass pan!
    brush.noStroke();
    brush.fillBleed(0.35, "out");
    brush.fillTexture(0.35, 0.2);
    brush.fill(FLAME_BLUE, 52);
    brush.circle(cx, cy, r * 1.16, 0.12);
    brush.noFill();

    const n = 26;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 360 + random(-4, 4);
      const bx = cx + cos(a) * (r * 0.94);
      const by = cy + sin(a) * (r * 0.94);
      const tx = cx + cos(a) * (r * 1.18 + random(-4, 10));
      const ty = cy + sin(a) * (r * 1.18 + random(-4, 10));
      const px = -sin(a) * 12;
      const py = cos(a) * 12;
      solid([[bx - px, by - py], [tx, ty], [bx + px, by + py]], FLAME_BLUE, 238);
      solid([
        [bx - px * 0.45, by - py * 0.45],
        [lerp(bx, tx, 0.78), lerp(by, ty, 0.78)],
        [bx + px * 0.45, by + py * 0.45]
      ], FLAME_CYAN, 235);
      // Tiny blazing white-blue gas jet core
      solid([
        [bx - px * 0.2, by - py * 0.2],
        [lerp(bx, tx, 0.42), lerp(by, ty, 0.42)],
        [bx + px * 0.2, by + py * 0.2]
      ], "#EBF9FF", 215);
    }
  }

  function drawApamBalikPan(cx, cy, R, hasToppings, isHero) {
    drawBlueFlameRing(cx, cy, R * 0.97);
    disk(cx + 8, cy + 12, R + 12, "#191518", 232);

    // Twin riveted iron loop handles
    const hAng = -40;
    for (const dir of [-1, 1]) {
      const hx = cx + cos(hAng + (dir === 1 ? 0 : 180)) * (R + 18);
      const hy = cy + sin(hAng + (dir === 1 ? 0 : 180)) * (R + 18);
      disk(hx + 4, hy + 5, 22, SOOT, 240);
      brush.noWash();
      brush.set("scrub", "#644834", 1.8);
      brush.circle(hx, hy, 18, 0.08);
      brush.set("fissure", BONE, 0.75);
      brush.circle(hx - 2, hy - 2, 16, 0.06);
    }

    disk(cx, cy, R + 8, SOOT, 255);
    disk(cx, cy, R - 4, "#3A2C24", 255);

    // Seasoned brass rim highlights
    brush.noWash();
    for (let i = 0; i < 28; i++) {
      const a = random(360);
      brush.set("scrub", random(["#8A6238", "#D09E56", "#2A211C"]), random(0.45, 1.15));
      brush.arc(cx, cy, R + random(-4, 4), a, a + random(18, 44));
    }

    const innerR = R * 0.86;
    disk(cx, cy, innerR, CARAMEL, 255);
    disk(cx, cy, innerR * 0.94, AMBER, 248);
    disk(cx, cy, innerR * 0.85, "#EBB848", 232);

    // Dry-brush scrub texture across batter face
    for (let i = 0; i < (isHero ? 165 : 65); i++) {
      const a = random(360);
      const rr = sqrt(random()) * innerR * 0.88;
      const px = cx + cos(a) * rr;
      const py = cy + sin(a) * rr;
      brush.set("scrub", random(["#F5D26B", "#C87E28", "#9E5B24", "#D9A03C"]), random(0.22, 0.75));
      brush.line(px, py, px + random(-18, 18), py + random(-12, 12));
    }

    // VORONOI HONEYCOMB CRAQUELURE BUBBLES (Signature ref 027 craquelure!)
    const sites = [[cx, cy]];
    const ringCount = isHero ? 5 : 3;
    for (let ring = 1; ring <= ringCount; ring++) {
      const rr = (ring / (ringCount + 0.3)) * innerR * 0.86;
      const cnt = ring * 7;
      for (let k = 0; k < cnt; k++) {
        const a = (k / cnt) * 360 + ring * 17 + random(-9, 9);
        sites.push([cx + cos(a) * (rr + random(-8, 8)), cy + sin(a) * (rr + random(-8, 8))]);
      }
    }
    const bound = Array.from({ length: 16 }, (_, k) => [cx + cos(k * 22.5) * innerR * 0.88, cy + sin(k * 22.5) * innerR * 0.88]);

    for (const s of sites) {
      let cell = bound.slice();
      for (const t of sites) if (t !== s && cell.length > 2) cell = clipCell(cell, s, t);
      if (cell.length < 3) continue;
      solid(cell, random(["#E8AF38", "#D99628", "#F0C454", "#C98224"]), random(68, 148));
      strokePath([...cell, cell[0]], INK, isHero ? random(0.6, 1.15) : 0.62, "fissure");
      strokePath(cell.slice(0, 3).map((q) => [q[0] + 1.5, q[1] + 1.8]), BONE, 0.55, "fissure");
      if (random() < 0.78) disk(s[0], s[1], random(2.2, isHero ? 4.8 : 3.2), "#6E3B1B", 195);
    }

    // Crispy caramelized lacy edge cracks
    for (let a = 0; a < 360; a += 12) {
      const p1 = [cx + cos(a) * innerR, cy + sin(a) * innerR];
      const p2 = [cx + cos(a + random(-5, 5)) * (innerR * 0.84), cy + sin(a + random(-5, 5)) * (innerR * 0.84)];
      strokePath([p1, p2], "#4A2714", random(0.8, 1.45), "fissure");
    }

    // HEAPED CRUSHED ROASTED PEANUTS, SWEETCORN KERNELS & MELTED BUTTER
    if (hasToppings) {
      const nutCount = isHero ? 155 : 60;
      for (let i = 0; i < nutCount; i++) {
        const a = random(360);
        const rr = sqrt(random()) * innerR * 0.72;
        const nx = cx + cos(a) * rr;
        const ny = cy + sin(a) * rr;
        const s = random(3.2, isHero ? 7.8 : 5.2);
        solid([
          [nx - s, ny - s * 0.5], [nx + s * 0.4, ny - s * 0.8],
          [nx + s, ny + s * 0.4], [nx - s * 0.5, ny + s * 0.8]
        ], random(["#C88E4A", "#A86D32", "#E2B16E", "#7C4A1E"]), 245);
      }

      const cornCount = isHero ? 78 : 30;
      for (let i = 0; i < cornCount; i++) {
        const t = random(-0.65, 0.65);
        const off = random(-innerR * 0.36, innerR * 0.36);
        const kx = cx + t * innerR * 0.78 + off * 0.5;
        const ky = cy + t * innerR * 0.42 - off * 0.6;
        if (dist(kx, ky, cx, cy) > innerR * 0.74) continue;
        const kr = random(5.4, isHero ? 9.8 : 6.6);
        disk(kx + 1.5, ky + 2, kr, "#8A5414", 205);
        disk(kx, ky, kr, random([CORN, "#F5CB3C", "#FFE88A"]), 255);
        disk(kx - kr * 0.28, ky - kr * 0.28, kr * 0.32, "#FFFDF2", 242);
      }

      for (let i = 0; i < (isHero ? 44 : 18); i++) {
        const a = random(360);
        const rr = sqrt(random()) * innerR * 0.65;
        brush.set("dust", random(["#FFF8DE", "#F7DF74", "#C88E4A"]), random(0.45, 1.15));
        brush.line(cx + cos(a) * rr, cy + sin(a) * rr, cx + cos(a) * rr + random(6, 18), cy + sin(a) * rr + random(-4, 6));
      }
    }
  }

  function drawFoldedHalfMoon(cx, cy, R, angDeg) {
    push();
    translate(cx, cy);
    rotate(angDeg);

    // Crinkled warm greaseproof wrapping paper underneath
    const paper = [[-R * 1.18, -R * 0.52], [R * 1.18, -R * 0.66], [R * 1.24, R * 0.92], [-1.08 * R, R * 1.02]];
    solid(paper.map((q) => [q[0] + 8, q[1] + 10]), "#422A1B", 155);
    solid(paper, "#CAA068", 252);
    strokePath([[-R * 1.1, -R * 0.1], [R * 1.15, R * 0.22]], "#8F6336", 0.9, "fissure");
    strokePath([[-R * 0.2, -R * 0.56], [R * 0.3, R * 0.94]], "#E8C48E", 0.85, "fissure");
    strokePath([...paper, paper[0]], INK, 1.05, "fissure");

    const halfPts = [];
    for (let a = 0; a <= 180; a += 8) halfPts.push([cos(a) * R, sin(a) * R * 0.94]);
    solid(halfPts.map((q) => [q[0] + 7, q[1] + 11]), "#2A1A12", 215);

    // Generous oozing filling bursting along the open straight fold (sweetcorn, peanuts, melted butter!)
    solid([[-R * 0.96, -22], [R * 0.96, -22], [R * 0.98, 22], [-R * 0.98, 22]], "#E8B432", 255);
    for (let x = -R * 0.88; x <= R * 0.88; x += 14) {
      disk(x + random(-4, 4), random(-16, 4), random(6.5, 11.5), random([CORN, "#F5CB3C", "#C88E4A", "#9E5B24"]), 255);
      if (random() < 0.45) disk(x - 2, random(-14, 2), 3, "#FFFDF0", 230);
    }

    // Crisp caramelized half-moon outer crust
    solid(halfPts, "#A85E1E", 255);
    const innerHalf = [];
    for (let a = 6; a <= 174; a += 8) innerHalf.push([cos(a) * R * 0.91, sin(a) * R * 0.85]);
    solid(innerHalf, "#DF9A2B", 248);
    // Warm sunlit toasted golden crown
    const glowHalf = [];
    for (let a = 18; a <= 162; a += 12) glowHalf.push([cos(a) * R * 0.72, sin(a) * R * 0.62]);
    solid(glowHalf, "#F2C04B", 205);

    // Delicate toasted craquelure & crispy blister speckles (warm umber, never harsh black!)
    for (let i = 0; i < 72; i++) {
      const a = random(14, 166);
      const rr = sqrt(random()) * R * 0.84;
      const px = cos(a) * rr;
      const py = sin(a) * rr * 0.86;
      brush.set("scrub", random(["#8A4518", "#F4C95D", "#783B18"]), random(0.3, 0.95));
      brush.line(px, py, px + random(-22, 22), py + random(-10, 14));
    }
    for (let i = 0; i < 12; i++) {
      const sx = lerp(-R * 0.78, R * 0.78, i / 11);
      const ex = sx + random(-22, 22);
      const ey = random(35, R * 0.52);
      strokePath([[sx, 6], [(sx + ex) * 0.5 + random(-6, 6), ey * 0.5], [ex, ey]], "#7C451C", random(0.45, 0.82), "fissure");
    }
    // Delicate crispy rim seam & warm bone highlight
    strokePath(halfPts, "#4A2714", 1.35, "fissure");
    strokePath([[-R, 0], [R, 0]], "#5E3216", 1.4, "fissure");
    strokePath([[-R * 0.9, 6], [R * 0.9, 6]], BONE, 0.9, "fissure");
    pop();
  }

  function drawCondimentBowl(cx, cy, R, fillCol, speckCols, isCorn) {
    // Gleaming stainless-steel roadside hawker condiment bowl with tiny metal spoon!
    disk(cx + 8, cy + 10, R + 12, "#382618", 185);
    disk(cx, cy, R + 10, "#6E6A66", 255);
    disk(cx - 2, cy - 2, R + 6, "#C4C0B8", 255);
    disk(cx, cy, R - 4, fillCol, 255);

    for (let i = 0; i < 72; i++) {
      const a = random(360);
      const r = sqrt(random()) * (R - 18);
      const px = cx + cos(a) * r;
      const py = cy + sin(a) * r;
      disk(px, py, random(4.5, isCorn ? 9.5 : 8.5), random(speckCols), 248);
      if (isCorn && random() < 0.45) disk(px - 2, py - 2, 2.5, "#FFFDF0", 230);
    }

    // Tiny metal serving spoon resting across bowl edge
    push();
    translate(cx + R * 0.42, cy - R * 0.48);
    rotate(-32);
    solid([[-12, -26], [12, -26], [8, 22], [-8, 22]], "#A6A29C", 255);
    solid([[-5, 20], [5, 20], [7, 88], [-7, 88]], "#8C8882", 255);
    solid([[-3, 24], [1, 24], [2, 82], [-2, 82]], "#EAE6DC", 230);
    strokePath([[-5, 20], [5, 20], [7, 88], [-7, 88], [-5, 20]], SOOT, 0.9, "fissure");
    pop();

    brush.noWash();
    brush.set("fissure", "#2C2420", 1.4);
    brush.circle(cx, cy, R + 10, 0.04);
    brush.set("fissure", "#EFEBE0", 0.9);
    brush.arc(cx, cy, R + 5, 195, 315);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(54270);
    noiseSeed(54270);
    background("#D9B378");

    brush.noStroke();
    brush.wash("#D9B378", 255);
    brush.rect(-10, -10, 1220, 1220);
    brush.noWash();

    // Rich weathered wooden plank tabletop grain & warm sunbaked craquelure on right half!
    brush.fillTexture(0.85, 0.25);
    brush.fillBleed(0.18, "in");
    for (let i = 0; i < 28; i++) {
      const x = random(350, 1220);
      const y = random(-40, 1220);
      const rx = random(75, 220);
      const ry = random(45, 130);
      const pts = Array.from({ length: 10 }, (_, k) => [x + cos(k * 36) * rx * random(0.8, 1.15), y + sin(k * 36) * ry * random(0.8, 1.15)]);
      brush.fill(random(CLAY), random(45, 108));
      poly(pts, true);
      brush.noFill();
    }
    // Weathered wooden stall counter plank seams & warm craquelure lines
    for (let x = 520; x < 1180; x += 135) {
      strokePath([[x, -10], [x - 45, 600], [x - 90, 1210]], "#9A7044", 0.85, "fissure");
      strokePath([[x + 3, -10], [x - 42, 600], [x - 87, 1210]], BONE, 0.55, "fissure");
    }

    // Seasoned iron stove deck on left with beveled brass edge trim!
    solid([[0, 0], [872, 0], [412, 1200], [0, 1200]], "#262122", 250);
    solid([[866, 0], [906, 0], [446, 1200], [406, 1200]], "#5E432E", 242);
    strokePath([[868, 0], [408, 1200]], "#1A1516", 1.6, "fissure");
    strokePath([[904, 0], [444, 1200]], "#E4BB7E", 1.1, "scrub");

    // Tactile dry-brush tooth across both stove and counter
    for (let i = 0; i < 360; i++) {
      const x = random(1200);
      const y = random(1200);
      const darkSide = x < lerp(872, 412, y / 1200);
      brush.set("scrub", darkSide ? random(["#3E3434", "#1B181C", "#644834"]) : random(["#F0CF99", "#A7754B", "#C48E54"]), random(0.18, 0.52));
      brush.line(x, y, x + random(14, 52), y + random(-6, 6));
    }

    // Stainless condiment bowls (Crushed Roasted Peanuts + Golden Sweetcorn)
    drawCondimentBowl(1018, 184, 118, "#C88E4A", ["#9E622A", "#E8BE7A", "#C48442", "#7C4A1E"], false);
    drawCondimentBowl(1082, 456, 102, "#E8B430", [CORN, "#F2C02E", "#FFF1A6", "#D99A22"], true);

    // Diagonal row of blackened-brass Apam Balik pans sizzling over blue gas jets!
    drawApamBalikPan(175, 186, 152, false, false);
    drawApamBalikPan(566, 168, 144, true, false);
    drawApamBalikPan(148, 964, 158, false, false);
    // HERO GIANT OPEN HONEYCOMB APAM BALIK PAN (CENTER-LEFT)
    drawApamBalikPan(448, 566, 258, true, true);

    // HERO FOLDED CRISPY HALF-MOON APAM BALIK ON GREASEPROOF PAPER (LOWER-RIGHT)
    drawFoldedHalfMoon(876, 868, 212, -24);

    // Brass-and-steel folding scraper resting beside the folded half-moon
    push();
    translate(682, 1022);
    rotate(-36);
    solid([[-18, -110], [26, -110], [34, 15], [-24, 15]], "#241C1A", 180);
    solid([[-22, -115], [22, -115], [30, 12], [-28, 12]], "#8E8478", 255);
    solid([[-16, -110], [-2, -110], [-4, 10], [-20, 10]], "#EFE8D6", 230);
    solid([[-12, 12], [14, 12], [16, 130], [-14, 130]], "#6E3B20", 255);
    strokePath([[-22, -115], [22, -115], [30, 12], [-28, 12], [-22, -115]], SOOT, 1.3, "fissure");
    strokePath([[-12, 12], [14, 12], [16, 130], [-14, 130], [-12, 12]], SOOT, 1.2, "fissure");
    pop();

    // Golden toasted crumb & spice dust spray uniting the whole composition
    for (let i = 0; i < 105; i++) {
      const x = random(1200);
      const y = random(1200);
      brush.set("dust", random([CORN, AMBER, "#B8783C", "#F0D290"]), random(0.4, 1.25));
      brush.line(x, y, x + random(8, 26), y + random(-5, 8));
    }

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
