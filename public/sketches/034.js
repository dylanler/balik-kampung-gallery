(function () {
  // Scene 034: Beyblade Battles in the Plastic Stadium (Lawan Beyblade di Beranda)
  // Style: Zigzag-Field Electric Spark Nocturne (BA #093 inspired)

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    // Crisp electric spark & hard-edge graphic ink brushes (no muddy charcoal blobs!)
    brush.add("sparkPen", {
      type: "marker",
      weight: 2.2,
      scatter: 0,
      opacity: 255,
      spacing: 0.22,
      pressure: [1.0, 0.72, 0.1],
      markerTip: false,
      noise: 0
    });
    brush.add("hardMarker", {
      type: "marker",
      weight: 3.0,
      scatter: 0,
      opacity: 245,
      spacing: 0.24,
      pressure: [1, 1, 1],
      markerTip: false,
      noise: 0
    });
  }

  function polyWash(pts, col, alpha = 255) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, alpha);
    brush.beginShape(0);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(CLOSE);
    brush.noWash();
  }

  function strokeClosed(pts, tool, col, weight) {
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.set(tool, col, weight);
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      brush.line(a[0], a[1], b[0], b[1]);
    }
  }

  function ellipsePts(cx, cy, rx, ry, steps = 40, rotDeg = 0) {
    const r = rotDeg * Math.PI / 180;
    const ca = Math.cos(r), sa = Math.sin(r);
    const pts = [];
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const lx = Math.cos(a) * rx, ly = Math.sin(a) * ry;
      pts.push([cx + lx * ca - ly * sa, cy + lx * sa + ly * ca]);
    }
    return pts;
  }

  function octagonPts(cx, cy, rx, ry, rotDeg = 22.5) {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (rotDeg + i * 45) * Math.PI / 180;
      pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
    }
    return pts;
  }

  function drawPorchAndSpotlight() {
    polyWash([[0, 0], [1200, 0], [1200, 1200], [0, 1200]], "#060610", 255);
    polyWash([[0, 0], [1200, 0], [1200, 1200], [0, 1200]], "#121528", 190);

    // Caligari-tilted Malaysian terrace mosaic porch tiles
    brush.noFill();
    brush.noWash();
    brush.set("2B", "#262c4a", 0.72);
    for (let i = -2; i <= 11; i++) {
      const xTop = i * 135 - 70;
      brush.line(xTop, 0, xTop - 155, 1200);
    }
    for (let j = 0; j <= 10; j++) {
      const yL = j * 124 - 35;
      brush.line(0, yL, 1200, yL + 88);
    }

    // Malaysian iron terrace front gate silhouette along upper-left
    polyWash([[0, 0], [495, 0], [415, 205], [0, 275]], "#080912", 240);
    brush.set("hardMarker", "#14182a", 1.8);
    for (let gx = 32; gx <= 430; gx += 46) {
      brush.line(gx, 0, gx - 26, 248 - gx * 0.2);
    }
    brush.line(0, 145, 455, 80);

    // Dramatic diagonal Caligari porch-light spotlight wedge slashing from upper-right!
    polyWash([[630, 0], [1200, 0], [1200, 490], [645, 890], [215, 625]], "#283154", 155);
    polyWash([[740, 0], [1155, 0], [1015, 365], [615, 725], [345, 565]], "#3e4d7a", 115);

    // Hard glowing spotlight boundary slashes
    brush.set("sparkPen", "#8ea4d6", 1.2);
    brush.line(630, 0, 220, 620);
    brush.set("sparkPen", "#5b6e9c", 0.9);
    brush.line(658, 0, 250, 638);

    // Expressive fine charcoal cross-hatching in upper-left & right-edge shadow zones
    brush.noStroke();
    brush.hatchStyle("charcoal", "#0e101f", 0.55);
    brush.hatch(7, 52, { rand: 0.22 });
    brush.polygon([[0, 0], [510, 0], [335, 345], [0, 445]]);
    brush.noHatch();
  }

  function drawBeystadium(cx, cy) {
    // Deep angular cast shadow underneath octagonal stadium
    polyWash(octagonPts(cx - 22, cy + 34, 462, 376, 22.5), "#04040a", 240);

    // Outer octagonal cobalt-blue plastic wall
    const outerOct = octagonPts(cx, cy, 448, 365, 22.5);
    polyWash(outerOct, "#153d7d", 255);
    strokeClosed(outerOct, "hardMarker", "#071022", 1.9);

    // Upper cobalt rim bevel catching spotlight!
    const rimTop = octagonPts(cx, cy - 6, 422, 340, 22.5);
    polyWash(rimTop, "#256BC4", 255);
    strokeClosed(rimTop, "sparkPen", "#69b0ff", 0.9);

    // Three unmistakable recessed corner knockout pockets!
    const pockets = [
      [cx - 328, cy - 168, 62, 46, -28],
      [cx + 334, cy - 164, 64, 46, 28],
      [cx - 4, cy + 294, 78, 42, 0]
    ];
    for (const [px, py, rx, ry, rot] of pockets) {
      const pPts = ellipsePts(px, py, rx, ry, 24, rot);
      polyWash(pPts, "#070b18", 255);
      strokeClosed(pPts, "sparkPen", "#5ea4f8", 1.0);
    }

    // Glossy recessed inner dish bowl & concentric tornado ridge rings!
    const bowlOuter = ellipsePts(cx, cy + 4, 362, 288, 48);
    polyWash(bowlOuter, "#1a509c", 255);
    polyWash(ellipsePts(cx + 8, cy - 4, 312, 246, 44), "#2872d4", 240);
    polyWash(ellipsePts(cx, cy + 10, 218, 172, 40), "#194c94", 245);
    polyWash(ellipsePts(cx + 12, cy + 2, 156, 122, 36), "#3285eb", 210);

    // Crisp battle-scuff circular scratch rings etched into the blue plastic dish!
    brush.noFill();
    brush.noWash();
    for (let i = 0; i < 34; i++) {
      const rr = random(95, 325);
      const a0 = random(360);
      const span = random(35, 115);
      brush.set("2B", i % 3 === 0 ? "#a4d4ff" : "#0e2854", random(0.32, 0.62));
      const pts = [];
      for (let k = 0; k <= 10; k++) {
        const a = (a0 + (span * k) / 10) * Math.PI / 180;
        pts.push([cx + Math.cos(a) * rr, cy + 6 + Math.sin(a) * rr * 0.79]);
      }
      brush.spline(pts, 0.35);
    }

    // Zigzag energy ripples racing around the curved stadium wall (crisp fine charcoal!)
    brush.field("zigzag");
    brush.set("charcoal", "#0a1e44", 0.55);
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * 360;
      const sx = cx + Math.cos(a * Math.PI / 180) * 275;
      const sy = cy + Math.sin(a * Math.PI / 180) * 218;
      brush.flowLine(sx, sy, random(85, 165), a + 95);
    }
    brush.noField();

    // Clean inner stadium dish rim highlight
    strokeClosed(bowlOuter, "hardMarker", "#0a1c3d", 1.35);
    // Glossy spotlight crescent glint on upper-right rim
    const glintPts = [];
    for (let a = -68; a <= 12; a += 8) {
      glintPts.push([cx + Math.cos(a * Math.PI / 180) * 364, cy + 4 + Math.sin(a * Math.PI / 180) * 290]);
    }
    brush.set("sparkPen", "#b8e0ff", 1.3);
    brush.spline(glintPts, 0.35);
  }

  // Razor-crisp spinning mechanical Beyblade top!
  function drawSpinningBeyblade(cx, cy, r, primaryCol, accentCol, tiltDeg) {
    // Translucent dark spin-aura under the top
    polyWash(ellipsePts(cx, cy + 12, r * 1.44, r * 1.15, 36), "#080f24", 130);

    // Crisp concentric kinetic velocity blur arcs!
    brush.noFill();
    brush.noWash();
    for (let k = 0; k < 12; k++) {
      const rr = r * (1.06 + k * 0.048);
      const a0 = random(360);
      const pts = [];
      for (let s = 0; s <= 12; s++) {
        const a = (a0 + s * 15) * Math.PI / 180;
        pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.80]);
      }
      brush.set("sparkPen", k % 2 === 0 ? primaryCol : accentCol, random(0.65, 1.25));
      brush.spline(pts, 0.35);
    }

    // Heavy metallic octagonal weight disk underneath
    const diskPts = octagonPts(cx, cy + 10, r * 0.98, r * 0.78, 15);
    polyWash(diskPts, "#b4c0d2", 255);
    polyWash(octagonPts(cx, cy + 12, r * 0.86, r * 0.68, 15), "#7e8ca0", 255);
    strokeClosed(diskPts, "hardMarker", "#101624", 1.1);

    // Sharp 4-wing serrated plastic Attack Ring!
    const blades = [];
    for (let i = 0; i < 20; i++) {
      const a = (tiltDeg + i * 18) * Math.PI / 180;
      const mod = i % 5;
      const rad = mod === 0 ? r * 1.16 : (mod === 1 ? r * 0.96 : (mod === 2 ? r * 0.76 : (mod === 3 ? r * 0.92 : r * 1.04)));
      blades.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad * 0.80]);
    }
    polyWash(blades, primaryCol, 255);
    strokeClosed(blades, "hardMarker", "#090a12", 1.25);

    // Inner metallic lock-ring & Bit-Chip beast emblem center!
    const innerRing = ellipsePts(cx, cy - 2, r * 0.56, r * 0.45, 28);
    polyWash(innerRing, accentCol, 255);
    strokeClosed(innerRing, "hardMarker", "#090a12", 1.0);
    polyWash(ellipsePts(cx, cy - 4, r * 0.32, r * 0.25, 20), "#101628", 255);
    // Stylized lightning beast crest inside bit-chip
    polyWash([
      [cx - 12, cy - 10], [cx + 4, cy - 12], [cx - 2, cy - 3],
      [cx + 12, cy - 4], [cx - 6, cy + 10], [cx, cy]
    ], "#ffffff", 245);
  }

  // BLAZING HIGH-VOLTAGE ZIGZAG FLOW-FIELD SPARK EXPLOSION!
  function drawClashSparks(ix, iy) {
    // Glowing golden impact burst core
    const burst = [];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const r = i % 2 === 0 ? random(76, 128) : random(20, 34);
      burst.push([ix + Math.cos(a) * r, iy + Math.sin(a) * r * 0.88]);
    }
    polyWash(burst, "#F5CA38", 235);
    polyWash(burst.map(([x, y]) => [ix + (x - ix) * 0.52, iy + (y - iy) * 0.52]), "#ffffff", 255);

    // SIGNATURE BA#093 ZIGZAG FLOW-FIELD LIGHTNING STREAKS (crisp razor-sharp electric arcs!)
    brush.noFill();
    brush.noWash();
    brush.field("zigzag");
    for (let i = 0; i < 46; i++) {
      const ang = (i / 46) * 360 + random(-6, 6);
      const col = i % 4 === 0 ? "#ffffff" : (i % 4 === 1 ? "#F5CA38" : (i % 4 === 2 ? "#70f3ff" : "#ff6b35"));
      brush.set("sparkPen", col, random(0.55, 1.35));
      brush.flowLine(ix + random(-14, 14), iy + random(-12, 12), random(140, 390), ang);
    }
    brush.noField();

    // Crisp jagged white-gold clash slash lines (Caligari drama without muddy black smears!)
    brush.set("sparkPen", "#ffffff", 1.85);
    brush.line(ix - 175, iy - 135, ix + 195, iy + 150);
    brush.set("sparkPen", "#F5CA38", 1.35);
    brush.line(ix + 168, iy - 145, ix - 162, iy + 140);
    // Tiny crackling spark diamonds flying across stadium!
    for (let k = 0; k < 22; k++) {
      const a = random(360) * Math.PI / 180, d = random(75, 290);
      const sx = ix + Math.cos(a) * d, sy = iy + Math.sin(a) * d * 0.82;
      polyWash([[sx, sy - 6], [sx + 4, sy], [sx, sy + 6], [sx - 4, sy]],
        k % 2 === 0 ? "#ffffff" : "#F5CA38", 240);
    }
  }

  function drawRipcordLauncher(x, y, rotDeg, col) {
    const r = rotDeg * Math.PI / 180, ca = Math.cos(r), sa = Math.sin(r);
    const P = (lx, ly) => [x + lx * ca - ly * sa, y + lx * sa + ly * ca];

    // Drop shadow
    polyWash([P(-54, -22), P(58, -22), P(68, 12), P(54, 42), P(-48, 42)], "#04040a", 190);
    // Launcher main grip housing
    const housing = [P(-58, -30), P(54, -30), P(68, 0), P(52, 34), P(-50, 34), P(-64, 6)];
    polyWash(housing, col, 255);
    // Molded bevel highlight panel
    polyWash([P(-44, -22), P(44, -22), P(44, -8), P(-44, -8)], "#687a96", 130);
    strokeClosed(housing, "hardMarker", "#080a14", 1.3);

    // Prong clutch circle
    polyWash(ellipsePts(...P(8, 2), 20, 18, 16), "#181e2e", 255);
    brush.set("sparkPen", "#dce6f2", 0.95);
    brush.circle(...P(8, 2), 14, 0);

    // Jagged toothed ripcord extending out with crisp finger pull-ring!
    const cStart = P(56, 2), cEnd = P(248, -10);
    brush.set("hardMarker", "#dce4f0", 1.45);
    brush.line(cStart[0], cStart[1], cEnd[0], cEnd[1]);
    brush.set("sparkPen", "#8e9eb4", 0.85);
    for (let t = 0.08; t <= 0.84; t += 0.06) {
      const a = P(lerp(56, 248, t), lerp(2, -10, t));
      const b = P(lerp(56, 248, t) + 3, lerp(2, -10, t) + 12);
      brush.line(a[0], a[1], b[0], b[1]);
    }
    const ringC = P(268, -12);
    brush.set("hardMarker", "#E6393E", 1.8);
    brush.circle(ringC[0], ringC[1], 19, 0);
  }

  // Unmistakable crouched Malaysian kids' canvas sneakers illuminated by blue arena rim-glow!
  function drawCrouchedSneakers() {
    // Left crouched kid's sneaker
    const shoeL = [[0, 965], [135, 932], [278, 976], [362, 1052], [364, 1118], [262, 1168], [0, 1185]];
    polyWash(shoeL, "#121626", 255);
    // Crisp white rubber midsole & curved canvas toe cap catching the spotlight!
    polyWash([[258, 1038], [358, 1054], [364, 1116], [278, 1152], [244, 1106]], "#cfd8e4", 240);
    polyWash([[0, 1140], [268, 1142], [362, 1094], [364, 1122], [264, 1170], [0, 1186]], "#dfe6f0", 245);
    strokeClosed(shoeL, "hardMarker", "#06070e", 1.4);
    // Crisscrossing bright shoelaces!
    brush.set("sparkPen", "#e8eff8", 1.2);
    brush.line(158, 972, 212, 1016);
    brush.line(196, 988, 250, 1032);
    brush.line(232, 1008, 280, 1046);
    brush.set("sparkPen", "#5ca8ff", 0.9);
    brush.spline([[60, 948], [168, 956], [278, 986], [356, 1054]], 0.35);

    // Right crouched kid's sneaker
    const shoeR = [[1200, 922], [1048, 914], [912, 974], [848, 1054], [858, 1124], [964, 1170], [1200, 1185]];
    polyWash(shoeR, "#121626", 255);
    polyWash([[948, 1032], [852, 1052], [856, 1120], [932, 1154], [962, 1102]], "#cfd8e4", 240);
    polyWash([[1200, 1138], [954, 1142], [854, 1096], [858, 1124], [962, 1170], [1200, 1185]], "#dfe6f0", 245);
    strokeClosed(shoeR, "hardMarker", "#06070e", 1.4);
    brush.set("sparkPen", "#e8eff8", 1.2);
    brush.line(1042, 962, 986, 1006);
    brush.line(1006, 982, 952, 1024);
    brush.line(972, 1004, 924, 1040);
    brush.set("sparkPen", "#5ca8ff", 0.9);
    brush.spline([[1142, 932], [1032, 944], [920, 984], [854, 1052]], 0.35);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(3493);
    noiseSeed(3493);
    background("#060610");
    brush.noField();

    drawPorchAndSpotlight();
    drawBeystadium(600, 608);
    drawRipcordLauncher(165, 345, -24, "#2d3a50");
    drawRipcordLauncher(965, 245, 152, "#E6393E");

    drawSpinningBeyblade(496, 622, 106, "#E6393E", "#F5CA38", -14);
    drawSpinningBeyblade(722, 560, 102, "#3898ff", "#dce4f0", 18);

    drawClashSparks(612, 588);
    drawCrouchedSneakers();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
