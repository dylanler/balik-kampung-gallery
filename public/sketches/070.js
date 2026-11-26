(function () {
  // Scene 070: 3 AM Acoustic Guitar Lepak Session (Lepak Gitar Akustik 3 Pagi)
  // Style: Nocturnal Acoustic-Chord Spectrogram (inspired by BrushArena 018)

  const L = 46;
  const R = 1154;
  const T = 188;
  const B = 1012;

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function drawPaperMat() {
    brush.noStroke();
    brush.wash("#b5a58e", 38);
    brush.rect(L + 3, T + 7, R - L + 1, B - T);
    brush.wash("#f0e1bf", 255);
    brush.rect(L, T, R - L, B - T);
    brush.noWash();

    brush.fill("#d5b987", 26);
    brush.fillBleed(0.24, "in");
    brush.fillTexture(0.48, 0.14);
    brush.rect(L + 1, T + 1, R - L - 2, B - T - 2);
    brush.noFill();
  }

  function drawPaperFibers() {
    for (const [ink, count] of [
      [color(115, 93, 62, 42), 240],
      [color(255, 247, 217, 115), 180]
    ]) {
      brush.set("2H", ink, 0.22);
      for (let i = 0; i < count; i++) {
        const x = random(L, R);
        const y = random(T, B);
        brush.line(x, y, x + random(1, 9), y + random(-1.4, 1.4));
      }
    }
  }

  function drawStrumTimeMarks() {
    // Crisp, tender 2H graphite time-ticks along the base like slow unhurried 3 AM guitar strums
    const graphite = color(82, 72, 60, 148);
    brush.set("2H", graphite, 0.36);
    for (let i = 0; i < 41; i++) {
      const x = L + 18 + i * 26.8 + random(-0.8, 0.8);
      const base = 958 + random(-1.6, 1.6);
      const h = i % 4 === 0 ? random(22, 30) : random(8, 14);
      brush.spline(
        [
          [x - 0.4, base - h, 0.2],
          [x, base - h * 0.48, 0.72],
          [x + random(-0.5, 0.5), base, 0.22]
        ],
        0.35
      );
    }
    brush.set("2H", color(110, 96, 76, 68), 0.26);
    for (let x = L - 2; x < R; x += random(24, 42)) {
      brush.line(x, 958 + random(-0.6, 0.6), x + random(14, 30), 958);
    }
  }

  function centerAt(x, y) {
    return (
      y +
      5.2 * (noise(x * 0.0028, 9.2) - 0.5) +
      2.8 * (noise(x * 0.0042, y * 0.016) - 0.5)
    );
  }

  function ribbon(y, half, ink, opacity) {
    brush.noStroke();
    brush.fill(ink, opacity);
    brush.fillBleed(0.42, "in");
    brush.fillTexture(0.62, 0.08);
    brush.beginShape(0.75);
    for (let x = L - 40; x <= R + 40; x += 16) {
      const w = half * (0.86 + 0.26 * noise(x * 0.009, y));
      brush.vertex(x, centerAt(x, y) - w);
    }
    for (let x = R + 40; x >= L - 40; x -= 16) {
      const w = half * (0.86 + 0.26 * noise(x * 0.009, y + 22));
      brush.vertex(x, centerAt(x, y) + w);
    }
    brush.endShape(true);
    brush.noFill();
  }

  function tracks(y, spread, name, ink, count, weight, minLen, maxLen) {
    brush.set(name, ink, weight);
    for (let i = 0; i < count; i++) {
      const x = L - 80 + ((R - L + 100) * (i + random())) / count;
      const len = random(minLen, maxLen);
      const offset = constrain(randomGaussian(0, spread), -2.5 * spread, 2.5 * spread);
      const phase = random(1000);
      const pts = [];
      for (let j = 0; j <= 5; j++) {
        const t = j / 5;
        const xx = x + t * len;
        const yy =
          centerAt(xx, y) +
          offset +
          (noise(xx * 0.017, phase) - 0.5) * (1.5 + spread * 0.34);
        pts.push([xx, yy, 0.19 + Math.sin(Math.PI * t) * random(0.38, 0.84)]);
      }
      brush.spline(pts, 0.74);
    }
  }

  function harmonicBand(y, w, core, dust, graphite, opacity, n, pencilN) {
    ribbon(y, w * 1.9, dust, opacity * 0.62);
    ribbon(y + 0.8, w * 0.68, core, opacity);
    tracks(y, w * 0.94, "spray", dust, n, 0.48 + w * 0.048, 46, 162);
    tracks(y + 0.8, w * 0.82, "2B", color(graphite + "7c"), pencilN, 0.3, 38, 138);
    tracks(y, w * 0.42, "spray", core, Math.ceil(n * 0.65), 0.36, 34, 122);
  }

  function drawFundamentalBassChord() {
    ribbon(792, 68, "#4a648c", 38);
    ribbon(798, 52, "#2a4670", 72);
    ribbon(804, 36, "#162b4d", 118);
    ribbon(812, 22, "#161f33", 132);
    ribbon(782, 16, "#2c4c78", 92);

    tracks(796, 26, "spray", "#4a648c", 82, 1.15, 48, 178);
    tracks(802, 18, "spray", "#1f3e6b", 88, 0.88, 52, 180);
    tracks(812, 12, "spray", "#161f33", 92, 0.76, 44, 158);
    tracks(786, 14, "2B", color("#28304862"), 42, 0.46, 48, 145);
    tracks(824, 10, "spray", "#3e5273", 38, 0.56, 32, 120);
  }

  function drawMoonAndPalms() {
    const mx = 968;
    const my = 282;
    brush.noStroke();
    brush.fill("#f4dfb0", 125);
    brush.fillBleed(0.45, "out");
    brush.circle(mx, my, 46, 0.1);
    brush.noFill();

    brush.wash("#fff9e6", 248);
    brush.circle(mx, my, 21, 0.04);
    brush.wash("#f0e1bf", 252);
    brush.circle(mx + 9, my - 5, 18, 0.04);
    brush.noWash();
    brush.set("2H", "#b89f6d", 0.35);
    brush.arc(mx, my, 21, 105, 315);

    const palms = [
      { bx: 128, tx: 162, ty: 542, s: 1.0 },
      { bx: 186, tx: 215, ty: 612, s: 0.78 },
      { bx: 1058, tx: 1022, ty: 558, s: 0.95 }
    ];
    for (const p of palms) {
      brush.noFill();
      brush.set("2B", color(34, 48, 74, 155), 1.5 * p.s);
      brush.spline([[p.bx, 855], [(p.bx + p.tx) * 0.5 - 6, 705], [p.tx, p.ty]], 0.45);
      brush.set("HB", color(42, 58, 86, 140), 0.75 * p.s);
      for (let a = -155; a <= 35; a += 32) {
        const len = random(42, 68) * p.s;
        brush.spline(
          [
            [p.tx, p.ty],
            [p.tx + cos(a) * len * 0.55, p.ty + sin(a) * len * 0.55 - 8],
            [p.tx + cos(a) * len, p.ty + sin(a) * len + 18]
          ],
          0.5
        );
      }
    }
  }

  function drawPlasticChair(x, y, colHex, flip = 1) {
    push();
    translate(x, y);
    scale(flip, 1);
    brush.noStroke();
    brush.wash(colHex, 195);
    brush.rect(-23, -54, 42, 44);
    brush.rect(-25, -12, 52, 12);
    brush.noWash();
    brush.set("HB", colHex, 1.05);
    brush.line(-22, 0, -28, 56);
    brush.line(22, 0, 28, 56);
    brush.line(-10, 0, -14, 48);
    brush.line(10, 0, 14, 48);
    pop();
  }

  function drawQuietFriend(hx, hy, bodyPts, facing, armPts) {
    // Soulful, organic, tender midnight silhouette nestled harmoniously inside the bass chord!
    brush.noStroke();
    brush.wash("#142138", 215);
    brush.circle(hx, hy, 18.5, 0.08);
    // Natural neck bridge & softly sloping curved shoulders connecting head seamlessly to torso
    brush.rect(hx - 7, hy + 13, 14, 18);
    brush.beginShape(0.42);
    for (const [px, py] of bodyPts) brush.vertex(px, py);
    brush.endShape(true);
    brush.noWash();

    // Soft warm amber rim-light kissing the profile & shoulder facing the guitar & table!
    brush.set("HB", "#101a2e", 0.65);
    brush.circle(hx, hy, 18.5, 0.08);
    brush.set("cpencil", "#e8b468", 0.58);
    brush.spline([[hx + facing * 13, hy - 13], [hx + facing * 18, hy], [hx + facing * 11, hy + 15]], 0.4);
    if (armPts) {
      brush.set("2B", "#142138", 1.75);
      brush.spline(armPts, 0.45);
    }
  }

  function drawLepakCircleAndGuitar() {
    // Wide, gentle horizontal pool of warm amber corner-mamak lamplight (zero awkward round orange blob!)
    brush.noStroke();
    brush.fillBleed(0.55, "out");
    brush.fill("#d98e42", 42);
    brush.beginShape(0.6);
    brush.vertex(310, 742);
    brush.vertex(595, 705);
    brush.vertex(865, 742);
    brush.vertex(835, 818);
    brush.vertex(345, 818);
    brush.endShape(true);
    brush.fill("#f4dfb0", 62);
    brush.beginShape(0.6);
    brush.vertex(420, 755);
    brush.vertex(595, 728);
    brush.vertex(755, 755);
    brush.vertex(730, 808);
    brush.vertex(450, 808);
    brush.endShape(true);
    brush.noFill();

    // Hushed corner mamak awning beam & softly glowing dimmed fluorescent tube
    brush.set("2H", color(64, 78, 104, 138), 0.62);
    brush.line(315, 610, 845, 610);
    brush.line(335, 610, 335, 862);
    brush.line(825, 610, 825, 862);
    brush.noStroke();
    brush.wash("#fff4d4", 232);
    brush.rect(505, 612, 145, 7);
    brush.noWash();

    // Iconic Malaysian red & blue plastic chairs arranged around the corner table
    drawPlasticChair(388, 820, "#34598c", 1);
    drawPlasticChair(525, 828, "#b83838", 1);
    drawPlasticChair(718, 824, "#b83838", -1);
    drawPlasticChair(802, 818, "#34598c", -1);

    // Corner outdoor metal mamak table (x=588..716, y=796)
    brush.noStroke();
    brush.wash("#192942", 225);
    brush.rect(588, 796, 128, 10);
    brush.noWash();
    brush.set("HB", "#192942", 0.95);
    brush.line(604, 806, 616, 875);
    brush.line(700, 806, 688, 875);
    brush.line(606, 862, 698, 818);
    brush.line(698, 862, 606, 818);

    // Half-finished teh tarik glasses & glowing Nokia-era phone glint
    for (const [gx, gy] of [[612, 796], [648, 796], [686, 796]]) {
      brush.noStroke();
      brush.wash("#d98e42", 205);
      brush.rect(gx - 6, gy - 16, 12, 15);
      brush.wash("#f4dfb0", 238);
      brush.rect(gx - 6, gy - 20, 12, 4);
      brush.noWash();
      brush.set("2H", "#2a3c5c", 0.5);
      brush.rect(gx - 6, gy - 21, 12, 21);
    }
    brush.noStroke();
    brush.wash("#dce8f2", 238);
    brush.rect(662, 790, 14, 5);
    brush.noWash();

    // 3 quiet listening friends leaning peacefully around the corner table
    drawQuietFriend(
      404,
      726,
      [[372, 826], [380, 756], [422, 752], [446, 792], [430, 836]],
      1,
      [[422, 772], [448, 794], [468, 798]]
    );
    drawQuietFriend(
      718,
      728,
      [[690, 828], [696, 760], [734, 756], [748, 825]],
      -1,
      [[698, 774], [678, 794], [686, 754]]
    );
    drawQuietFriend(
      798,
      722,
      [[770, 825], [778, 754], [820, 752], [830, 822]],
      -1,
      null
    );

    // HERO CENTER-LEFT FRIEND CRADLING THE LUMINOUS HONEY-WOOD ACOUSTIC GUITAR!
    drawQuietFriend(
      534,
      718,
      [[490, 834], [500, 746], [554, 744], [568, 818], [512, 840]],
      1,
      [[548, 760], [574, 768], [595, 756]]
    );

    // THE HONEY-WOOD ACOUSTIC GUITAR (Glowing warmly at the acoustic heart!)
    push();
    translate(534, 782);
    rotate(-22);
    brush.noStroke();
    brush.wash("#d98e42", 252);
    brush.circle(-18, 2, 30, 0.06);
    brush.circle(16, 0, 23, 0.06);
    brush.wash("#f4dfb0", 195);
    brush.circle(-20, -2, 20, 0.1);
    brush.circle(14, -2, 15, 0.1);
    brush.noWash();

    brush.set("HB", "#4a2810", 0.95);
    brush.circle(-18, 2, 30, 0.05);
    brush.circle(16, 0, 23, 0.05);
    brush.noStroke();
    brush.wash("#24140a", 252);
    brush.circle(2, 0, 10, 0.06);
    brush.rect(-34, -10, 6, 20);
    brush.wash("#5e3418", 250);
    brush.rect(36, -5, 68, 10);
    brush.wash("#3b200e", 252);
    brush.rect(104, -8, 18, 16);
    brush.noWash();

    brush.set("2H", "#fff6dc", 0.38);
    for (let s = -3; s <= 3; s += 2) brush.line(-32, s, 108, s * 0.7);
    pop();

    // Shimmering vertical acoustic chord overtones rising delicately off the soundhole!
    for (let i = 0; i < 12; i++) {
      const rx = 512 + i * 13 + random(-4, 4);
      const col = i % 2 === 0 ? color(217, 142, 66, 92) : color(244, 223, 176, 118);
      brush.set("spray", col, 0.52);
      brush.spline(
        [
          [rx, 765],
          [rx + random(-7, 7), 610],
          [rx + random(-11, 11), 450],
          [rx + random(-9, 9), 295]
        ],
        0.7
      );
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(7018);
    noiseSeed(7018);
    background("#d8cdb9");

    drawPaperMat();
    brush.clip([L, T, R, B]);
    drawPaperFibers();
    drawStrumTimeMarks();

    harmonicBand(308, 2.2, "#c9a660", "#e6c982", "#b5a074", 12, 15, 6);
    harmonicBand(390, 3.6, "#d98e42", "#e8b36b", "#b88a50", 19, 24, 9);
    harmonicBand(476, 4.8, "#948d7e", "#b5aa94", "#7e786c", 23, 28, 11);
    harmonicBand(564, 6.2, "#62788f", "#8ba0b2", "#58687a", 31, 38, 15);
    harmonicBand(658, 8.8, "#38567c", "#6480a0", "#455a74", 46, 54, 21);

    drawFundamentalBassChord();
    drawMoonAndPalms();
    drawLepakCircleAndGuitar();

    brush.noClip();
    brush.noFill();
    brush.set("2H", color(105, 88, 68, 85), 0.28);
    brush.rect(L, T, R - L, B - T);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
