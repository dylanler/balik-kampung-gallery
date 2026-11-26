(function () {
  // Scene 066: Supper Under the Five-Foot Way (Makan Malam di Kaki Lima)
  // Style: Piranesian Colonial-Arch Burin Etching (inspired by BrushArena 035)

  const PAPER = "#f2e8d3";
  const DK = "#15120d";
  const MD = "#241f17";
  const LT = "#463e32";

  const VX = 695;
  const VY = 550;

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function proj(u, v, z) {
    const f = 540 / z;
    return [VX + u * f, VY + v * f];
  }

  function upperArcPts(cx, cy, rx, ry, steps = 28) {
    // Explicit upward semicircular arch (from left 180 deg over top 270 deg to right 360 deg)
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const a = 180 + (i / steps) * 180;
      pts.push([cx + cos(a) * rx, cy + sin(a) * ry]);
    }
    return pts;
  }

  function plateTone() {
    brush.noStroke();
    brush.fillBleed(0.7, "out");
    brush.fillTexture(0.55, 0.35);

    // Rich unwiped antique grey-taupe plate tone darkening ceiling vault & outer night street
    brush.fill("#858173", 58);
    brush.rect(36, 36, 1128, 350);
    brush.fill("#5f5b50", 54);
    brush.rect(36, 36, 470, 490);

    // Deep twilight-night street beyond the open right colonnade
    brush.fill("#4d4940", 92);
    brush.rect(865, 180, 298, 760);

    // Subtle ground corner shadow vignetting
    brush.fill("#7d796c", 40);
    brush.rect(36, 980, 1128, 184);
    brush.fill("#4f4b43", 44);
    brush.rect(36, 1065, 380, 99);
    brush.rect(820, 1065, 344, 99);

    brush.noFill();
  }

  function hatchRect(x, y, w, h, gap, ang, col = DK, wt = 0.62) {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.hatchStyle("rotring", col, wt);
    brush.hatch(gap, ang, { rand: 0.08 });
    brush.rect(x, y, w, h);
    brush.noHatch();
  }

  function hatchPoly(pts, gap, ang, col = DK, wt = 0.64) {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.hatchStyle("rotring", col, wt);
    brush.hatch(gap, ang, { rand: 0.08 });
    brush.beginShape(0);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(true);
    brush.noHatch();
  }

  function etchedArchBay(cx, cy, rx, ry, depthOffset, isHero) {
    const steps = isHero ? 36 : 24;

    // 1. Deeply shadowed recessed arch soffit (rich Piranesian velvet crosshatching!)
    const soffitLines = isHero ? 10 : 6;
    for (let s = 0; s <= soffitLines; s++) {
      const f = s / soffitLines;
      const ox = lerp(0, depthOffset.x, f);
      const oy = lerp(0, depthOffset.y, f);
      const rrX = rx * lerp(1, depthOffset.scale, f);
      const rrY = ry * lerp(1, depthOffset.scale, f);
      const pts = upperArcPts(cx + ox, cy + oy, rrX, rrY, steps);
      brush.set(s === 0 ? "pen" : "rotring", DK, s === 0 ? (isHero ? 1.85 : 1.35) : 0.78);
      brush.spline(pts, 0.35);
    }

    // Tight radial soffit crosshatching
    const angStep = isHero ? 4 : 7;
    brush.set("rotring", DK, isHero ? 0.85 : 0.66);
    for (let a = 180; a <= 360; a += angStep) {
      brush.line(
        cx + cos(a) * rx,
        cy + sin(a) * ry,
        cx + depthOffset.x + cos(a) * rx * depthOffset.scale,
        cy + depthOffset.y + sin(a) * ry * depthOffset.scale
      );
    }

    // 2. Moulded classical archivolt & crisp voussoir joints
    const d1 = isHero ? 22 : 12;
    const d2 = isHero ? 40 : 22;
    brush.set("pen", DK, isHero ? 1.35 : 0.95);
    brush.spline(upperArcPts(cx, cy, rx + d1, ry + d1 * 0.9, steps), 0.35);
    brush.set("rotring", DK, isHero ? 0.85 : 0.62);
    brush.spline(upperArcPts(cx, cy, rx + d2, ry + d2 * 0.9, steps), 0.35);
    for (let a = 185; a < 358; a += isHero ? 8 : 13) {
      brush.line(
        cx + cos(a) * (rx + d1),
        cy + sin(a) * (ry + d1 * 0.9),
        cx + cos(a) * (rx + d2),
        cy + sin(a) * (ry + d2 * 0.9)
      );
    }
  }

  function drawFernTuft(x, y, scaleF = 1) {
    const blades = Math.floor(random(6, 10));
    for (let i = 0; i < blades; i++) {
      brush.set("rotring", DK, random(0.55, 0.9));
      let px = x + random(-16, 16) * scaleF;
      let py = y + random(-4, 4) * scaleF;
      let a = -90 + random(-55, 55);
      const len = random(20, 48) * scaleF;
      for (let s = 0; s < 3; s++) {
        a += random(-18, 18);
        const nx = px + (cos(a) * len) / 3;
        const ny = py + (sin(a) * len) / 3;
        brush.line(px, py, nx, ny);
        px = nx;
        py = ny;
      }
    }
  }

  function drawEncausticFloor() {
    const zLevels = [0.85, 1.05, 1.28, 1.56, 1.9, 2.32, 2.85, 3.52, 4.4, 5.6, 7.2];
    const uCols = [-1.15, -0.75, -0.35, 0.05, 0.45, 0.85, 1.25];

    brush.set("rotring", MD, 0.72);
    for (const u of uCols) {
      const p1 = proj(u, 1.05, 0.82);
      const p2 = proj(u, 1.05, 7.2);
      brush.line(p1[0], p1[1], p2[0], p2[1]);
    }
    for (const z of zLevels) {
      const p1 = proj(-1.25, 1.05, z);
      const p2 = proj(1.35, 1.05, z);
      brush.line(p1[0], p1[1], p2[0], p2[1]);
    }

    // Alternating shaded Straits encaustic diamond inlays (open cream light pool around supper table!)
    for (let zi = 0; zi < zLevels.length - 1; zi++) {
      const z1 = zLevels[zi];
      const z2 = zLevels[zi + 1];
      const zm = (z1 + z2) * 0.5;
      for (let ui = 0; ui < uCols.length - 1; ui++) {
        const u1 = uCols[ui];
        const u2 = uCols[ui + 1];
        const um = (u1 + u2) * 0.5;

        const top = proj(um, 1.05, z2);
        const bot = proj(um, 1.05, z1);
        const lft = proj(u1, 1.05, zm);
        const rgt = proj(u2, 1.05, zm);

        // Natural lamp-lit bright floor zone under foreground tube without hard circle sticker!
        const inLampPool = zi >= 1 && zi <= 4 && ui >= 1 && ui <= 3;
        if ((zi + ui) % 2 === 0) {
          brush.set("rotring", MD, 0.58);
          brush.line(top[0], top[1], rgt[0], rgt[1]);
          brush.line(rgt[0], rgt[1], bot[0], bot[1]);
          brush.line(bot[0], bot[1], lft[0], lft[1]);
          brush.line(lft[0], lft[1], top[0], top[1]);
          if (!inLampPool && zi < 7) {
            hatchPoly([top, rgt, bot, lft], 5.5 + zi, 42, DK, 0.58);
          } else if (inLampPool) {
            // Very delicate single-pass tint inside light pool so tile pattern still reads
            hatchPoly([top, rgt, bot, lft], 14, 42, LT, 0.34);
          }
        }
      }
    }
  }

  function drawLeftShopWall() {
    const wallTop1 = proj(-1.12, -1.08, 0.85);
    const wallTop2 = proj(-1.12, -1.08, 7.2);
    const wallBot1 = proj(-1.12, 1.05, 0.85);
    const wallBot2 = proj(-1.12, 1.05, 7.2);

    // Perspective-tapered wall cornice, transom & baseboard receding gently into distance
    const segs = [
      [0.85, 1.8, 1.45, "pen"],
      [1.8, 3.6, 0.85, "rotring"],
      [3.6, 7.2, 0.45, "rotring"]
    ];
    for (const [z1, z2, wt, tool] of segs) {
      const tA = proj(-1.12, -1.08, z1), tB = proj(-1.12, -1.08, z2);
      const mA = proj(-1.12, -0.42, z1), mB = proj(-1.12, -0.42, z2);
      const bA = proj(-1.12, 1.05, z1), bB = proj(-1.12, 1.05, z2);
      brush.set(tool, DK, wt);
      brush.line(tA[0], tA[1], tB[0], tB[1]);
      brush.line(mA[0], mA[1], mB[0], mB[1]);
      brush.line(bA[0], bA[1], bB[0], bB[1]);
    }

    const bayDepths = [
      [0.92, 1.48], [1.62, 2.38], [2.56, 3.65], [3.9, 5.45]
    ];
    for (let b = 0; b < bayDepths.length; b++) {
      const [zA, zB] = bayDepths[b];
      const tl = proj(-1.12, -0.36, zA);
      const tr = proj(-1.12, -0.36, zB);
      const br = proj(-1.12, 1.04, zB);
      const bl = proj(-1.12, 1.04, zA);

      // Deep velvety crosshatched shuttered shop interior behind folding wooden accordion grilles!
      hatchPoly([tl, tr, br, bl], 5.2 + b * 1.5, -26, DK, 0.72);
      hatchPoly([tl, tr, br, bl], 7.8 + b * 1.8, 52, DK, 0.56);

      brush.set("pen", DK, 1.25 - b * 0.14);
      brush.line(tl[0], tl[1], bl[0], bl[1]);
      brush.line(tr[0], tr[1], br[0], br[1]);
      brush.line(tl[0], tl[1], tr[0], tr[1]);

      const bars = Math.max(4, 9 - b * 2);
      brush.set("rotring", DK, 0.78 - b * 0.08);
      for (let i = 1; i < bars; i++) {
        const z = lerp(zA, zB, i / bars);
        const pT = proj(-1.12, -0.35, z);
        const pB = proj(-1.12, 1.03, z);
        brush.line(pT[0], pT[1], pB[0], pB[1]);
      }
      for (let r = 0; r < 5; r++) {
        const v1 = lerp(-0.26, 0.85, r / 5);
        const v2 = lerp(-0.26, 0.85, (r + 1) / 5);
        const a1 = proj(-1.12, v1, zA);
        const a2 = proj(-1.12, v2, zB);
        const b1 = proj(-1.12, v2, zA);
        const b2 = proj(-1.12, v1, zB);
        brush.set("rotring", DK, 0.52);
        brush.line(a1[0], a1[1], a2[0], a2[1]);
        brush.line(b1[0], b1[1], b2[0], b2[1]);
      }

      // Carved louvered transom vent above each shophouse doorway
      const vTL = proj(-1.12, -0.92, zA);
      const vTR = proj(-1.12, -0.92, zB);
      const vBR = proj(-1.12, -0.48, zB);
      const vBL = proj(-1.12, -0.48, zA);
      hatchPoly([vTL, vTR, vBR, vBL], 4.8 + b * 1.5, 72, DK, 0.68);
      hatchPoly([vTL, vTR, vBR, vBL], 8 + b * 2, -18, DK, 0.5);
      brush.set("pen", DK, 1.0);
      brush.line(vTL[0], vTL[1], vTR[0], vTR[1]);
      brush.line(vTR[0], vTR[1], vBR[0], vBR[1]);
      brush.line(vBR[0], vBR[1], vBL[0], vBL[1]);
      brush.line(vBL[0], vBL[1], vTL[0], vTL[1]);

      const pZ = zB + 0.08;
      const pilT = proj(-1.12, -1.08, pZ);
      const pilB = proj(-1.12, 1.05, pZ);
      brush.set("pen", DK, 1.4 - b * 0.16);
      brush.line(pilT[0], pilT[1], pilB[0], pilB[1]);
    }

    // Dramatic dark Piranesian foreground masonry shadow on far left frame edge
    const leftEdge = [[42, 42], [wallTop1[0], wallTop1[1]], [wallBot1[0], wallBot1[1]], [42, 1156]];
    hatchPoly(leftEdge, 5.2, -52, DK, 0.78);
    hatchPoly(leftEdge, 7.2, 34, DK, 0.65);
    hatchPoly(leftEdge, 11, 88, DK, 0.5);
  }

  function drawColonnadeArchesAndStreet() {
    // 1. Deep dark engraved nocturnal street sky visible through open right arches!
    brush.set("rotring", DK, 0.68);
    for (let y = 215; y < 650; y += 6.5) {
      brush.line(835, y, 1156, y + sin(y * 0.2) * 1.5);
    }
    brush.set("rotring", MD, 0.48);
    for (let x = 845; x < 1154; x += 14) {
      brush.line(x, 215, x, 648);
    }

    // Luminous scraped-back cream crescent moon glowing over the quiet heritage street!
    brush.noStroke();
    brush.wash(PAPER, 255);
    brush.circle(1058, 342, 23, 0.04);
    brush.wash("#3e3a32", 210);
    brush.circle(1068, 336, 19, 0.04);
    brush.noWash();
    brush.set("rotring", DK, 0.68);
    brush.spline(upperArcPts(1058, 342, 23, 23, 18), 0.3);

    // Lone vintage parked bicycle outside the colonial archway curb
    const bx = 1044;
    const by = 842;
    brush.noFill();
    brush.set("pen", DK, 1.25);
    brush.circle(bx - 36, by, 26, 0.04);
    brush.circle(bx + 36, by, 26, 0.04);
    brush.line(bx - 36, by, bx - 4, by - 36);
    brush.line(bx - 4, by - 36, bx + 28, by - 34);
    brush.line(bx + 28, by - 34, bx + 36, by);
    brush.line(bx - 36, by, bx + 2, by + 2);
    brush.line(bx + 2, by + 2, bx + 28, by - 34);
    brush.line(bx + 28, by - 34, bx + 24, by - 52);
    brush.line(bx + 15, by - 52, bx + 35, by - 54);
    brush.line(bx - 13, by - 42, bx + 5, by - 42);

    // 2. Receding Colonnade Piers & Semicircular Five-Foot-Way Arches
    const bays = [
      { zFront: 4.5, zBack: 6.1, pierW: 20 },
      { zFront: 3.1, zBack: 4.5, pierW: 30 },
      { zFront: 2.05, zBack: 3.1, pierW: 44 },
      { zFront: 1.28, zBack: 2.05, pierW: 66 },
      { zFront: 0.82, zBack: 1.28, pierW: 96 }
    ];

    for (let i = 0; i < bays.length; i++) {
      const bay = bays[i];
      const pTopF = proj(1.06, -1.06, bay.zFront);
      const pBotF = proj(1.06, 1.05, bay.zFront);
      const pTopB = proj(1.06, -1.06, bay.zBack);

      const leftSpring = proj(-1.12, -0.34, bay.zFront);
      const rightSpring = proj(1.06, -0.34, bay.zFront);
      const archCX = (leftSpring[0] + rightSpring[0]) * 0.5;
      const archCY = leftSpring[1];
      const archRX = (rightSpring[0] - leftSpring[0]) * 0.5;
      const archRY = archRX * 0.52;

      const ceilTop = proj(-1.12, -1.08, bay.zFront)[1];
      brush.noStroke();
      brush.wash(PAPER, 244);
      brush.beginShape(0);
      brush.vertex(leftSpring[0] - 8, ceilTop - 18);
      brush.vertex(rightSpring[0] + 18, ceilTop - 18);
      brush.vertex(rightSpring[0] + 18, archCY + 4);
      for (let a = 360; a >= 180; a -= 10) {
        brush.vertex(archCX + cos(a) * archRX, archCY + sin(a) * archRY);
      }
      brush.vertex(leftSpring[0] - 8, archCY + 4);
      brush.endShape(true);
      brush.noWash();

      // Rich engraved horizontal masonry & crosshatched upper plaster shadows
      const spLeft = Math.max(44, leftSpring[0]);
      const spRight = Math.min(1156, rightSpring[0]);
      brush.set("rotring", DK, i >= 3 ? 0.72 : 0.62);
      for (let yy = Math.max(48, ceilTop); yy < archCY; yy += i >= 3 ? 13 : 15) {
        const dy = archCY - yy;
        if (dy < archRY) {
          const span = archRX * Math.sqrt(Math.max(0, 1 - (dy * dy) / (archRY * archRY)));
          if (archCX - span - spLeft > 12) brush.line(spLeft, yy, archCX - span, yy);
          if (spRight - (archCX + span) > 12) brush.line(archCX + span, yy, spRight, yy);
        } else {
          brush.line(spLeft, yy, spRight, yy);
        }
      }

      const isHero = i >= 3;
      etchedArchBay(
        archCX,
        archCY,
        archRX,
        archRY,
        { x: (VX - archCX) * 0.12, y: (VY - archCY) * 0.1, scale: 0.88 },
        isHero
      );

      // Right square masonry colonnade pier (bright cream lit inner face + deep Piranesian hatched side!)
      const pw = bay.pierW;
      const px = pTopF[0];
      const pyT = Math.max(44, pTopF[1]);
      const pyB = Math.min(1156, pBotF[1]);
      brush.noStroke();
      brush.wash(PAPER, 255);
      brush.rect(px, pyT, pw, pyB - pyT);
      brush.noWash();

      hatchRect(px + pw * 0.52, pyT, pw * 0.48, pyB - pyT, 4.8 + (4 - i), 65, DK, 0.75);
      hatchRect(px + pw * 0.68, pyT, pw * 0.32, pyB - pyT, 6.2, -25, DK, 0.62);
      brush.set("pen", DK, isHero ? 1.55 : 1.05);
      brush.rect(px, pyT, pw, pyB - pyT);
      // Moulded classical capital impost & base plinth
      brush.set("pen", DK, isHero ? 1.35 : 0.9);
      brush.rect(px - pw * 0.14, archCY - 12, pw * 1.28, 22);
      brush.line(px - pw * 0.08, archCY - 2, px + pw * 1.08, archCY - 2);
      brush.rect(px - pw * 0.1, pyB - 38, pw * 1.2, 38);

      // Side colonnade arch curving UPWARD between zFront and zBack (fixed!)
      const sideArchMidX = (pTopF[0] + pTopB[0]) * 0.5;
      const sideArchY = (archCY + proj(1.06, -0.34, bay.zBack)[1]) * 0.5;
      const sideRX = Math.abs(pTopF[0] - pTopB[0]) * 0.46;
      if (sideRX > 10) {
        brush.set("pen", DK, 1.05);
        brush.spline(upperArcPts(sideArchMidX, sideArchY, sideRX, sideRX * 0.85, 16), 0.35);
        brush.set("rotring", DK, 0.6);
        brush.spline(upperArcPts(sideArchMidX, sideArchY, sideRX + 8, sideRX * 0.85 + 8, 16), 0.35);
      }
    }

    // Overhead glowing corridor fluorescent tube lamps (reserved bright paper bars + fine aura!)
    const lampDepths = [1.08, 1.72, 2.7, 4.1];
    for (let li = 0; li < lampDepths.length; li++) {
      const z = lampDepths[li];
      const pL = proj(-0.34, -0.82, z);
      const pR = proj(0.32, -0.82, z);
      const h = Math.max(5, 18 / z);
      const mx = (pL[0] + pR[0]) * 0.5;
      const my = pL[1];
      brush.set("rotring", MD, 0.42);
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * 360;
        const r1 = h * 1.5;
        const r2 = r1 + (li === 0 ? 52 : 24);
        brush.line(mx + cos(a) * r1 * 2.4, my + sin(a) * r1, mx + cos(a) * r2 * 2.4, my + sin(a) * r2);
      }
      brush.noStroke();
      brush.wash(PAPER, 255);
      brush.rect(pL[0], my - h * 0.5, pR[0] - pL[0], h);
      brush.noWash();
      brush.set("rotring", DK, 0.85);
      brush.rect(pL[0], my - h * 0.5, pR[0] - pL[0], h);
      brush.line(pL[0] + 10, my - h * 0.5, pL[0] + 10, my - 38 / z);
      brush.line(pR[0] - 10, my - h * 0.5, pR[0] - 10, my - 38 / z);
    }

    // Tropical ferns sprouting from damp plaster cornices
    const fernSpots = [
      [165, 252, 1.3], [278, 336, 1.1], [968, 258, 1.25],
      [882, 345, 1.0], [824, 412, 0.85], [392, 418, 0.9]
    ];
    for (const [fx, fy, fs] of fernSpots) drawFernTuft(fx, fy, fs);
  }

  function drawEngravedFriend(x, y, facing) {
    // Naturalistic Piranesian copperplate-engraved Malaysian friend enjoying midnight noodles!
    push();
    translate(x, y);
    scale(facing, 1);

    // Mask figure interior cleanly with warm paper first so background hatching doesn't clash
    brush.noStroke();
    brush.wash(PAPER, 255);
    // Natural curved back, leaning torso & draped cotton t-shirt
    const torso = [
      [-48, 138], [-54, 72], [-44, 24], [-14, 4], [18, 8],
      [42, 38], [62, 66], [88, 72], [86, 86], [42, 86], [28, 138]
    ];
    brush.beginShape(0.28);
    for (const [px, py] of torso) brush.vertex(px, py);
    brush.endShape(true);
    // Natural head profile, nose, chin & neck
    const head = [
      [-18, 8], [-26, -12], [-24, -44], [-4, -62], [18, -56],
      [28, -36], [34, -24], [26, -16], [28, -6], [16, 4], [4, 14]
    ];
    brush.beginShape(0.32);
    for (const [px, py] of head) brush.vertex(px, py);
    brush.endShape(true);
    brush.noWash();

    // Rich engraved crosshatching shading the back shoulder (away from tabletop lamp light!)
    hatchPoly([[-52, 136], [-54, 70], [-42, 22], [-10, 8], [12, 42], [-4, 136]], 4.8, -42, DK, 0.72);
    hatchPoly([[-52, 136], [-52, 78], [-28, 42], [-16, 136]], 6.8, 38, DK, 0.56);
    // Dark engraved hair mass & subtle eye/brow profile
    const hair = [[-26, -12], [-28, -46], [-4, -64], [20, -56], [22, -40], [2, -38], [-8, -22], [-10, -4]];
    hatchPoly(hair, 3.6, 55, DK, 0.82);
    hatchPoly(hair, 4.5, -30, DK, 0.72);

    // Crisp burin contour lines for face, ear, neck collar, sleeve fold & hand holding chopsticks!
    brush.set("pen", DK, 1.35);
    brush.spline(head, 0.35);
    brush.spline([[-48, 138], [-54, 72], [-44, 24], [-14, 4], [18, 8], [42, 38], [62, 66], [88, 72]], 0.35);
    brush.spline([[20, 44], [46, 76], [86, 86]], 0.35);
    // Collar line & shirt sleeve creases
    brush.set("rotring", DK, 0.78);
    brush.spline([[-14, 10], [4, 22], [18, 12]], 0.4);
    brush.spline([[-20, 52], [-4, 82], [16, 98]], 0.4);
    brush.line(18, -32, 26, -33); // brow
    brush.circle(22, -26, 2.2, 0.1); // focused eye looking gently down at noodles
    brush.line(22, -12, 28, -13); // quiet smile
    pop();
  }

  function drawSupperTableAndCat() {
    // 1. Two gracefully engraved Malaysian friends leaning warmly across the supper table!
    drawEngravedFriend(334, 675, 1);
    drawEngravedFriend(636, 678, -1);

    // Vintage curved bentwood kopitiam chairs
    brush.set("pen", DK, 1.45);
    brush.spline(upperArcPts(284, 772, 40, 38, 16), 0.35);
    brush.line(248, 778, 262, 978);
    brush.line(318, 822, 326, 982);
    brush.line(258, 868, 355, 868);

    brush.spline(upperArcPts(686, 774, 40, 38, 16), 0.35);
    brush.line(722, 780, 706, 976);
    brush.line(652, 825, 646, 978);
    brush.line(622, 868, 712, 868);

    // 2. Wooden kaki-lima supper table catching bright overhead corridor lamp light!
    const tblTop = [[334, 770], [638, 770], [682, 826], [302, 826]];
    brush.noStroke();
    brush.wash(PAPER, 255);
    brush.beginShape(0);
    for (const [x, y] of tblTop) brush.vertex(x, y);
    brush.endShape(true);
    brush.noWash();

    // Crisp table wood grain ticks & deeply hatched apron edge
    brush.set("rotring", LT, 0.38);
    brush.line(332, 788, 646, 788);
    brush.line(318, 812, 666, 812);
    hatchRect(302, 826, 380, 18, 4.2, 45, DK, 0.78);
    hatchRect(302, 826, 380, 18, 6.5, -45, DK, 0.58);
    brush.set("pen", DK, 1.65);
    brush.polygon(tblTop);
    brush.rect(302, 826, 380, 18);

    const legs = [
      [320, 844, 320, 1028], [660, 844, 660, 1028],
      [362, 844, 362, 978], [616, 844, 616, 978]
    ];
    for (const [x1, y1, x2, y2] of legs) {
      brush.set("pen", DK, 1.75);
      brush.line(x1, y1, x2, y2);
      brush.set("rotring", DK, 0.95);
      brush.line(x1 + 8, y1, x2 + 8, y2);
    }

    // Cast diagonal crosshatched table shadow on the encaustic floor
    hatchPoly([[328, 956], [654, 956], [682, 1026], [302, 1026]], 4.8, 12, DK, 0.62);

    // 3. Steaming porcelain noodle bowls, chopsticks & iced Chinese tea glasses!
    for (const [bx, by] of [[416, 796], [552, 794]]) {
      brush.noStroke();
      brush.wash(PAPER, 255);
      brush.circle(bx, by, 34, 0.05);
      brush.noWash();
      // Lower shaded ceramic bowl curve
      hatchPoly([[bx - 34, by - 4], [bx + 34, by - 4], [bx + 20, by + 24], [bx - 20, by + 24]], 5, 35, MD, 0.5);
      brush.set("pen", DK, 1.2);
      brush.spline([[bx - 35, by - 4], [bx - 24, by + 22], [bx, by + 28], [bx + 24, by + 22], [bx + 35, by - 4]], 0.45);
      brush.spline([[bx - 35, by - 4], [bx, by + 6], [bx + 35, by - 4]], 0.5);
      brush.spline([[bx - 35, by - 4], [bx, by - 14], [bx + 35, by - 4]], 0.5);
      // Pair of chopsticks
      brush.set("rotring", DK, 0.85);
      brush.line(bx - 42, by - 12, bx + 44, by - 2);
      brush.line(bx - 40, by - 7, bx + 45, by + 3);
      // Delicate curling wisps of noodle steam!
      brush.set("rotring", MD, 0.52);
      brush.spline([[bx - 8, by - 20], [bx - 18, by - 48], [bx - 4, by - 78], [bx - 14, by - 108]], 0.7);
      brush.spline([[bx + 10, by - 22], [bx + 19, by - 50], [bx + 6, by - 82]], 0.7);
    }

    for (const [gx, gy] of [[484, 774], [612, 780]]) {
      brush.noStroke();
      brush.wash(PAPER, 255);
      brush.rect(gx - 11, gy - 34, 22, 36);
      brush.noWash();
      hatchRect(gx - 10, gy - 22, 20, 22, 4.2, 0, DK, 0.52);
      brush.set("pen", DK, 1.0);
      brush.rect(gx - 11, gy - 34, 22, 36);
      brush.set("rotring", DK, 0.7);
      brush.line(gx + 3, gy - 32, gx + 13, gy - 50);
    }

    // 4. LOVINGLY ENGRAVED CURLED TABBY CAT ASLEEP BESIDE RUBBER SLIPPERS!
    const cx = 492;
    const cy = 995;
    brush.noStroke();
    brush.wash(PAPER, 255);
    brush.beginShape(0.45);
    for (let a = 0; a < 360; a += 18) brush.vertex(cx + cos(a) * 72, cy + sin(a) * 40);
    brush.endShape(true);
    brush.noWash();

    // Soft cast shadow beneath the sleeping cat
    hatchPoly([[cx - 64, cy + 28], [cx + 68, cy + 26], [cx + 52, cy + 44], [cx - 48, cy + 44]], 4.5, 5, DK, 0.65);

    // Graceful curled back, sleeping shoulder, tucked paws & mackerel tabby stripes!
    const catBody = [
      [cx - 66, cy + 12], [cx - 60, cy - 20], [cx - 18, cy - 40],
      [cx + 38, cy - 34], [cx + 70, cy - 4], [cx + 62, cy + 26],
      [cx + 14, cy + 38], [cx - 42, cy + 34], [cx - 66, cy + 12]
    ];
    hatchPoly([[cx + 10, cy - 34], [cx + 66, cy - 6], [cx + 54, cy + 26], [cx - 2, cy + 22]], 5.2, 48, DK, 0.62);
    brush.set("pen", DK, 1.5);
    brush.spline(catBody, 0.55);

    // Tucked head resting peacefully on front paws + crisp triangular cat ears!
    brush.noStroke();
    brush.wash(PAPER, 255);
    brush.circle(cx - 28, cy + 10, 26, 0.08);
    brush.noWash();
    brush.set("pen", DK, 1.3);
    brush.circle(cx - 28, cy + 10, 25, 0.08);
    // Ears
    brush.line(cx - 49, cy - 5, cx - 53, cy - 28);
    brush.line(cx - 53, cy - 28, cx - 33, cy - 13);
    brush.line(cx - 21, cy - 14, cx - 9, cy - 30);
    brush.line(cx - 9, cy - 30, cx - 4, cy - 9);
    // Tender sleeping shut eyelids, nose & delicate whiskers
    brush.set("rotring", DK, 0.85);
    brush.spline([[cx - 41, cy + 9], [cx - 35, cy + 13], [cx - 29, cy + 9]], 0.5);
    brush.spline([[cx - 24, cy + 9], [cx - 18, cy + 13], [cx - 12, cy + 9]], 0.5);
    brush.line(cx - 50, cy + 14, cx - 68, cy + 12);
    brush.line(cx - 49, cy + 18, cx - 66, cy + 22);
    brush.line(cx - 8, cy + 15, cx + 8, cy + 13);
    // Curled bushy striped tail tucked snugly in front
    brush.set("pen", DK, 1.4);
    brush.spline([[cx + 58, cy + 18], [cx + 32, cy + 39], [cx - 8, cy + 37], [cx - 24, cy + 29]], 0.55);
    // Engraved tabby fur stripes curving gracefully over the spine
    brush.set("rotring", DK, 0.95);
    for (let s = 0; s < 6; s++) {
      const sx = cx - 6 + s * 12;
      brush.spline([[sx, cy - 35 + s * 2], [sx + 9, cy - 14], [sx + 5, cy + 10]], 0.45);
    }

    // Pair of classic Malaysian rubber selipar kicked off beside the cat
    for (const sl of [{ x: 356, y: 1034, ang: -18 }, { x: 406, y: 1052, ang: 12 }]) {
      push();
      translate(sl.x, sl.y);
      rotate(sl.ang);
      brush.noStroke();
      brush.wash(PAPER, 255);
      brush.rect(-18, -32, 36, 64);
      brush.noWash();
      brush.set("pen", DK, 1.2);
      brush.spline([[-14, -26], [0, -34], [15, -24], [14, 18], [8, 32], [-10, 30], [-15, 12], [-14, -26]], 0.5);
      brush.set("pen", DK, 1.45);
      brush.line(0, -18, -13, 6);
      brush.line(0, -18, 13, 6);
      pop();
    }
  }

  function drawEtchedPlateMargin() {
    brush.noFill();
    brush.noWash();
    brush.set("pen", DK, 1.8);
    brush.rect(42, 42, 1116, 1116);
    brush.set("rotring", MD, 0.72);
    brush.rect(34, 34, 1132, 1132);
    brush.set("rotring", LT, 0.48);
    brush.rect(28, 28, 1144, 1144);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(6635);
    noiseSeed(6635);
    background(PAPER);

    plateTone();
    drawEncausticFloor();
    drawLeftShopWall();
    drawColonnadeArchesAndStreet();
    drawSupperTableAndCat();
    drawEtchedPlateMargin();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
