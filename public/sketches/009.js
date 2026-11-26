(function () {
  // Scene 009: Morning Broadsheet & Kopi O Kaw (Surat Khabar Pagi & Kopi O)
  // Style: Bottle-Green Monospace Broadsheet ASCII (Ref 079) — Poetic Chiaroscuro Edition

  const CW = 16;
  const CH = 24;
  const COLS = 72;
  const ROWS = 48;
  const MX = 24;
  const MY = 24;

  const PAPER = "#F6EEDB";
  const JADE = "#264F3D";
  const JADE_MID = "#3C6E59";
  const JADE_LIGHT = "#6E9683";
  const ESPRESSO = "#20140E";
  const GOLD_SUN = "#C6983E";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function cellX(c) {
    return MX + c * CW + CW / 2;
  }
  function cellY(r) {
    return MY + r * CH + CH / 2;
  }

  function drawGlyph(g, cx, cy) {
    if (g === ".") {
      brush.line(cx, cy + 5, cx + 1.0, cy + 5.8);
    } else if (g === ",") {
      brush.line(cx + 0.6, cy + 3, cx - 1.6, cy + 8.5);
    } else if (g === "'") {
      brush.line(cx + 0.5, cy - 8, cx - 1.0, cy - 3);
    } else if (g === ":") {
      brush.line(cx, cy - 4.5, cx + 1.0, cy - 3.6);
      brush.line(cx, cy + 4.5, cx + 1.0, cy + 5.4);
    } else if (g === ";") {
      brush.line(cx, cy - 4.5, cx + 1.0, cy - 3.6);
      brush.line(cx + 0.6, cy + 3, cx - 1.6, cy + 8.5);
    } else if (g === "-") {
      brush.line(cx - 4.6, cy, cx + 4.6, cy);
    } else if (g === "=") {
      brush.line(cx - 5.0, cy - 3, cx + 5.0, cy - 3);
      brush.line(cx - 5.0, cy + 3, cx + 5.0, cy + 3);
    } else if (g === "~") {
      brush.spline(
        [[cx - 6, cy + 1.2], [cx - 2, cy - 2.4], [cx + 2, cy + 2.4], [cx + 6, cy - 1.2]],
        0.8
      );
    } else if (g === "|") {
      brush.line(cx, cy - 8.5, cx, cy + 8.5);
    } else if (g === "!") {
      brush.line(cx, cy - 8.5, cx, cy + 2);
      brush.line(cx, cy + 6, cx + 1.0, cy + 6.8);
    } else if (g === "/") {
      brush.line(cx - 4.5, cy + 8, cx + 4.5, cy - 8);
    } else if (g === "\\") {
      brush.line(cx - 4.5, cy - 8, cx + 4.5, cy + 8);
    } else if (g === "+") {
      brush.line(cx - 4.8, cy, cx + 4.8, cy);
      brush.line(cx, cy - 6.5, cx, cy + 6.5);
    } else if (g === "(") {
      brush.spline([[cx + 2.5, cy - 8.5], [cx - 3.2, cy], [cx + 2.5, cy + 8.5]], 0.7);
    } else if (g === ")") {
      brush.spline([[cx - 2.5, cy - 8.5], [cx + 3.2, cy], [cx - 2.5, cy + 8.5]], 0.7);
    } else if (g === "#") {
      brush.line(cx - 2.8, cy - 7.8, cx - 2.8, cy + 7.8);
      brush.line(cx + 2.8, cy - 7.8, cx + 2.8, cy + 7.8);
      brush.line(cx - 5.8, cy - 2.8, cx + 5.8, cy - 2.8);
      brush.line(cx - 5.8, cy + 2.8, cx + 5.8, cy + 2.8);
    } else if (g === "@") {
      brush.circle(cx, cy, 5.4);
      brush.circle(cx, cy, 2.2);
    } else if (g === "*") {
      brush.line(cx - 4.2, cy, cx + 4.2, cy);
      brush.line(cx - 3.2, cy - 4.8, cx + 3.2, cy + 4.8);
      brush.line(cx - 3.2, cy + 4.8, cx + 3.2, cy - 4.8);
    } else if (g === "%") {
      brush.line(cx - 4.5, cy + 7, cx + 4.5, cy - 7);
      brush.circle(cx - 3, cy - 4, 1.8);
      brush.circle(cx + 3, cy + 4, 1.8);
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(909);
    noiseSeed(909);
    background(PAPER);

    const sunPass = [];
    const lightPass = [];
    const mainPass = [];
    const boldPass = [];
    const espressoPass = [];

    // Dramatic diagonal golden morning sunbeam slicing cleanly from upper-left timber shutters!
    function inSunbeam(c, r) {
      const center = 14 + r * 0.96;
      return Math.abs(c - center) < 10.5;
    }

    const occupied = new Set();
    const put = (bucket, c, r, g) => {
      if (c < 1 || c >= COLS - 1 || r < 1 || r >= ROWS - 1) return;
      occupied.add(c + "," + r);
      bucket.push([g, cellX(c), cellY(r)]);
    };

    // ===== 1. BROADSHEET COLUMN MARGIN BORDER =====
    for (let c = 1; c < COLS - 1; c++) {
      boldPass.push([c === 1 || c === COLS - 2 ? "+" : "=", cellX(c), cellY(1)]);
      boldPass.push([c === 1 || c === COLS - 2 ? "+" : "=", cellX(c), cellY(ROWS - 2)]);
      occupied.add(c + ",1");
      occupied.add(c + "," + (ROWS - 2));
    }
    for (let r = 2; r < ROWS - 2; r++) {
      boldPass.push(["|", cellX(1), cellY(r)]);
      boldPass.push(["|", cellX(COLS - 2), cellY(r)]);
      occupied.add("1," + r);
      occupied.add((COLS - 2) + "," + r);
    }

    // ===== 2. HERO: CLASSIC THICK KOPITIAM CUP & SAUCER OF KOPI O KAW (LEFT-CENTER) =====
    const cupC = 22;
    const cupTopR = 25;
    const cupBotR = 35;

    // Clean elliptical porcelain rim strictly enclosing the steaming pitch-black Kopi O Kaw!
    for (let r = cupTopR - 2; r <= cupTopR + 2; r++) {
      for (let c = cupC - 11; c <= cupC + 11; c++) {
        const d = Math.hypot((c - cupC) / 10.5, (r - cupTopR) / 2.2);
        if (d <= 0.82) {
          put(espressoPass, c, r, d < 0.45 ? "@" : "#");
        } else if (d <= 1.06) {
          const g = Math.abs(r - cupTopR) === 0 ? (c < cupC ? "(" : ")") : "=";
          put(boldPass, c, r, g);
        }
      }
    }
    // Delicate light glint on glossy black coffee surface
    put(sunPass, cupC - 5, cupTopR, "~");
    put(sunPass, cupC - 4, cupTopR, "-");

    // Tapered thick white-and-jade porcelain cup body
    for (let r = cupTopR + 3; r <= cupBotR; r++) {
      const t = (r - (cupTopR + 3)) / (cupBotR - (cupTopR + 3));
      const hw = lerp(10.2, 6.4, pow(t, 1.15));
      const leftC = Math.round(cupC - hw);
      const rightC = Math.round(cupC + hw);
      put(boldPass, leftC, r, "\\");
      put(boldPass, rightC, r, "/");
      for (let c = leftC + 1; c < rightC; c++) {
        if (r === cupBotR) {
          put(boldPass, c, r, "=");
        } else if (r === cupTopR + 4) {
          put(boldPass, c, r, "="); // iconic green kopitiam rim band!
        } else if (r === cupTopR + 7 && (c === cupC - 4 || c === cupC || c === cupC + 4)) {
          put(boldPass, c, r, "*"); // classic jade floral stamp motif!
        } else if (c > cupC + 2) {
          put(mainPass, c, r, c > cupC + 5 ? "#" : ";");
        } else {
          put(lightPass, c, r, (c + r) % 3 === 0 ? "." : "'");
        }
      }
    }

    // Thick rounded porcelain cup ear handle
    for (const [hc, hr, hg] of [
      [cupC + 11, 28, "-"], [cupC + 12, 28, "-"], [cupC + 13, 29, "\\"],
      [cupC + 14, 30, ")"], [cupC + 14, 31, ")"], [cupC + 13, 32, "/"],
      [cupC + 12, 33, "-"], [cupC + 11, 33, "-"], [cupC + 10, 33, "-"],
    ]) {
      put(boldPass, hc, hr, hg);
    }

    // Wide matching green-rimmed kopitiam saucer + deep espresso contact shadow!
    for (let r = cupBotR - 1; r <= cupBotR + 5; r++) {
      for (let c = cupC - 16; c <= cupC + 16; c++) {
        if (occupied.has(c + "," + r)) continue;
        const d = Math.hypot((c - cupC) / 15.5, (r - (cupBotR + 1.2)) / 3.6);
        if (d >= 0.84 && d <= 1.06) {
          const g = Math.abs(r - (cupBotR + 1)) <= 1 ? (c < cupC ? "(" : ")") : "=";
          put(boldPass, c, r, g);
        } else if (d < 0.84 && r > cupBotR) {
          put(r === cupBotR + 1 ? espressoPass : mainPass, c, r, r === cupBotR + 1 ? "#" : "-");
        }
      }
    }
    // Deep saucer shadow cast rightward across marble table
    for (let r = cupBotR + 3; r <= cupBotR + 6; r++) {
      for (let c = cupC + 3; c <= cupC + 20; c++) {
        if (occupied.has(c + "," + r)) continue;
        const d = Math.hypot((c - (cupC + 8)) / 12, (r - (cupBotR + 4.6)) / 1.9);
        if (d <= 1.0) put(espressoPass, c, r, d < 0.62 ? "#" : ":");
      }
    }

    // Billowing undulating coffee steam tildes (~) rising gracefully up through the golden morning sunbeam!
    const steamCols = [
      { baseC: cupC - 4, amp: 2.2, phase: 0 },
      { baseC: cupC + 1, amp: 2.5, phase: 95 },
      { baseC: cupC + 5, amp: 1.9, phase: 195 },
    ];
    for (const st of steamCols) {
      for (let r = 8; r <= cupTopR - 3; r++) {
        const sc = Math.round(st.baseC + sin(r * 28 + st.phase) * st.amp);
        put(r < 14 ? mainPass : boldPass, sc, r, r % 2 === 0 ? "~" : "(");
        if (r % 3 === 0) put(lightPass, sc + 1, r, "~");
      }
    }

    // ===== 3. HERO: FOLDED MORNING BROADSHEET NEWSPAPER (RIGHT-LOWER ON TABLE) =====
    const nL = 42, nR = 67, nT = 24, nB = 43;
    for (let r = nT; r <= nB; r++) {
      for (let c = nL; c <= nR; c++) {
        if (r === nT || r === nB) {
          put(boldPass, c, r, c === nL || c === nR ? "+" : "=");
        } else if (c === nL || c === nR) {
          put(boldPass, c, r, "|");
        } else if (r === nT + 2) {
          put(boldPass, c, r, c > nL + 2 && c < nR - 2 ? "#" : " ");
        } else if (r === nT + 3) {
          put(boldPass, c, r, "-");
        } else if (c === Math.floor((nL + nR) / 2)) {
          put(boldPass, c, r, "|");
        } else if (r >= nT + 5 && r <= nT + 10 && c > nL + 1 && c < Math.floor((nL + nR) / 2) - 1) {
          put(mainPass, c, r, (c + r) % 2 === 0 ? "%" : ":");
        } else if (r >= nT + 5 && r < nB - 1) {
          if ((c - nL) % 5 === 0) {
            occupied.add(c + "," + r);
          } else {
            put(r % 4 === 0 ? mainPass : lightPass, c, r, r % 4 === 0 ? "=" : "-");
          }
        } else {
          occupied.add(c + "," + r);
        }
      }
    }
    for (let c = nL + 2; c <= nR; c++) put(boldPass, c, nB + 1, "=");

    // ===== 4. READING SPECTACLES (CERMIN MATA) RESTING CLEANLY ON THE MARBLE TABLE! =====
    const drawLens = (lc, lr) => {
      const pts = [
        [lc - 2, lr - 2, "-"], [lc - 1, lr - 2, "-"], [lc, lr - 2, "-"], [lc + 1, lr - 2, "-"], [lc + 2, lr - 2, "-"],
        [lc - 3, lr - 1, "/"], [lc + 3, lr - 1, "\\"],
        [lc - 3, lr, "|"],     [lc + 3, lr, "|"],
        [lc - 3, lr + 1, "\\"],[lc + 3, lr + 1, "/"],
        [lc - 2, lr + 2, "-"], [lc - 1, lr + 2, "-"], [lc, lr + 2, "-"], [lc + 1, lr + 2, "-"], [lc + 2, lr + 2, "-"],
      ];
      for (const [c, r, g] of pts) put(espressoPass, c, r, g);
      put(sunPass, lc - 1, lr - 1, "'");
      for (let rr = lr - 1; rr <= lr + 1; rr++) {
        for (let cc = lc - 2; cc <= lc + 2; cc++) occupied.add(cc + "," + rr);
      }
    };
    drawLens(47, 21);
    drawLens(56, 21);
    put(espressoPass, 51, 20, "-");
    put(espressoPass, 52, 20, "-");
    // Folded gold-wire temple arms resting diagonally on the table
    for (let k = 1; k <= 6; k++) {
      put(espressoPass, 43 - k, 20 - Math.floor(k / 2), "\\");
      put(espressoPass, 60 + k, 20 - Math.floor(k / 2), "/");
    }

    // ===== 5. DEEP SHADED KOPITIAM WALL, SHUTTERS & MARBLE TABLE (DRAMATIC SUNBEAM CHIAROSCURO!) =====
    const tableHorizon = 17;
    for (let r = 2; r < ROWS - 2; r++) {
      for (let c = 2; c < COLS - 2; c++) {
        if (occupied.has(c + "," + r)) continue;
        const beam = inSunbeam(c, r);

        if (r < tableHorizon) {
          if (beam) {
            // Radiant diagonal morning sunbeam — sparse floating golden dust motes!
            if ((c * 3 + r * 5) % 15 === 0) sunPass.push(["*", cellX(c), cellY(r)]);
            else if ((c + r * 2) % 21 === 0) sunPass.push([".", cellX(c), cellY(r)]);
          } else if (c < 14) {
            // Deep shadowed wooden louvered kopitiam shutters on far left!
            boldPass.push([r % 2 === 0 ? "=" : "#", cellX(c), cellY(r)]);
          } else if (c > 47 && r > 3 && r < 14) {
            // Antique kopitiam wall mirror with faded gold calligraphic dashes
            const isFrame = r === 4 || r === 13 || c === 48 || c === 67;
            if (isFrame) boldPass.push(["+", cellX(c), cellY(r)]);
            else if (r === 7 && c > 51 && c < 64 && c % 2 === 0) sunPass.push(["=", cellX(c), cellY(r)]);
            else mainPass.push([(c + r) % 2 === 0 ? ":" : ";", cellX(c), cellY(r)]);
          } else {
            // Richly shadowed retro kopitiam mosaic wall tiles framing the sunbeam!
            const g = c % 4 === 0 ? "|" : r % 3 === 0 ? "=" : (c + r) % 2 === 0 ? "#" : ";";
            (c > 34 ? boldPass : mainPass).push([g, cellX(c), cellY(r)]);
          }
        } else if (r === tableHorizon) {
          boldPass.push([beam ? "-" : "=", cellX(c), cellY(r)]);
        } else {
          // Cool cream marble tabletop surface
          if (beam) {
            if ((c * 7 + r * 3) % 19 === 0) sunPass.push([".", cellX(c), cellY(r)]);
          } else {
            const vein = Math.abs(sin(c * 14 + r * 9)) > 0.92;
            if (vein) mainPass.push(["~", cellX(c), cellY(r)]);
            else if ((c + r) % 2 === 0) mainPass.push([r > 39 ? ";" : ":", cellX(c), cellY(r)]);
            else if (r > 41) lightPass.push([",", cellX(c), cellY(r)]);
          }
        }
      }
    }

    brush.noFill();
    brush.noWash();
    brush.noHatch();

    brush.set("pen", GOLD_SUN, 0.72);
    for (const [g, x, y] of sunPass) drawGlyph(g, x, y);

    brush.set("pen", JADE_LIGHT, 0.6);
    for (const [g, x, y] of lightPass) drawGlyph(g, x, y);

    brush.set("pen", JADE_MID, 0.85);
    for (const [g, x, y] of mainPass) drawGlyph(g, x, y);

    brush.set("pen", JADE, 1.08);
    for (const [g, x, y] of boldPass) drawGlyph(g, x, y);

    brush.set("pen", ESPRESSO, 1.28);
    for (const [g, x, y] of espressoPass) drawGlyph(g, x, y);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
