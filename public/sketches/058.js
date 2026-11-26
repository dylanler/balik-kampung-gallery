// Scene 058: 4 PM Pisang Goreng & Keropok Lekor (Pisang Goreng & Keropok Lekor Petang)
// Style: Speckled Washi Reduction Woodcut (ref 013)
(function () {
  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function wobbleLine(x1, y1, x2, y2, segs, amp, col, wt, tip = "2H") {
    brush.noFill();
    brush.noWash();
    brush.set(tip, col, wt);
    const pts = [];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const off = Math.sin(t * 9 + x1 * 0.04 + y2 * 0.03) * amp + (noise(t * 4, x1 * 0.015) - 0.5) * amp;
      pts.push([lerp(x1, x2, t) + (-dy / len) * off, lerp(y1, y2, t) + (dx / len) * off]);
    }
    brush.spline(pts, 0.55);
  }

  function handCutPoly(pts, jitterAmt = 8) {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      out.push(a);
      for (let s = 1; s < 3; s++) {
        const t = s / 3;
        out.push([
          lerp(a[0], b[0], t) + (noise(i * 5 + s, 2.3) - 0.5) * jitterAmt,
          lerp(a[1], b[1], t) + (noise(i * 5 + s, 8.7) - 0.5) * jitterAmt
        ]);
      }
    }
    return out;
  }

  // Solid woodblock ink impression combining opaque flat woodblock press + subtle organic watercolor edge!
  function woodblock(pts, col, strokeCol, alpha = 235, curv = 0.25) {
    brush.noFill();
    brush.noHatch();
    brush.noStroke();
    brush.wash(col, alpha);
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(true);
    brush.noWash();

    // Soft ink-press bleed halo
    brush.fill(col, 95);
    brush.fillBleed(0.08, "out");
    brush.fillTexture(0.65, 0.45);
    if (strokeCol) brush.set("2B", strokeCol, 1.45);
    else brush.noStroke();
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(true);
    brush.noFill();
    brush.noStroke();
  }

  function drawBananaFrond(bx, by, dir, sc) {
    // Classic Malaysian kampung broad banana leaf frond with carved natural wind-splits!
    push();
    translate(bx, by);
    scale(dir * sc, sc);
    const leaf = [
      [0, 12], [58, -42], [148, -68], [248, -46], [312, 8],
      [252, 46], [164, 58], [62, 42]
    ];
    woodblock(leaf, "#467542", "#244222", 225, 0.35);
    // Warm sunlit upper leaf edge
    brush.noStroke();
    brush.wash("#6A9C58", 165);
    brush.beginShape(0.35);
    brush.vertex(16, 4); brush.vertex(85, -36); brush.vertex(220, -40); brush.vertex(286, 4); brush.vertex(145, 6);
    brush.endShape(true);
    brush.noWash();
    // Carved pale midrib & parallel diagonal veins
    wobbleLine(0, 10, 298, 6, 12, 2.5, "#F1EAD9", 1.15, "HB");
    for (let x = 56; x <= 245; x += 34) {
      wobbleLine(x, 6, x + 28, -42, 4, 1.5, "#264424", 0.85, "2H");
      wobbleLine(x, 8, x + 24, 46, 4, 1.5, "#264424", 0.85, "2H");
    }
    pop();
  }

  function drawPisangFritter(cx, cy, ang, len, wid) {
    // Unmistakable fanned, golden crispy Malaysian Pisang Goreng banana fritter with lacy batter crunch!
    push();
    translate(cx, cy);
    rotate(ang);
    // Irregular lacy crispy fried batter silhouette!
    const pts = [];
    for (let i = 0; i < 18; i++) {
      const a = i * 20;
      const crunch = 1 + 0.14 * sin(a * 5) + random(-0.06, 0.08);
      pts.push([cos(a) * len * 0.52 * crunch, sin(a) * wid * 0.54 * crunch]);
    }
    woodblock(pts, "#E69524", "#542C10", 242, 0.32);

    // Bright sunlit golden crispy crown
    brush.noStroke();
    brush.wash("#F7CE5B", 230);
    brush.beginShape(0.4);
    brush.vertex(-len * 0.36, -wid * 0.28);
    brush.vertex(len * 0.26, -wid * 0.34);
    brush.vertex(len * 0.38, wid * 0.04);
    brush.vertex(-len * 0.32, wid * 0.08);
    brush.endShape(true);
    brush.noWash();

    // Splayed ripe banana center ribs + carved cream lacy crunch beads!
    brush.set("HB", "#FFF4D0", 1.25);
    brush.spline([[-len * 0.34, -wid * 0.12], [0, -wid * 0.24], [len * 0.32, -wid * 0.1]], 0.5);
    brush.set("2B", "#6E3814", 1.1);
    brush.spline([[-len * 0.36, wid * 0.14], [0, wid * 0.26], [len * 0.36, wid * 0.12]], 0.5);
    brush.noStroke();
    for (let i = 0; i < 9; i++) {
      brush.wash(random(["#FFF6D8", "#B86016"]), 230);
      brush.circle(random(-len * 0.4, len * 0.4), random(-wid * 0.36, wid * 0.36), random(2.4, 5.4), 0.3);
    }
    brush.noWash();
    pop();
  }

  function drawKeropokStick(cx, cy, ang, len, wid) {
    push();
    translate(cx, cy);
    rotate(ang);
    const pts = [
      [-len * 0.5, -wid * 0.5], [len * 0.44, -wid * 0.48], [len * 0.52, 0],
      [len * 0.44, wid * 0.48], [-len * 0.5, wid * 0.5], [-len * 0.56, 0]
    ];
    woodblock(pts, "#6B4226", "#2C180C", 242, 0.25);
    brush.noStroke();
    brush.wash("#8F5B36", 215);
    brush.beginShape(0.2);
    brush.vertex(-len * 0.44, -wid * 0.38); brush.vertex(len * 0.36, -wid * 0.36);
    brush.vertex(len * 0.32, -wid * 0.04); brush.vertex(-len * 0.42, -wid * 0.06);
    brush.endShape(true);
    // Pale cream-tan diagonal cut end revealing savory Terengganu fish-cracker core!
    brush.wash("#EBDBB2", 248);
    brush.circle(len * 0.44, 0, wid * 0.46, 0.15);
    brush.noWash();
    brush.set("2B", "#362012", 1.1);
    brush.circle(len * 0.44, 0, wid * 0.46, 0.15);
    brush.set("2H", "#F1EAD9", 0.8);
    brush.line(-len * 0.32, -wid * 0.2, len * 0.2, -wid * 0.2);
    pop();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(58130);
    noiseSeed(58130);

    const WASHI = "#F1EAD9";
    background(WASHI);

    // 1. SPECKLED FIBROUS WASHI PAPER MARGIN (REF 013)
    brush.noStroke();
    for (let i = 0; i < 250; i++) {
      brush.wash(random() < 0.5 ? "#E4DBC7" : "#D8CFB8", random(58, 135));
      brush.circle(random(0, 1200), random(0, 1200), random(0.8, 2.5), 0.45);
    }
    brush.noWash();
    for (let i = 0; i < 36; i++) {
      brush.set("spray", "#D9CEB4", random(0.35, 0.85));
      const sx = random(40, 1160), sy = random(40, 1160);
      brush.line(sx, sy, sx + random(15, 45), sy + random(-8, 8));
    }

    // 2. WARM 4:30 PM GOLDEN-HOUR SKY BLOCK + TROPICAL BANANA FRONDS + ZINC EAVE
    const skyBlock = handCutPoly([[82, 92], [1118, 96], [1112, 468], [88, 470]], 10);
    woodblock(skyBlock, "#EAB85E", "#8A6028", 220, 0.18);
    // Glowing 4:30 PM late-afternoon sun disc hanging warm above the kampung trees
    brush.noStroke();
    brush.wash("#FFF0BA", 225);
    brush.circle(598, 338, 66, 0.14);
    brush.noWash();
    for (let y = 135; y < 452; y += 36) wobbleLine(104, y, 1094, y + random(-7, 7), 22, 4, "#CC9236", 0.65);

    // Hand-cut wooden stall support posts flanking the roadside counter
    woodblock([[106, 204], [148, 204], [146, 472], [104, 472]], "#5A3820", "#2A180E", 238, 0.1);
    woodblock([[1052, 198], [1094, 198], [1096, 470], [1054, 470]], "#5A3820", "#2A180E", 238, 0.1);

    // Classic Malaysian banana fronds & kampung foliage framing the sunny 4 PM sky!
    drawBananaFrond(86, 385, 1, 1.08);
    drawBananaFrond(112, 275, 1, 0.85);
    drawBananaFrond(1114, 378, -1, 1.12);
    drawBananaFrond(1088, 268, -1, 0.88);

    // Rustic corrugated zinc roadside stall roof eave cutting boldly across the top!
    const zincRoof = handCutPoly([[76, 84], [1124, 86], [1118, 206], [82, 224]], 8);
    woodblock(zincRoof, "#56646E", "#283238", 242, 0.12);
    for (let x = 112; x < 1096; x += 32) {
      wobbleLine(x, 94, x - 6, 212, 8, 2, "#2E3840", 1.2, "2B");
      wobbleLine(x + 12, 96, x + 6, 210, 8, 2, "#8EA2AE", 0.8, "2H");
    }

    // 3. WARM RICH WOODEN ROADSIDE STALL COUNTER BLOCK (DEEP TOASTED UMBER WOODCUT!)
    const tableBlock = handCutPoly([[84, 462], [1116, 460], [1112, 1106], [88, 1108]], 10);
    woodblock(tableBlock, "#A87B51", "#472C18", 232, 0.15);
    // Rich hand-carved woodgrain grooves running across the counter planks!
    for (let y = 492; y < 1092; y += 38) {
      wobbleLine(104, y, 1096, y + random(-9, 9), 24, 4.5, "#6E4828", 0.78);
      if (y % 76 === 0) wobbleLine(104, y + 8, 1096, y + 6, 24, 3.5, "#D9B382", 0.55);
    }

    // Authentic subtle pale ink-skip woodcut patches (ref 013 signature!)
    brush.noStroke();
    for (let i = 0; i < 16; i++) {
      brush.wash(WASHI, random(42, 72));
      brush.circle(random(120, 1070), random(160, 1050), random(12, 32), 0.72);
    }
    brush.noWash();

    // 4. HERO LOWER-LEFT: MASSIVE BLACKENED CAST-IRON KUALI WITH SHIMMERING LIQUID-GOLD OIL!
    const KX = 406;
    const KY = 795;
    const KR = 290;

    // Deep cast shadow under heavy iron wok
    brush.noStroke();
    brush.wash("#3E2614", 130);
    brush.circle(KX + 14, KY + 18, KR + 22, 0.16);
    brush.noWash();

    // Bold velvety blackened cast-iron kuali rim + twin iron ear handles!
    const kualiOuter = Array.from({ length: 24 }, (_, i) => [
      KX + cos(i * 15) * (KR + 24) + random(-3, 3),
      KY + sin(i * 15) * (KR * 0.87 + 20) + random(-3, 3)
    ]);
    woodblock(kualiOuter, "#242224", "#101012", 252, 0.42);
    // Carved woodcut metallic sheen arc on upper-left iron rim
    brush.set("2H", "#8A888C", 1.1);
    brush.arc(KX, KY, KR + 8, 195, 290);
    // Twin forged ear handles
    woodblock([[KX - KR - 52, KY - 38], [KX - KR - 12, KY - 44], [KX - KR - 12, KY + 44], [KX - KR - 52, KY + 38]], "#1E1C1E", "#0C0C0E", 252, 0.25);
    woodblock([[KX + KR + 12, KY - 44], [KX + KR + 52, KY - 38], [KX + KR + 52, KY + 38], [KX + KR + 12, KY + 44]], "#1E1C1E", "#0C0C0E", 252, 0.25);

    // Shimmering hot golden frying oil inside the blackened kuali!
    const oilPoly = Array.from({ length: 24 }, (_, i) => [KX + cos(i * 15) * (KR - 14), KY + sin(i * 15) * (KR * 0.85 - 14)]);
    woodblock(oilPoly, "#D4841E", "#5C320E", 242, 0.45);
    brush.noStroke();
    brush.wash("#F2BC44", 215);
    brush.beginShape(0.45);
    for (const p of oilPoly) brush.vertex(lerp(KX, p[0], 0.82), lerp(KY, p[1], 0.82));
    brush.endShape(true);
    brush.noWash();

    // Concentric HB flow-line oil ripples & crisp sizzling foam bubbles
    brush.noFill();
    brush.set("HB", "#8C4C14", 1.15);
    for (let r = 84; r <= 238; r += 36) {
      const a0 = random(0, 60);
      const pts = Array.from({ length: 16 }, (_, k) => [KX + cos(a0 + k * 14) * r, KY + sin(a0 + k * 14) * r * 0.83]);
      brush.spline(pts, 0.55);
    }
    brush.noStroke();
    for (let i = 0; i < 48; i++) {
      const a = random(360), r = random(45, KR - 28);
      brush.wash(WASHI, random(185, 248));
      brush.circle(KX + cos(a) * r, KY + sin(a) * r * 0.83, random(3.4, 8.2), 0.35);
    }
    brush.noWash();

    // Two golden fritters sizzling inside the lower hot oil
    drawPisangFritter(KX - 94, KY + 106, 16, 146, 60);
    drawPisangFritter(KX + 84, KY + 122, -18, 138, 56);

    // 5. WIRE-MESH HAWKER SKIMMER LIFTING LACY GOLDEN PISANG GORENG!
    const SX = 468;
    const SY = 602;
    const SR = 172;

    // Long wooden-and-steel skimmer handle sweeping boldly up-left
    brush.noFill();
    brush.set("2B", "#1E1816", 3.6);
    brush.line(SX - SR * 0.78, SY - SR * 0.48, 132, 355);
    woodblock([[112, 334], [234, 408], [218, 436], [98, 362]], "#6E3E20", "#2A160A", 248, 0.12);

    // Wire-mesh scoop shadow & crisp dark wire lattice
    brush.noStroke();
    brush.wash("#3A2414", 105);
    brush.circle(SX + 14, SY + 26, SR, 0.16);
    brush.noWash();

    brush.set("2B", "#262424", 1.35);
    brush.circle(SX, SY, SR, 0.06);
    brush.set("HB", "#383432", 1.1);
    brush.circle(SX, SY, SR * 0.72, 0.06);
    brush.circle(SX, SY, SR * 0.42, 0.06);
    for (let a = 0; a < 180; a += 22.5) {
      brush.line(SX + cos(a) * SR, SY + sin(a) * SR, SX - cos(a) * SR, SY - sin(a) * SR);
    }

    // Heaping golden crispy Pisang Goreng banana fritters cradled right atop the wire skimmer!
    drawPisangFritter(SX - 48, SY - 36, -26, 174, 72);
    drawPisangFritter(SX + 50, SY - 24, 22, 168, 68);
    drawPisangFritter(SX - 20, SY + 44, -8, 178, 74);
    drawPisangFritter(SX + 36, SY + 22, 34, 162, 66);

    // Dripping hot oil beads falling back into the bubbling kuali!
    for (const [dx, dy, dr] of [[SX - 34, SY + 166, 6.5], [SX + 16, SY + 184, 7.8], [SX + 60, SY + 158, 5.8], [SX - 8, SY + 214, 5.2]]) {
      brush.noStroke(); brush.wash("#F7CE5B", 248); brush.circle(dx, dy, dr, 0.18); brush.noWash();
      brush.set("2B", "#6B3814", 0.95); brush.circle(dx, dy, dr, 0.18);
    }

    // 6. RIGHT SIDE: ANGLED DRAINING TRAY OF TOASTED KEROPOK LEKOR STICKS!
    const trayPts = handCutPoly([[716, 426], [1072, 410], [1086, 758], [736, 774]], 8);
    woodblock(trayPts, "#464240", "#1E1C1C", 244, 0.12);
    const paperPts = handCutPoly([[742, 450], [1052, 436], [1062, 736], [756, 748]], 7);
    woodblock(paperPts, "#DEC08A", "#7C5830", 242, 0.18);

    const sticks = [
      [838, 508, -28, 138, 35], [954, 492, 18, 142, 35], [895, 550, -12, 148, 36],
      [818, 592, 24, 140, 35], [968, 578, -32, 144, 35], [886, 636, 14, 152, 36],
      [964, 658, -18, 140, 35], [835, 682, -24, 144, 35], [924, 704, 28, 132, 33]
    ];
    for (const [lx, ly, la, ll, lw] of sticks) drawKeropokStick(lx, ly, la, ll, lw);

    // 7. LOWER-RIGHT FOREGROUND: GLOWING BOWL OF CRIMSON SOS KEROPOK!
    const CX = 895;
    const CY = 928;
    brush.noStroke(); brush.wash("#3A2416", 130); brush.circle(CX + 10, CY + 14, 130, 0.15); brush.noWash();
    woodblock(Array.from({ length: 18 }, (_, i) => [CX + cos(i * 20) * 126, CY + sin(i * 20) * 118]), "#F4ECDA", "#36281E", 250, 0.45);
    woodblock(Array.from({ length: 18 }, (_, i) => [CX + cos(i * 20) * 100, CY + sin(i * 20) * 92]), "#C82D28", "#6E1412", 248, 0.45);
    brush.noStroke();
    brush.wash("#EE604A", 215);
    brush.beginShape(0.45);
    brush.vertex(CX - 62, CY - 34); brush.vertex(CX - 12, CY - 58); brush.vertex(CX + 18, CY - 44); brush.vertex(CX - 42, CY - 14);
    brush.endShape(true);
    for (let i = 0; i < 26; i++) {
      const a = random(360), r = sqrt(random()) * 78;
      brush.wash(random([WASHI, "#F7CE5B"]), 235);
      brush.circle(CX + cos(a) * r, CY + sin(a) * r * 0.9, random(2.4, 5.2), 0.22);
    }
    brush.noWash();
    drawKeropokStick(CX - 78, CY - 74, 42, 136, 35);

    // 8. HAND-CARVED RED CHOP MARK IN LOWER-RIGHT MARGIN (REF 013!)
    brush.noStroke();
    brush.wash("#C82D28", 238);
    brush.rect(1036, 1024, 44, 44);
    brush.noWash();
    brush.set("2B", WASHI, 1.35);
    brush.line(1046, 1034, 1070, 1034);
    brush.line(1058, 1034, 1058, 1058);
    brush.line(1047, 1046, 1069, 1046);
    brush.noStroke();
    brush.wash(WASHI, 145);
    brush.circle(1042, 1058, 3.2, 0.6);
    brush.circle(1072, 1030, 2.8, 0.6);
    brush.noWash();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
