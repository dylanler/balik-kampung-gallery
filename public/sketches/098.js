(function () {
  // Scene 098: Evening Azan & Mosque Silhouette at Maghrib
  // Style: Iridescent Shot-Silk Twilight Glaze (ref 092.js)
  const P = { x: 156, y: 44, w: 888, h: 1112 };

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function rgbToHex(r, g, b) {
    const c = (v) => Math.max(0, Math.min(255, Math.round(v)));
    return "#" + ((1 << 24) + (c(r) << 16) + (c(g) << 8) + c(b)).toString(16).slice(1);
  }

  function polyShape(points, curvature = 0.35) {
    brush.beginShape(curvature);
    for (let i = 0; i < points.length; i++) brush.vertex(points[i][0], points[i][1]);
    brush.endShape(CLOSE);
  }

  function glaze(col, alpha, bleed = 0.14) {
    brush.noStroke();
    brush.noWash();
    brush.noHatch();
    brush.fill(col, alpha);
    brush.fillBleed(bleed, "out");
    brush.fillTexture(0.28, 0.12);
  }

  function solid(col, alpha = 255) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, alpha);
  }

  // Iridescent Mannerist shot-silk twilight cloud column (ref 092.js — Math.sin in radians!)
  function cloudCenter(c, t) {
    return c.x + c.swing * Math.sin(t * 5.4 + c.phase) + 14 * Math.sin(t * 11.2 + c.phase);
  }

  function cloudWidth(c, t) {
    return c.w * (0.28 + 0.72 * Math.pow(Math.sin(Math.PI * t), 0.56)) * (0.86 + 0.14 * Math.sin(t * 18 + c.phase));
  }

  function cloudRibbon(c, lo, hi) {
    const a = [], b = [];
    for (let i = 0; i <= 26; i++) {
      const t = i / 26;
      const x = cloudCenter(c, t);
      const y = lerp(c.top, c.bottom, t);
      const w = cloudWidth(c, t);
      a.push([x + w * lo, y]);
      b.push([x + w * hi, y]);
    }
    return a.concat(b.reverse());
  }

  function drawShotSilkCloud(c) {
    glaze(c.shadow, 118, 0.18);
    polyShape(cloudRibbon(c, -1, 1));

    // Luminous iridescent silk-bright glazes shifting smoothly from apricot-gold to magenta-rose
    for (let j = 0; j < 5; j++) {
      const q = j / 5;
      glaze(c.light, 36 + j * 6, 0.1);
      polyShape(cloudRibbon(c, lerp(-0.84, -0.44, q), lerp(0.56, -0.06, q)));
    }
    glaze(c.turn, 72, 0.12);
    polyShape(cloudRibbon(c, 0.25, 0.94));
    glaze("#ffeb9c", 52, 0.08);
    polyShape(cloudRibbon(c, -0.60, -0.36));

    // Fine silky transverse 2H & cpencil engraving across the rolling folds
    brush.noFill(); brush.noWash();
    for (let i = 0; i < 48; i++) {
      const t = 0.06 + i * 0.018;
      const w = cloudWidth(c, t), x = cloudCenter(c, t), y = lerp(c.top, c.bottom, t);
      const bend = 7 + 10 * Math.sin(t * 13 + c.phase);
      brush.set("2H", c.ink, random(0.14, 0.24));
      brush.spline([
        [x + w * 0.32, y - bend, 0.2],
        [x + w * 0.60, y - 2, 0.65],
        [x + w * 0.84, y + 5, 0.4],
        [x + w * 0.96, y + 3, 0.12]
      ], 0.72);
    }
    for (let k = 0; k < 2; k++) {
      const pts = [];
      for (let i = 0; i <= 18; i++) {
        const t = 0.08 + (i / 18) * 0.84;
        pts.push([cloudCenter(c, t) + cloudWidth(c, t) * (-0.54 + k * 0.1), lerp(c.top, c.bottom, t), 0.35 + 0.3 * Math.sin(Math.PI * t)]);
      }
      brush.set("cpencil", c.light, 0.24);
      brush.spline(pts, 0.7);
    }
  }

  // Graceful attenuated Malaysian coconut palm with genuine arching feathered leaflets!
  function drawTallPalm(bx, by, tx, ty, sc = 1, sunDir = 1) {
    const mx = lerp(bx, tx, 0.48) + sunDir * -32 * sc;
    const my = lerp(by, ty, 0.48);
    const L = [], R = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16, s = 1 - t;
      const cx = s * s * bx + 2 * s * t * mx + t * t * tx;
      const cy = s * s * by + 2 * s * t * my + t * t * ty;
      const hw = lerp(11.5, 3.6, t) * sc;
      L.push([cx - hw, cy]); R.push([cx + hw, cy]);
    }
    solid("#141926", 255);
    polyShape(L.concat(R.slice().reverse()), 0.15);

    brush.noFill(); brush.noWash();
    brush.set("cpencil", "#f7be64", 0.34);
    brush.spline(sunDir > 0 ? R : L, 0.45);

    // Graceful arching feathered palm fronds curving naturally downward!
    const fronds = [
      [-172, 138, 48], [-145, 152, 36], [-112, 132, 20], [-74, 122, 16],
      [-32, 148, 34], [6, 142, 48], [36, 118, 52], [156, 116, 50]
    ];
    for (let f = 0; f < fronds.length; f++) {
      const [a, baseLen, droop] = fronds[f];
      const len = baseLen * sc;
      const ex = tx + cos(a) * len, ey = ty + sin(a) * len + droop * sc;
      const qx = lerp(tx, ex, 0.48), qy = lerp(ty, ey, 0.34) - 24 * sc;

      // Delicate drooping palm leaflets silhouetted crisply against the sunset sky
      for (let i = 1; i <= 13; i++) {
        const t = i / 14, s = 1 - t;
        const px = s * s * tx + 2 * s * t * qx + t * t * ex;
        const py = s * s * ty + 2 * s * t * qy + t * t * ey;
        const lf = (14 + 32 * sin(t * 175)) * sc;
        const sx = cos(a) * lf * 0.25 + (a > -90 && a < 90 ? 6 : -6) * sc;
        solid("#141926", 248);
        polyShape([
          [px, py],
          [px + sx * 0.5 - 2.2 * sc, py + lf * 0.45],
          [px + sx, py + lf],
          [px + sx * 0.5 + 2.2 * sc, py + lf * 0.45]
        ], 0.1);
      }
      brush.noFill(); brush.noWash();
      brush.set("rotring", "#141926", 0.48);
      brush.spline([[tx, ty], [qx, qy], [ex, ey]], 0.5);
      brush.set("2H", "#f7c854", 0.26);
      brush.spline([[tx, ty], [qx, qy - 2], [ex, ey - 2]], 0.5);
    }
  }

  // Graceful Malaysian Mosque Onion Dome & Soaring Minaret Silhouette
  function drawMosqueSilhouette() {
    const mx = 660, baseY = 916;
    const SIL = "#161b29";

    solid(SIL, 255);
    polyShape([
      [mx - 152, baseY], [mx - 152, 794], [mx - 115, 794], [mx - 115, 766],
      [mx + 115, 766], [mx + 115, 794], [mx + 152, 794], [mx + 152, baseY]
    ], 0.04);

    // Classic Malaysian onion dome (kubah)
    const domeY = 766;
    solid(SIL, 255);
    polyShape([
      [mx - 76, domeY], [mx - 88, domeY - 28], [mx - 92, domeY - 64],
      [mx - 74, domeY - 102], [mx - 36, domeY - 134], [mx, domeY - 166],
      [mx + 36, domeY - 134], [mx + 74, domeY - 102], [mx + 92, domeY - 64],
      [mx + 88, domeY - 28], [mx + 76, domeY]
    ], 0.35);

    // Twin side domes
    for (const side of [-1, 1]) {
      const sx = mx + side * 116;
      solid(SIL, 255);
      polyShape([[sx - 28, 794], [sx - 34, 772], [sx - 22, 748], [sx, 730], [sx + 22, 748], [sx + 34, 772], [sx + 28, 794]], 0.35);
      brush.noWash(); brush.set("rotring", SIL, 0.42); brush.line(sx, 732, sx, 710);
    }

    // Dome finial & crisp crescent moon
    const fy = domeY - 164;
    brush.noFill(); brush.noWash();
    brush.set("rotring", SIL, 0.58); brush.line(mx, fy + 4, mx, fy - 42);
    solid(SIL, 255); brush.circle(mx, fy - 18, 5); brush.circle(mx, fy - 30, 3.5);
    brush.noWash(); brush.set("rotring", SIL, 0.65); brush.arc(mx, fy - 48, 12, 35, 310);

    // Golden Maghrib rim glint kissing the sunward curve of the onion dome
    brush.set("cpencil", "#f9d064", 0.42);
    brush.spline([[mx - 76, domeY - 4], [mx - 90, domeY - 62], [mx - 68, domeY - 106], [mx - 4, domeY - 162]], 0.5);

    // Soaring slender minaret
    const tx = mx - 184;
    solid(SIL, 255);
    polyShape([[tx - 24, baseY], [tx - 16, 480], [tx + 16, 480], [tx + 24, baseY]], 0.02);
    polyShape([[tx - 26, 546], [tx + 26, 546], [tx + 22, 564], [tx - 22, 564]], 0.02);
    polyShape([[tx - 24, 474], [tx + 24, 474], [tx + 20, 490], [tx - 20, 490]], 0.02);
    polyShape([[tx - 13, 474], [tx - 13, 432], [tx + 13, 432], [tx + 13, 474]], 0.02);
    polyShape([[tx - 16, 434], [tx - 18, 416], [tx, 382], [tx + 18, 416], [tx + 16, 434]], 0.35);
    brush.noWash(); brush.set("rotring", SIL, 0.48);
    brush.line(tx, 384, tx, 342); brush.arc(tx, 336, 8.5, 35, 310);
    brush.set("cpencil", "#f7c264", 0.36); brush.line(tx - 16, 492, tx - 22, 858);

    // Glowing emerald-and-gold arched sanctuary windows
    const winXs = [mx - 124, mx - 76, mx - 28, mx + 28, mx + 76, mx + 124];
    for (const wx of winXs) {
      const wy = Math.abs(wx - mx) > 100 ? 840 : 834;
      const wh = Math.abs(wx - mx) > 100 ? 48 : 54, ww = 16;
      solid("#3da678", 75);
      polyShape([[wx - ww * 1.15, wy + wh], [wx - ww * 1.15, wy + 2], [wx, wy - 12], [wx + ww * 1.15, wy + 2], [wx + ww * 1.15, wy + wh]], 0.25);
      solid("#f7c854", 242);
      polyShape([[wx - ww * 0.55, wy + wh], [wx - ww * 0.55, wy + 8], [wx, wy - 6], [wx + ww * 0.55, wy + 8], [wx + ww * 0.55, wy + wh]], 0.18);
      solid("#fff4c4", 225);
      polyShape([[wx - ww * 0.3, wy + wh - 6], [wx - ww * 0.3, wy + 12], [wx, wy + 2], [wx + ww * 0.3, wy + 12], [wx + ww * 0.3, wy + wh - 6]], 0.15);
    }
    solid("#f7c854", 238);
    polyShape([[tx - 5, 442], [tx + 5, 442], [tx + 5, 468], [tx - 5, 468]], 0.1);
  }

  function drawKidWithBike(x, y, sc = 1) {
    push();
    translate(x, y);
    scale(sc);
    const SIL = "#101420";
    brush.noFill(); brush.noWash();
    brush.set("rotring", SIL, 0.65);
    brush.circle(-20, -14, 13); brush.circle(20, -14, 13);
    brush.line(-20, -14, -2, -16); brush.line(-2, -16, 12, -32);
    brush.line(12, -32, -12, -33); brush.line(-12, -33, -20, -14);
    brush.line(20, -14, 12, -40); brush.line(12, -40, 19, -42);

    // Child silhouette with natural shoulders & backlit golden edge
    solid(SIL, 255);
    brush.circle(-4, -58, 7.2);
    polyShape([[-10, -49], [4, -49], [6, -24], [-11, -24]], 0.22);
    brush.noWash();
    brush.set("rotring", SIL, 0.85);
    brush.line(-7, -24, -14, 0); brush.line(2, -24, 9, -2);
    brush.line(2, -44, 14, -40);
    brush.set("2H", "#f7c854", 0.35);
    brush.line(-4, -65, -10, -49); // delicate backlit horizon rim!
    pop();
  }

  function drawWalkingChild(x, y, sc = 1) {
    push();
    translate(x, y);
    scale(sc);
    const SIL = "#101420";
    solid(SIL, 255);
    brush.circle(0, -52, 6.5);
    polyShape([[-7, -44], [7, -44], [9, -22], [-9, -22]], 0.22);
    brush.noWash();
    brush.set("rotring", SIL, 0.78);
    brush.line(-4, -22, -9, 0); brush.line(4, -22, 10, -1);
    brush.line(-7, -38, -14, -24); brush.line(7, -38, 12, -26);
    pop();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(9812);
    noiseSeed(9812);
    background("#172b32");

    // =========================================================================
    // LAYER 1: SILKY-SMOOTH IRIDESCENT MAGHRIB SKY GRADIENT (NO BLOCKY BANDS!)
    // =========================================================================
    const stops = [
      [0.0, color("#181436")],
      [0.24, color("#312154")],
      [0.46, color("#7a2d5a")],
      [0.66, color("#cf3e50")],
      [0.82, color("#ee7a36")],
      [1.0, color("#f9cf5a")]
    ];
    const skySteps = 72;
    const skyH = 910;
    for (let i = 0; i < skySteps; i++) {
      const f = i / (skySteps - 1);
      let c = stops[stops.length - 1][1];
      for (let k = 0; k < stops.length - 1; k++) {
        if (f >= stops[k][0] && f <= stops[k + 1][0]) {
          const t = (f - stops[k][0]) / (stops[k + 1][0] - stops[k][0]);
          c = lerpColor(stops[k][1], stops[k + 1][1], t);
          break;
        }
      }
      solid(rgbToHex(red(c), green(c), blue(c)), 255);
      brush.rect(P.x - 10, P.y + (i * skyH) / skySteps - 2, P.w + 20, skyH / skySteps + 5);
    }

    // Radiant blazing apricot-gold Maghrib glow directly behind the mosque horizon!
    for (let k = 6; k >= 1; k--) {
      solid(k > 3 ? "#f59d42" : "#fde07e", 38);
      brush.circle(545, 875, 95 + k * 68);
    }

    // Crisp first evening star (Bintang Timur) & tiny twilight stars in deep upper indigo
    solid("#fff7d6", 252); brush.circle(476, 178, 4.5); brush.noWash();
    brush.set("2H", "#fff7d6", 0.36);
    brush.line(460, 178, 492, 178); brush.line(476, 162, 476, 194);
    for (const [sx, sy] of [[290, 128], [625, 108], [842, 145], [385, 224], [748, 212], [935, 188]]) {
      solid("#f8ebd2", 195); brush.circle(sx, sy, random(1.5, 2.5));
    }

    // =========================================================================
    // LAYER 2: SOARING IRIDESCENT SHOT-SILK MAGHRIB CLOUDS (REF 092.JS!)
    // =========================================================================
    const clouds = [
      { x: 262, top: 20, bottom: 760, w: 92, swing: 36, phase: 0.5, shadow: "#58245e", light: "#f7c854", turn: "#d6455a", ink: "#2b1c47" },
      { x: 424, top: -40, bottom: 680, w: 86, swing: 48, phase: 2.1, shadow: "#3a326e", light: "#fab866", turn: "#c9436c", ink: "#282857" },
      { x: 562, top: -60, bottom: 565, w: 66, swing: 42, phase: 0.3, shadow: "#7a2c63", light: "#fae086", turn: "#e0585e", ink: "#4a204a" },
      { x: 758, top: -20, bottom: 730, w: 88, swing: 52, phase: 3.1, shadow: "#66245c", light: "#f9c664", turn: "#cf3e52", ink: "#3d1c45" },
      { x: 912, top: 10, bottom: 790, w: 88, swing: 38, phase: 1.7, shadow: "#322b61", light: "#f2923d", turn: "#9e3866", ink: "#1e1f45" }
    ];
    for (const c of clouds) drawShotSilkCloud(c);

    // =========================================================================
    // LAYER 3: DISTANT HILLS, MOSQUE SILHOUETTE & KAMPUNG HOUSES WITH WARM LAMPS
    // =========================================================================
    solid("#382342", 185);
    polyShape([
      [P.x, 898], [320, 858], [495, 888], [670, 862], [865, 848], [P.x + P.w, 878], [P.x + P.w, P.y + P.h], [P.x, P.y + P.h]
    ], 0.25);

    drawMosqueSilhouette();

    // Silhouetted wooden kampung houses along valley with glowing amber windows
    const drawHouseSil = (hx, hy, hw, hh) => {
      solid("#151a28", 255);
      polyShape([[hx, hy], [hx + hw * 0.5, hy - hh * 0.55], [hx + hw, hy], [hx + hw - 6, hy + hh * 0.65], [hx + 6, hy + hh * 0.65]], 0.02);
      solid("#f28b38", 85);
      polyShape([[hx + hw * 0.14, hy + 2], [hx + hw * 0.86, hy + 2], [hx + hw * 0.86, hy + hh * 0.52], [hx + hw * 0.14, hy + hh * 0.52]], 0.2);
      solid("#fae07e", 248);
      brush.rect(hx + hw * 0.22, hy + 8, hw * 0.18, hh * 0.28);
      brush.rect(hx + hw * 0.56, hy + 8, hw * 0.18, hh * 0.28);
    };
    drawHouseSil(268, 902, 108, 64);
    drawHouseSil(852, 896, 118, 68);
    drawHouseSil(382, 912, 82, 50);

    // Foreground village meadow & glowing reflected apricot-rose curving kampung lane!
    solid("#151b29", 255);
    polyShape([
      [P.x, 930], [390, 920], [540, 908], [720, 914], [P.x + P.w, 926], [P.x + P.w, P.y + P.h], [P.x, P.y + P.h]
    ], 0.18);

    // Smooth luminous Maghrib-reflected curving village lane (no blotchy edges!)
    solid("#9e4652", 165);
    polyShape([[512, 912], [544, 912], [685, 1158], [332, 1158], [466, 1026], [564, 982]], 0.45);
    solid("#d97252", 145);
    polyShape([[520, 914], [540, 914], [628, 1030], [456, 1158], [386, 1158], [556, 1018]], 0.35);
    solid("#f7c854", 110);
    polyShape([[526, 915], [536, 915], [588, 1018], [472, 1158], [430, 1158], [548, 1014]], 0.3);

    brush.noFill(); brush.noWash();
    for (let i = 0; i < 32; i++) {
      const t = i / 32;
      const y = 948 + 202 * Math.pow(t, 1.5);
      const mid = 524 - 40 * Math.sin(t * 3.1);
      const half = 12 + 108 * Math.pow(t, 1.7);
      brush.set("2H", i % 3 === 0 ? "#fae086" : "#8c445c", 0.24);
      brush.spline([[mid - half, y + 3, 0.15], [mid, y - 2, 0.65], [mid + half, y - 5, 0.12]], 0.45);
    }

    // =========================================================================
    // LAYER 4: FEATHERED TALL COCONUT PALMS & CHILDREN WALKING HOME AT MAGHRIB
    // =========================================================================
    drawTallPalm(226, 1160, 260, 412, 1.15, 1);
    drawTallPalm(320, 1148, 360, 578, 0.84, 1);
    drawTallPalm(984, 1160, 938, 368, 1.2, -1);
    drawTallPalm(898, 1145, 862, 542, 0.86, -1);

    drawKidWithBike(506, 1076, 1.18);
    drawWalkingChild(586, 1044, 0.98);
    drawWalkingChild(468, 1018, 0.72);

    // =========================================================================
    // LAYER 5: RAZOR-CRISP SANCTUARY MATTE BORDER MASK + GOLD DOUBLE RULING!
    // (Painted LAST so zero watercolor glaze ever bleeds outside the tall sanctuary!)
    // =========================================================================
    solid("#172b32", 255);
    brush.rect(0, 0, 1200, P.y);                                // top matte bar
    brush.rect(0, P.y + P.h, 1200, 1200 - (P.y + P.h));         // bottom matte bar
    brush.rect(0, 0, P.x, 1200);                                // left matte bar
    brush.rect(P.x + P.w, 0, 1200 - (P.x + P.w), 1200);         // right matte bar
    brush.noWash();

    brush.noFill(); brush.noWash();
    brush.set("rotring", "#e0ab54", 0.46);
    brush.rect(P.x - 6, P.y - 6, P.w + 12, P.h + 12);
    brush.set("2H", "#8f7752", 0.36);
    brush.rect(P.x - 14, P.y - 14, P.w + 28, P.h + 28);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
