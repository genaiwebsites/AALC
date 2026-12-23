/**
 * Engraved Indian judiciary and legal chamber hero illustrations, computed at build time.
 * Every stroke belongs strictly to the architectural form, columns, or judicial emblems—
 * dense copperplate linework (`k` luminous gold, `--gold` primary, `t` hairline hatching,
 * and `f` solid `#0a2039` occlusion fills) with zero stray wires outside each subject.
 */
type P = [number, number];
const n = (v: number) => String(Math.round(v * 10) / 10);
const rect = (x: number, y: number, w: number, h: number) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;
const circ = (cx: number, cy: number, r: number) =>
  `M${n(cx + r)} ${n(cy)}A${n(r)} ${n(r)} 0 1 1 ${n(cx - r)} ${n(cy)}A${n(r)} ${n(r)} 0 1 1 ${n(cx + r)} ${n(cy)}`;
const ell = (cx: number, cy: number, rx: number, ry: number) =>
  `M${n(cx + rx)} ${n(cy)}A${n(rx)} ${n(ry)} 0 1 1 ${n(cx - rx)} ${n(cy)}A${n(rx)} ${n(ry)} 0 1 1 ${n(cx + rx)} ${n(cy)}`;
const seg = (a: P, b: P) => `M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}`;
const range = (c: number) => Array.from({ length: c }, (_, i) => i);

let k = 0;
const path = (d: string, cls = '') =>
  `<path pathLength="1" style="--i:${k++}"${cls ? ` class="${cls}"` : ''} d="${d}"/>`;

/** Draws a traditional Indian Lotus + Brass Kalasha urn finial crowning a dome at `(cx, baseY)`. */
function kalashaFinial(cx: number, baseY: number, scale = 1) {
  const s = scale;
  const x = (dx: number) => n(cx + dx * s);
  const y = (dy: number) => n(baseY + dy * s);
  return path(
    `M${x(-8)} ${y(0)}h${n(16 * s)}l-3 -4.5h${n(-10 * s)}Z` +
      `M${x(-4.5)} ${y(-4.5)}C${x(-7.5)} ${y(-8)} ${x(-6)} ${y(-13)} ${x(-2.5)} ${y(-14.5)}` +
      `H${x(2.5)}C${x(6)} ${y(-13)} ${x(7.5)} ${y(-8)} ${x(4.5)} ${y(-4.5)}Z` +
      `M${x(-2.5)} ${y(-14.5)}L${x(0)} ${y(-25)}L${x(2.5)} ${y(-14.5)}Z`,
    'k f',
  );
}

/** Draws a fluted Indo-Classical column centered at `cx` with Corinthian volute capital & Attic base. */
function column(cx: number, topY: number, botY: number, rBot: number, rTop: number, cls = 'k f') {
  let out = '';
  const capH = 14;
  const baseH = 10;
  const shaftTop = topY + capH;
  const shaftBot = botY - baseH;
  out += path(
    `M${n(cx - rBot)} ${n(shaftBot)}C${n(cx - rBot - 0.9)} ${n((shaftBot + shaftTop) / 2)} ${n(cx - rTop)} ${n(shaftTop + 26)} ${n(cx - rTop)} ${n(shaftTop)}` +
      `H${n(cx + rTop)}C${n(cx + rTop)} ${n(shaftTop + 26)} ${n(cx + rBot + 0.9)} ${n((shaftBot + shaftTop) / 2)} ${n(cx + rBot)} ${n(shaftBot)}Z`,
    cls,
  );
  out += path(
    rect(cx - rBot - 4.5, botY - 5, (rBot + 4.5) * 2, 5) +
      rect(cx - rBot - 2.5, botY - baseH, (rBot + 2.5) * 2, 5),
    cls,
  );
  out += path(
    rect(cx - rTop - 1.5, shaftTop - 3, (rTop + 1.5) * 2, 3) +
      `M${n(cx - rTop - 4.5)} ${n(topY + 5)}h${n((rTop + 4.5) * 2)}l-4.5 6h${n(-(rTop * 2))}Z` +
      rect(cx - rTop - 6, topY, (rTop + 6) * 2, 5),
    cls,
  );
  out += path(circ(cx - rTop - 3.5, topY + 7.5, 2.2) + circ(cx + rTop + 3.5, topY + 7.5, 2.2), 'k');
  out += path(
    range(7)
      .map((j) => {
        const u = Math.sin(((j - 3) / 4) * 1.38);
        return `M${n(cx + u * rBot)} ${n(shaftBot)}L${n(cx + u * rTop)} ${n(shaftTop)}`;
      })
      .join(''),
    't',
  );
  return out;
}

/** Draws a classic brass balance scale suspended from `(cx, topY)` with filigree beam & chains. */
function balanceScale(cx: number, topY: number, hw: number, drop: number, panW: number) {
  let out = '';
  const lx = cx - hw;
  const rx = cx + hw;
  const panY = topY + drop;

  out += path(
    circ(cx, topY, 3.6) +
      `M${n(cx)} ${n(topY - 3.6)}v-6` +
      `M${n(lx)} ${n(topY)}C${n(lx + hw * 0.35)} ${n(topY - 8)} ${n(cx - hw * 0.35)} ${n(topY + 2)} ${n(cx)} ${n(topY - 1)}` +
      `C${n(cx + hw * 0.35)} ${n(topY + 2)} ${n(rx - hw * 0.35)} ${n(topY - 8)} ${n(rx)} ${n(topY)}` +
      circ(lx, topY, 2.2) +
      circ(rx, topY, 2.2),
    'k f',
  );
  out += path(
    `M${n(lx)} ${n(topY + 2)}L${n(lx - panW)} ${n(panY)}M${n(lx)} ${n(topY + 2)}L${n(lx)} ${n(panY)}M${n(lx)} ${n(topY + 2)}L${n(lx + panW)} ${n(panY)}` +
      `M${n(rx)} ${n(topY + 2)}L${n(rx - panW)} ${n(panY)}M${n(rx)} ${n(topY + 2)}L${n(rx)} ${n(panY)}M${n(rx)} ${n(topY + 2)}L${n(rx + panW)} ${n(panY)}`,
    't',
  );
  out += path(
    `M${n(lx - panW - 2.5)} ${n(panY)}h${n((panW + 2.5) * 2)}q${n(-(panW + 2.5))} 11 ${n(-(panW + 2.5) * 2)} 0Z` +
      `M${n(rx - panW - 2.5)} ${n(panY)}h${n((panW + 2.5) * 2)}q${n(-(panW + 2.5))} 11 ${n(-(panW + 2.5) * 2)} 0Z`,
    'k f',
  );
  out += path(
    `M${n(lx - panW)} ${n(panY + 3.5)}q${n(panW)} 4 ${n(panW * 2)} 0M${n(rx - panW)} ${n(panY + 3.5)}q${n(panW)} 4 ${n(panW * 2)} 0`,
    't',
  );
  return out;
}

/** Draws Blindfolded Lady Justice (Nyaya Devi) centered at `cx`, pedestal resting cleanly on `baseY`. */
function ladyJusticeFigure(cx: number, baseY: number, scale = 1, showPedestal = true) {
  let out = '';
  const sx = (dx: number) => cx + dx * scale;
  const sy = (dy: number) => baseY + dy * scale;

  if (showPedestal) {
    out += path(
      rect(sx(-38), sy(-14), 76, 14) +
        rect(sx(-32), sy(-20), 64, 6) +
        rect(sx(-28), sy(-56), 56, 36) +
        rect(sx(-34), sy(-64), 68, 8),
      'k f',
    );
    out += path(
      rect(sx(-20), sy(-49), 40, 22) +
        rect(sx(-17), sy(-46), 34, 16) +
        `M${n(sx(-12))} ${n(sy(-39))}h24M${n(sx(-9))} ${n(sy(-34))}h18`,
      't',
    );
  }
  const fy = showPedestal ? -64 : 0;

  out += path(
    `M${n(sx(-23))} ${n(sy(fy))}L${n(sx(-15))} ${n(sy(fy - 78))}C${n(sx(-19))} ${n(sy(fy - 94))} ${n(sx(-17))} ${n(sy(fy - 114))} ${n(sx(-12))} ${n(sy(fy - 122))}H${n(sx(12))}` +
      `C${n(sx(17))} ${n(sy(fy - 114))} ${n(sx(19))} ${n(sy(fy - 94))} ${n(sx(15))} ${n(sy(fy - 78))}L${n(sx(23))} ${n(sy(fy))}Z`,
    'k f',
  );
  out += path(
    `M${n(sx(-12))} ${n(sy(fy - 120))}Q${n(sx(0))} ${n(sy(fy - 94))} ${n(sx(15))} ${n(sy(fy - 76))}` +
      `M${n(sx(-14))} ${n(sy(fy - 86))}Q${n(sx(0))} ${n(sy(fy - 79))} ${n(sx(15))} ${n(sy(fy - 85))}` +
      `M${n(sx(-14))} ${n(sy(fy - 80))}Q${n(sx(0))} ${n(sy(fy - 73))} ${n(sx(15))} ${n(sy(fy - 79))}` +
      range(5)
        .map((j) => {
          const u = (j - 2) * 5.2;
          return `M${n(sx(u * 0.55))} ${n(sy(fy - 75))}C${n(sx(u * 0.8))} ${n(sy(fy - 45))} ${n(sx(u))} ${n(sy(fy - 20))} ${n(sx(u * 1.15))} ${n(sy(fy))}`;
        })
        .join(''),
    't',
  );

  out += path(
    `M${n(sx(-4.2))} ${n(sy(fy - 122))}v-7h8.4v7` +
      ell(sx(0), sy(fy - 139), 10 * scale, 12 * scale),
    'k f',
  );
  out += path(
    rect(sx(-10.2), sy(fy - 142.5), 20.4, 4.6) +
      `M${n(sx(10))} ${n(sy(fy - 140.5))}q${n(7 * scale)} ${n(2 * scale)} ${n(11 * scale)} ${n(7 * scale)}` +
      `M${n(sx(10))} ${n(sy(fy - 138.5))}q${n(8 * scale)} ${n(-1 * scale)} ${n(13 * scale)} ${n(2.5 * scale)}` +
      `M${n(sx(-9.5))} ${n(sy(fy - 145))}q${n(9.5 * scale)} ${n(-8 * scale)} ${n(19 * scale)} 0`,
    'k f',
  );

  out += path(
    `M${n(sx(-15))} ${n(sy(fy - 116))}L${n(sx(-43))} ${n(sy(fy - 133))}L${n(sx(-47))} ${n(sy(fy - 137))}` +
      `M${n(sx(-14))} ${n(sy(fy - 108))}L${n(sx(-43))} ${n(sy(fy - 127))}`,
    'k',
  );
  out += balanceScale(sx(-48), sy(fy - 137), 23 * scale, 33 * scale, 9.5 * scale);

  out += path(
    `M${n(sx(15))} ${n(sy(fy - 116))}L${n(sx(35))} ${n(sy(fy - 92))}L${n(sx(39))} ${n(sy(fy - 96))}` +
      `M${n(sx(14))} ${n(sy(fy - 108))}L${n(sx(34))} ${n(sy(fy - 87))}`,
    'k',
  );
  const swX = sx(39);
  out += path(
    `M${n(swX - 2.6)} ${n(sy(fy - 92))}L${n(swX)} ${n(sy(fy))}L${n(swX + 2.6)} ${n(sy(fy - 92))}Z` +
      `M${n(swX - 10.5)} ${n(sy(fy - 92))}h${n(21 * scale)}` +
      rect(swX - 1.5 * scale, sy(fy - 108), 3 * scale, 16 * scale) +
      circ(swX, sy(fy - 110.5), 3 * scale),
    'k f',
  );
  out += path(`M${n(swX)} ${n(sy(fy - 88))}v${n(76 * scale)}`, 't');
  return out;
}

/** Draws Ceremonial Judge's Gavel, Sounding Block & optional Ribbed Bound Law Reports. */
function gavelAndBrief(cx: number, baseY: number, scale = 1, showBooks = true, tiltDeg = -22) {
  let out = '';
  const sx = (dx: number) => cx + dx * scale;
  const sy = (dy: number) => baseY + dy * scale;

  if (showBooks) {
    out += path(
      rect(sx(-64), sy(-16), 128, 16) +
        rect(sx(-57), sy(-32), 114, 16) +
        rect(sx(-50), sy(-46), 100, 14),
      'k f',
    );
    out += path(
      `M${n(sx(-48))} ${n(sy(-8))}h96M${n(sx(-43))} ${n(sy(-24))}h86M${n(sx(-38))} ${n(sy(-39))}h76` +
        `M${n(sx(-52))} ${n(sy(-16))}v16M${n(sx(52))} ${n(sy(-16))}v16` +
        `M${n(sx(-46))} ${n(sy(-32))}v16M${n(sx(46))} ${n(sy(-32))}v16` +
        `M${n(sx(-40))} ${n(sy(-46))}v14M${n(sx(40))} ${n(sy(-46))}v14`,
      't',
    );
  }
  const by = showBooks ? -46 : 0;

  out += path(
    rect(sx(-38), sy(by - 10), 76, 10) +
      rect(sx(-29), sy(by - 18), 58, 8),
    'k f',
  );
  out += path(`M${n(sx(-24))} ${n(sy(by - 14))}h48M${n(sx(-32))} ${n(sy(by - 5))}h64`, 't');

  const rad = (tiltDeg * Math.PI) / 180;
  const cos = Math.cos(rad), sin = Math.sin(rad);
  const hx = sx(-12), hy = sy(by - 52);
  const pt = (lx: number, ly: number): P => [hx + (lx * cos - ly * sin) * scale, hy + (lx * sin + ly * cos) * scale];
  const poly = (pts: [number, number][], cls = 'k f') =>
    path('M' + pts.map(([a, b]) => { const [px, py] = pt(a, b); return `${n(px)} ${n(py)}`; }).join('L') + 'Z', cls);

  out += poly([[12, -3.2], [32, -4.5], [58, -3.4], [74, -5.8], [82, -3.5], [82, 3.5], [74, 5.8], [58, 3.4], [32, 4.5], [12, 3.2]]);
  out += path(seg(pt(24, -4), pt(24, 4)) + seg(pt(58, -3.4), pt(58, 3.4)) + seg(pt(72, -5.4), pt(72, 5.4)), 't');
  out += poly([[-24, -14], [24, -14], [24, 14], [-24, 14]]);
  out += poly([[-29, -16], [-24, -16], [-24, 16], [-29, 16]]);
  out += poly([[24, -16], [29, -16], [29, 16], [24, 16]]);
  out += path(
    seg(pt(-15, -14), pt(-15, 14)) + seg(pt(-10, -14), pt(-10, 14)) +
      seg(pt(10, -14), pt(10, 14)) + seg(pt(15, -14), pt(15, 14)) +
      seg(pt(-22, -6), pt(22, -6)) + seg(pt(-22, 6), pt(22, 6)),
    't',
  );
  return out;
}

/** Draws a vertical book spine stack `(cxBottomCenter, baseY)` of `count` upright leather law reports. */
function uprightLawStack(x0: number, baseY: number, volumes: [number, number][]) {
  let out = '';
  let x = x0;
  volumes.forEach(([w, h]) => {
    const y = baseY - h;
    out += path(rect(x, y, w, h), 'k f');
    out += path(
      `M${n(x + 2)} ${n(y + 14)}h${n(w - 4)}` +
        `M${n(x + 2)} ${n(y + 20)}h${n(w - 4)}` +
        `M${n(x + 2)} ${n(baseY - 18)}h${n(w - 4)}` +
        `M${n(x + 2)} ${n(baseY - 12)}h${n(w - 4)}` +
        `M${n(x + w / 2)} ${n(y + 28)}v${n(h - 54)}`,
      't',
    );
    x += w + 2;
  });
  return out;
}

/** Draws a precision rotated Fountain Pen centered at `(cx, cy)` angled at `deg` degrees. */
function fountainPen(cx: number, cy: number, scale = 1, deg = -35) {
  const rad = (deg * Math.PI) / 180;
  const cos = Math.cos(rad), sin = Math.sin(rad);
  const pt = (lx: number, ly: number): P => [cx + (lx * cos - ly * sin) * scale, cy + (lx * sin + ly * cos) * scale];
  const poly = (pts: [number, number][], cls = 'k f') =>
    path('M' + pts.map(([a, b]) => { const [px, py] = pt(a, b); return `${n(px)} ${n(py)}`; }).join('L') + 'Z', cls);

  let out = '';
  // Barrel body & blind cap
  out += poly([[-82, -5.2], [-66, -6.2], [28, -6.2], [28, 6.2], [-66, 6.2], [-82, 5.2]]);
  // Chased barrel guilloché rings & pocket clip on upper end
  out += path(
    seg(pt(-66, -6.2), pt(-66, 6.2)) +
      seg(pt(-58, -6.2), pt(-58, 6.2)) +
      seg(pt(-18, -6.2), pt(-18, 6.2)) +
      seg(pt(20, -6.2), pt(20, 6.2)) +
      seg(pt(-62, -2), pt(-12, -2)) +
      seg(pt(-62, 2), pt(-12, 2)),
    't',
  );
  // Gold pocket clip & finial ring
  out += poly([[-70, -6.2], [-22, -6.2], [-18, -9], [-68, -9]], 'k f');
  // Tapered grip section & collar
  out += poly([[28, -5.6], [48, -4.2], [48, 4.2], [28, 5.6]]);
  out += path(seg(pt(33, -5), pt(33, 5)) + seg(pt(37, -4.7), pt(37, 4.7)), 't');
  // Split gold fountain nib with breather hole
  out += poly([[48, -4.2], [64, -6.8], [84, 0], [64, 6.8], [48, 4.2]]);
  const hole = pt(63, 0);
  out += path(seg(pt(64, 0), pt(84, 0)) + circ(hole[0], hole[1], 1.8 * scale), 'k');
  return out;
}

/** Draws a 16-lobe scalloped brass/wax Chancery Seal Medallion with twin swallowtail ribbons. */
function waxSeal(cx: number, cy: number, r = 24) {
  let out = '';
  // Twin swallowtail ribbons extending cleanly beneath seal
  out += path(
    `M${n(cx - 11)} ${n(cy + r - 3)}l-8 ${n(r * 1.45)}l14 ${n(-r * 0.42)}l8 ${n(r * 0.42)}l-4 ${n(-r * 1.45)}` +
      `M${n(cx + 3)} ${n(cy + r - 3)}l-4 ${n(r * 1.55)}l11 ${n(-r * 0.42)}l12 ${n(r * 0.42)}l-8 ${n(-r * 1.55)}`,
    'k f',
  );
  // Serrated wax border outer ring
  const pts = range(32).map((i): P => {
    const a = (i / 32) * Math.PI * 2;
    const rad = i % 2 === 0 ? r : r * 0.87;
    return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
  });
  out += path('M' + pts.map(([px, py]) => `${n(px)} ${n(py)}`).join('L') + 'Z', 'k f');
  // Concentric engraved seal collars + inner justice balance crest
  out += path(
    circ(cx, cy, r * 0.72) + circ(cx, cy, r * 0.56) +
      `M${n(cx)} ${n(cy - r * 0.36)}v${n(r * 0.72)}M${n(cx - r * 0.34)} ${n(cy - r * 0.14)}h${n(r * 0.68)}`,
    't',
  );
  return out;
}

/**
 * Hero artwork generator for the flagship Homepage Supreme Court monument (`760x600`).
 */
export function homeMonument(): string {
  k = 0;
  const cx = 380;

  let back = '';
  back += path(
    `M${cx - 114} 170C${cx - 114} 92 ${cx - 60} 64 ${cx} 64C${cx + 60} 64 ${cx + 114} 92 ${cx + 114} 170Z`,
    'k f',
  );
  back += path(
    range(11)
      .map((i) => {
        const dx = (i - 5) * 20.5;
        return `M${n(cx + dx * 0.14)} 65C${n(cx + dx * 0.72)} 84 ${n(cx + dx)} 124 ${n(cx + dx)} 170`;
      })
      .join(''),
    't',
  );
  back += path(
    `M${cx - 98} 122Q${cx} 130 ${cx + 98} 122M${cx - 72} 92Q${cx} 98 ${cx + 72} 92`,
    't',
  );
  back += path(rect(cx - 26, 44, 52, 20), 'k f');
  back += path(range(4).map((i) => `M${cx - 16 + i * 10.6} 47v14`).join(''), 't');
  back += path(
    `M${cx - 20} 44C${cx - 20} 29 ${cx - 8} 25 ${cx} 25C${cx + 8} 25 ${cx + 20} 29 ${cx + 20} 44Z`,
    'k f',
  );
  back += kalashaFinial(cx, 25, 1.0);

  back += path(rect(cx - 132, 162, 264, 8), 'k f');
  back += path(rect(cx - 124, 170, 248, 62), 'k f');
  back += path(
    `M${cx - 124} 182H${cx + 124}` + range(23).map((i) => `M${cx - 114 + i * 10.4} 170v12`).join(''),
    't',
  );
  back += path(
    range(11)
      .map((i) => {
        const ax = cx - 98 + i * 19.6;
        return `M${n(ax - 5)} 224v-28a5 6.5 0 0 1 10 0v28zM${n(ax - 8.5)} 186v38M${n(ax + 8.5)} 186v38`;
      })
      .join(''),
    't',
  );

  let mid = '';
  [-1, 1].forEach((dir) => {
    const x0 = dir < 0 ? 64 : 532;
    const w = 164;
    const wingMid = x0 + w / 2;

    mid += path(rect(x0, 294, w, 152), 'k f');
    mid += path(rect(x0 - 8, 282, w + 16, 12), 'k f');
    mid += path(
      `M${n(x0)} 288H${n(x0 + w)}` + range(15).map((i) => `M${n(x0 + 6 + i * 10.8)} 282v12`).join(''),
      't',
    );
    mid += path(`M${n(x0)} 364H${n(x0 + w)}M${n(x0)} 369H${n(x0 + w)}`, 'k');

    range(4).forEach((b) => {
      const bx = x0 + 18 + b * 36.5;
      mid += path(
        `M${n(bx + 1)} 354v-36a8.5 9.5 0 0 1 17 0v36z` + `M${n(bx + 9.5)} 309v45M${n(bx + 1)} 334h17`,
        't',
      );
      mid += path(
        `M${n(bx)} 446v-54a9.5 11 0 0 1 19 0v54` + `M${n(bx - 2)} 392h23M${n(bx + 9.5)} 381v65`,
        b % 2 === 0 ? '' : 't',
      );
    });

    mid += path(rect(wingMid - 30, 232, 60, 50), 'k f');
    mid += path(
      `M${n(wingMid - 20)} 282v-40M${n(wingMid)} 282v-40M${n(wingMid + 20)} 282v-40` +
        `M${n(wingMid - 36)} 232h72l-6 -7h-60Z`,
      'k f',
    );
    mid += path(
      `M${n(wingMid - 28)} 225C${n(wingMid - 28)} 188 ${n(wingMid - 12)} 178 ${n(wingMid)} 178C${n(wingMid + 12)} 178 ${n(wingMid + 28)} 188 ${n(wingMid + 28)} 225Z`,
      'k f',
    );
    mid += path(
      range(5)
        .map((r) => {
          const rdx = (r - 2) * 10;
          return `M${n(wingMid + rdx * 0.16)} 179C${n(wingMid + rdx * 0.72)} 192 ${n(wingMid + rdx)} 206 ${n(wingMid + rdx)} 225`;
        })
        .join(''),
      't',
    );
    mid += kalashaFinial(wingMid, 178, 0.72);
  });

  mid += path(rect(cx - 160, 258, 320, 188), 'k f');
  [-1, 1].forEach((dir) => {
    [66, 122].forEach((off) => {
      const wx = cx + dir * off;
      mid += path(
        `M${wx - 9} 348v-42a9 10 0 0 1 18 0v42zM${wx} 296v52M${wx - 9} 324h18` +
          `M${wx - 9} 426v-56a9 9 0 0 1 18 0v56zM${wx} 361v65M${wx - 9} 394h18`,
        't',
      );
    });
  });
  mid += path(
    `M${cx - 24} 446v-90a24 26 0 0 1 48 0v90M${cx - 24} 358h48M${cx} 332v114M${cx - 14} 372v60M${cx + 14} 372v60`,
    'k',
  );
  mid += path(
    `M${cx} 358l-16 -18M${cx} 358l16 -18` +
      rect(cx - 18, 376, 12, 22) + rect(cx + 6, 376, 12, 22) +
      rect(cx - 18, 406, 12, 26) + rect(cx + 6, 406, 12, 26),
    't',
  );

  mid += path(
    `M${cx - 186} 248H${cx + 186}L${cx} 188ZM${cx - 152} 241H${cx + 152}L${cx} 197Z`,
    'k f',
  );
  mid += path(
    circ(cx, 224, 13) +
      range(12)
        .map((i) => {
          const a = (i / 12) * Math.PI * 2;
          return seg([cx + 4 * Math.cos(a), 224 + 4 * Math.sin(a)], [cx + 12.5 * Math.cos(a), 224 + 12.5 * Math.sin(a)]);
        })
        .join('') +
      range(9).map((i) => `M${n(cx - 134 + i * 33.5)} 241v-4`).join(''),
    't',
  );
  mid += path(rect(cx - 172, 248, 344, 18), 'k f');
  mid += path(
    `M${cx - 172} 254H${cx + 172}` + range(27).map((i) => `M${cx - 156 + i * 12} 254v12`).join(''),
    't',
  );

  range(6).forEach((i) => {
    mid += column(240 + i * 56, 266, 446, 12, 9.8, 'k f');
  });

  mid += path(range(7).map((i) => rect(62 - i * 3.5, 446 + i * 5.5, 636 + i * 7, 5.5)).join(''), 'k f');
  mid += path(rect(44, 440, 24, 46) + rect(692, 440, 24, 46) + rect(40, 484, 680, 10), 'k f');

  let fore = '';
  fore += ladyJusticeFigure(128, 558, 1.04, true);
  fore += gavelAndBrief(628, 554, 0.98, true);

  return `<g class="ha-back">${back}</g><g class="ha-mid">${mid}</g><g class="ha-fore">${fore}</g>`;
}

/**
 * Dense architectural & legal engraved plates (`480x400`) tailored specifically for each inner `<Mast>` hero.
 */
const innerHeroPlates: Record<string, () => string> = {
  /** /about/ — The Chambers: Classical Four-Column Chambers Portico framing Blindfolded Lady Justice */
  'lady-justice'() {
    let out = '';
    const cx = 240;
    // Recessed Chambers Portal Wall & Tall Paneled Oak Entrance Doors behind Figure
    out += path(rect(96, 104, 288, 244), 'k f');
    out += path(
      `M194 348v-146a46 46 0 0 1 92 0v146M240 156v192` +
        rect(204, 212, 26, 48) + rect(250, 212, 26, 48) +
        rect(204, 272, 26, 58) + rect(250, 272, 26, 58),
      't',
    );
    // Flanking arched niches with mullion glazing
    [-1, 1].forEach((dir) => {
      const nx = cx + dir * 102;
      out += path(`M${nx - 14} 288v-68a14 14 0 0 1 28 0v68zM${nx} 206v82M${nx - 14} 248h28`, 't');
    });
    // Triangular Classical Pediment & Carved Sunburst Tympanum over Chambers Portico
    out += path(`M64 88H416L240 24ZM98 81H382L240 35Z`, 'k f');
    out += path(
      circ(cx, 62, 11) +
        range(10).map((i) => {
          const a = (i / 10) * Math.PI * 2;
          return seg([cx + 3 * Math.cos(a), 62 + 3 * Math.sin(a)], [cx + 10.5 * Math.cos(a), 62 + 10.5 * Math.sin(a)]);
        }).join(''),
      't',
    );
    // Entablature Frieze with triglyph ribs
    out += path(rect(74, 88, 332, 18), 'k f');
    out += path(range(24).map((i) => `M${90 + i * 13} 88v18`).join(''), 't');
    // 4 Fluted Corinthian Columns (2 outer portico columns + 2 inner sanctuary columns)
    out += column(92, 106, 348, 12, 9.5, 'k f');
    out += column(166, 106, 348, 10, 8, 'k f');
    out += column(314, 106, 348, 10, 8, 'k f');
    out += column(388, 106, 348, 12, 9.5, 'k f');
    // Grand Stepped 3-Tiered Stone Plinth across Chambers Portico base
    out += path(rect(64, 348, 352, 8) + rect(52, 356, 376, 8) + rect(40, 364, 400, 9), 'k f');
    // Center Foreground Pedestal & Blindfolded Lady Justice holding Brass Scales + Sword
    out += ladyJusticeFigure(cx, 356, 1.04, true);
    return out;
  },

  /** /practice-areas/ — Judicial Bench Still-Life: Turned Brass Scales, Hardwood Gavel, Sounding Block & Bound Reports */
  'judicial-gavel'() {
    let out = '';
    const cx = 240;
    // Tall Background Carved Fluted Brass Pillar Carrying Equal-Arm Scales of Justice
    out += path(
      rect(cx - 34, 314, 68, 16) +
        rect(cx - 24, 302, 48, 12) +
        `M${cx - 8} 302L${cx - 5} 92h10l3 210Z`,
      'k f',
    );
    out += kalashaFinial(cx, 92, 0.85);
    out += path(`M${cx} 96v202`, 't');
    // Spanning Brass Justice Scales flanking the Bench Centerpiece
    out += balanceScale(cx, 102, 118, 92, 26);

    // Carved Oak Judicial Bench Desk spanning foreground
    out += path(
      rect(34, 330, 412, 14) +
        rect(48, 344, 384, 30),
      'k f',
    );
    out += path(
      rect(64, 352, 156, 14) + rect(260, 352, 156, 14) + `M48 337h384`,
      't',
    );

    // Left Stack: 4 Bound Constitutional & Commercial Code Volumes + Open Tilted Folio
    out += path(
      rect(52, 314, 146, 16) +
        rect(58, 298, 134, 16) +
        rect(64, 282, 122, 16) +
        rect(72, 268, 106, 14),
      'k f',
    );
    out += path(
      `M64 322h122M68 306h114M74 290h102M82 275h86` +
        `M60 314v16M186 314v16M66 298v16M182 298v16M72 282v16M176 282v16`,
      't',
    );

    // Center-Right: Prominent Turned Judge's Gavel & Circular Sounding Block resting cleanly on Bench
    out += gavelAndBrief(312, 330, 1.24, false, -20);
    // Ribbon-tied Rolled Litigation Brief tucked beside Sounding Block
    out += path(
      rect(368, 312, 62, 18) +
        ell(368, 321, 5, 9) + ell(430, 321, 5, 9) +
        rect(395, 312, 8, 18),
      'k f',
    );
    return out;
  },

  /** /contact/ — Chambers Writing Table: Stacked Legal Petition Brief, Wax Seal, Registry Ledger & Inkstand */
  'chambers-brief'() {
    let back = '', mid = '', fore = '';
    mid += path(rect(28, 332, 424, 14) + rect(42, 346, 396, 28), 'k f');
    mid += path(
      rect(58, 353, 166, 14) + rect(256, 353, 166, 14) +
        circ(141, 360, 3.2) + circ(339, 360, 3.2) + `M42 339h396`,
      't',
    );

    // Back Left: Standing Case Law Volumes + Chambers Registry Docket Ledger
    back += uprightLawStack(46, 332, [[20, 210], [22, 224]]);
    back += path(rect(92, 118, 84, 214) + rect(98, 110, 78, 8), 'k f');
    back += path(range(11).map((i) => `M104 ${140 + i * 16}h58`).join('') + `M100 118v214`, 't');

    // Mid Center: Fanned 3-Sheet Formal Petition / Vakalatnama Filing Bundle
    mid += path(rect(152, 62, 186, 270) + rect(144, 72, 186, 260) + rect(136, 82, 186, 250), 'k f');
    mid += path(
      `M162 82v250` + rect(172, 98, 134, 34) + `M188 110h102M202 121h74` + `M194 146h90M218 158h42`,
      'k',
    );
    mid += path(
      range(7).map((i) => `M174 ${174 + i * 13.5}h${i === 6 ? 82 : 132}`).join('') +
        rect(172, 286, 78, 28) + `M182 296h58M182 305h44`,
      't',
    );

    // Fore Front: Criss-Cross Legal Silk Ribbon & 16-Lobe Brass Chancery Wax Seal Medallion
    fore += path(rect(136, 240, 186, 11) + rect(266, 82, 11, 250), 'k f');
    fore += waxSeal(271, 246, 23);

    // Right Foreground: Stepped Brass Double Inkstand, Twin Cut-Glass Inkwells & Tilted Fountain Pen
    fore += path(
      rect(340, 316, 104, 16) + rect(348, 304, 88, 12) +
        rect(354, 264, 34, 40) + rect(362, 252, 18, 12) +
        rect(396, 264, 34, 40) + rect(404, 252, 18, 12),
      'k f',
    );
    fore += path(
      rect(360, 272, 22, 24) + rect(402, 272, 22, 24) + `M354 324h76M371 252v12M413 252v12`,
      't',
    );
    fore += fountainPen(382, 198, 0.88, -68);

    return `<g class="hp-back">${back}</g><g class="hp-mid">${mid}</g><g class="hp-fore">${fore}</g>`;
  },

  /** /forums/ — Courts and Tribunals: Grand Bench Canopy, Three Judges' Thrones, Traceried Lancet Gallery & Bar */
  'high-court-edifice'() {
    let out = '';
    const cx = 240;
    // Full Stone Courtroom Gallery Backdrop with Moulded Cornice Crown & Wainscoting
    out += path(rect(36, 46, 408, 294) + rect(28, 34, 424, 12), 'k f');
    out += path(range(26).map((i) => `M${42 + i * 16} 34v12`).join(''), 't');
    // 3 Intricate Neo-Gothic / High Court Traceried Lancet Windows
    [-1, 0, 1].forEach((pos) => {
      const wx = cx + pos * 124;
      const wHalf = pos === 0 ? 44 : 34;
      const wy = pos === 0 ? 54 : 74;
      const wBot = 244;
      out += path(
        `M${wx - wHalf} ${wBot}V${wy + 46}Q${wx - wHalf} ${wy + 12} ${wx} ${wy}Q${wx + wHalf} ${wy + 12} ${wx + wHalf} ${wBot}Z`,
        'k f',
      );
      // Lancet mullion lattice & rose trefoil tracery circle at arch crown
      out += path(
        circ(wx, wy + 34, pos === 0 ? 14 : 10) +
          `M${wx} ${wy}V${wBot}M${wx - wHalf / 2} ${wy + 46}V${wBot}M${wx + wHalf / 2} ${wy + 46}V${wBot}` +
          range(4).map((j) => `M${wx - wHalf} ${wy + 68 + j * 34}h${wHalf * 2}`).join(''),
        't',
      );
    });
    // Fluted Courtroom Wall Pilasters separating bays
    out += column(106, 56, 250, 7.5, 6.5, 'k f');
    out += column(176, 56, 250, 7.5, 6.5, 'k f');
    out += column(304, 56, 250, 7.5, 6.5, 'k f');
    out += column(374, 56, 250, 7.5, 6.5, 'k f');

    // Chief Justice Carved Sovereign Baldachin Canopy & High-Backed Bench Chairs (3-Judge Division Bench)
    out += path(rect(182, 166, 116, 16) + `M176 166L240 134L304 166Z`, 'k f');
    out += kalashaFinial(cx, 134, 0.65);
    // 3 Judges' High-Backed Carved Bench Chairs behind Dais
    out += path(
      rect(112, 206, 48, 52) + rect(206, 188, 68, 70) + rect(320, 206, 48, 52),
      'k f',
    );
    out += path(
      rect(120, 214, 32, 34) + rect(216, 198, 48, 48) + rect(328, 214, 32, 34),
      't',
    );

    // Grand Tiered Judge's Mahogany Bench & Moulded Linenfold Front Wainscoting
    out += path(
      rect(70, 252, 340, 14) + rect(56, 266, 368, 64),
      'k f',
    );
    out += path(
      range(4).map((i) => rect(74 + i * 86, 278, 74, 40) + rect(82 + i * 86, 286, 58, 24)).join(''),
      't',
    );
    // Ceremonial Gavel resting on Top Bench Desk
    out += gavelAndBrief(cx, 252, 0.72, false, -18);
    // Multi-Stepped Courtroom Floor Platform & Turned Counsel Bar Rail
    out += path(
      rect(42, 330, 396, 12) + rect(30, 342, 420, 12) + rect(24, 354, 432, 14),
      'k f',
    );
    out += path(
      `M48 330v-22H432v22` + range(17).map((i) => `M${60 + i * 22.5} 308v22`).join(''),
      't',
    );
    return out;
  },

  /** /time-limits/ — Limitation Chronometry: Marine Brass Sandglass, Spiral Cause-List Register & Chronometer */
  'statutory-hourglass'() {
    let back = '', mid = '', fore = '';
    const hx = 144;

    back += path(rect(28, 350, 424, 12) + rect(40, 362, 400, 10), 'k f');
    back += path(rect(236, 98, 192, 252) + rect(244, 90, 184, 8), 'k f');
    back += path(
      range(7).map((i) => `M${256 + i * 26} 78v20` + circ(256 + i * 26, 78, 3)).join(''),
      'k',
    );
    back += path(rect(252, 114, 160, 26) + `M266 127h74M376 127h24`, 't');
    back += path(
      range(6).map((r) => `M252 ${154 + r * 28}h160`).join('') +
        range(6).map((c) => `M${278 + c * 26} 148v154`).join(''),
      't',
    );
    back += path(
      'M258 160l14 14M284 160l14 14M310 160l14 14M336 160l14 14M362 160l14 14' +
        'M258 188l14 14M284 188l14 14M310 188l14 14' +
        circ(369, 224, 11) + circ(369, 224, 7),
      'k',
    );

    mid += path(
      rect(hx - 90, 48, 180, 14) + rect(hx - 82, 38, 164, 10) + rect(hx - 90, 336, 180, 14) +
        circ(hx - 74, 30, 5.5) + circ(hx + 74, 30, 5.5) + circ(hx, 30, 5.5),
      'k f',
    );
    mid += path(
      rect(hx - 78, 62, 10, 274) + rect(hx + 68, 62, 10, 274) +
        rect(hx - 64, 62, 4, 274) + rect(hx + 60, 62, 4, 274),
      'k f',
    );
    mid += path(range(5).map((i) => `M${hx - 80} ${102 + i * 48}h14M${hx + 66} ${102 + i * 48}h14`).join(''), 't');
    mid += path(
      `M${hx - 50} 62C${hx - 50} 142 ${hx - 9} 174 ${hx - 9} 199C${hx - 9} 224 ${hx - 50} 256 ${hx - 50} 336H${hx + 50}C${hx + 50} 256 ${hx + 9} 224 ${hx + 9} 199C${hx + 9} 174 ${hx + 50} 142 ${hx + 50} 62Z` +
        rect(hx - 16, 194, 32, 10),
      'k f',
    );
    mid += path(
      `M${hx - 43} 72C${hx - 41} 136 ${hx - 13} 170 ${hx - 11} 193` +
        `M${hx - 35} 142Q${hx} 160 ${hx + 35} 142` +
        `M${hx - 43} 336L${hx} 286L${hx + 43} 336`,
      'k',
    );
    mid += path(
      range(5).map((i) => `M${hx - 24 + i * 4} ${304 + i * 7}h${48 - i * 8}`).join('') +
        range(4).map((i) => `M${hx + 28} ${274 + i * 14}h9`).join(''),
      't',
    );
    mid += `<path pathLength="1" class="hp-sand" style="--i:${k++}" d="M${hx} 204v84"/>`;

    const px = 338, py = 278;
    fore += path(
      rect(px - 9, py - 74, 18, 12) + circ(px, py - 80, 10) + circ(px, py - 80, 6) +
        circ(px, py, 64) + circ(px, py, 56) + circ(px, py, 48),
      'k f',
    );
    fore += path(
      range(36)
        .map((i) => {
          const a = (i / 36) * Math.PI * 2;
          const r1 = i % 3 === 0 ? 41 : 45;
          return seg([px + r1 * Math.cos(a), py + r1 * Math.sin(a)], [px + 48 * Math.cos(a), py + 48 * Math.sin(a)]);
        })
        .join('') +
        circ(px, py + 22, 13) +
        range(8).map((i) => {
          const a = (i / 8) * Math.PI * 2;
          return seg([px + 9 * Math.cos(a), py + 22 + 9 * Math.sin(a)], [px + 13 * Math.cos(a), py + 22 + 13 * Math.sin(a)]);
        }).join('') +
        `M${px} ${py}L${px - 18} ${py - 22}M${px} ${py}L${px + 28} ${py - 12}` +
        circ(px, py, 3.5),
      'k',
    );
    fore += `<g class="hp-hand" style="transform-origin:${px}px ${py}px"><path class="k" d="M${px} ${py + 10}V${py - 40}"/></g>`;

    return `<g class="hp-back">${back}</g><g class="hp-mid">${mid}</g><g class="hp-fore">${fore}</g>`;
  },

  /** /people/ — Three Advocates Sanctuary: Tri-Arched Bookcase Library, Fluted Rostrum, Collar & Neckbands */
  'advocates-rostrum'() {
    let back = '', mid = '', fore = '';
    const cx = 240;

    back += path(rect(34, 34, 412, 310) + rect(26, 24, 428, 12), 'k f');
    back += path(range(27).map((i) => `M${38 + i * 15.5} 24v12`).join(''), 't');
    [-1, 0, 1].forEach((pos) => {
      const bx = cx + pos * 130;
      const bw = pos === 0 ? 52 : 44;
      back += path(`M${bx - bw} 344V104a${bw} 42 0 0 1 ${bw * 2} 0V344Z`, 'k f');
      if (pos !== 0) {
        back += path(range(4).map((s) => rect(bx - bw + 2, 126 + s * 54, bw * 2 - 4, 6)).join(''), 'k f');
        [126, 180, 234, 288].forEach((sy, si) => {
          back += uprightLawStack(bx - bw + 6, sy, [
            [11, 42 - (si % 2) * 4],
            [13, 44],
            [10, 38],
            [12, 43],
            [11, 40 + (si % 2) * 3],
            [13, 44],
            [10, 39],
          ]);
        });
      }
    });
    back += column(46, 36, 344, 7.5, 6.5, 'k f');
    back += column(176, 36, 344, 7.5, 6.5, 'k f');
    back += column(304, 36, 344, 7.5, 6.5, 'k f');
    back += column(434, 36, 344, 7.5, 6.5, 'k f');

    mid += path(rect(28, 344, 424, 12) + rect(20, 356, 440, 14), 'k f');
    mid += path(rect(344, 326, 98, 18) + rect(350, 308, 86, 18) + rect(356, 290, 74, 18), 'k f');
    mid += path(`M358 335h70M362 317h62M366 299h54`, 't');

    fore += path(
      rect(144, 168, 192, 176) + rect(132, 326, 216, 18) +
        `M118 142H362L346 168H134Z` + `M128 126H352L362 142H118Z`,
      'k f',
    );
    fore += path(rect(162, 184, 156, 128) + rect(172, 194, 136, 108), 't');
    fore += path(
      `M194 168c16 14 28 24 46 24c18 0 30 -10 46 -24` +
        `M210 168l16 26h28l16 -26` +
        `M223 178v88l14 -13v-75zM243 178v88l14 -13v-75z`,
      'k f',
    );
    fore += path(`M330 126c8 -28 -6 -48 -30 -44l-14 8h22` + rect(154, 114, 172, 14), 'k f');
    fore += path(`M166 121h68M246 121h68`, 't');
    fore += `<g class="hp-beam" style="transform-origin:${cx}px 76px">${balanceScale(cx, 76, 44, 34, 12)}</g>`;

    return `<g class="hp-back">${back}</g><g class="hp-mid">${mid}</g><g class="hp-fore">${fore}</g>`;
  },

  /** /insights/ — Open Constitutional Law Gazette Spread, Guilloché Drop-Cap, Seal Crest & Chased Fountain Pen */
  'gazette-scroll'() {
    let back = '', mid = '', fore = '';
    const cx = 240;

    // Library desk stack (left) & faceted cut-glass ink bottle anchored behind top-right board (right)
    back += uprightLawStack(42, 348, [[20, 168], [22, 184], [18, 152]]);
    back += path(rect(366, 72, 46, 44) + rect(376, 58, 26, 14) + rect(372, 50, 34, 8), 'k f');
    back += path(`M376 80h26M376 90h26`, 't');
    back += path(rect(28, 348, 424, 12) + rect(38, 360, 404, 10), 'k f');

    mid += path(
      `M54 114v218c60 -16 124 -10 186 18c62 -28 126 -34 186 -18V114c-60 -18 -124 -12 -186 16c-62 -28 -126 -34 -186 -16Z`,
      'k f',
    );
    mid += path(`M54 114h24l-24 24ZM426 114h-24l24 24ZM54 332h24l-24 -24ZM426 332h-24l24 -24Z`, 'k');
    mid += path(
      range(6).map((i) => {
        const o = (i + 1) * 4;
        return `M${60 + i * 1.8} ${328 - o}c58 -15 120 -9 180 18c60 -27 122 -33 180 -18`;
      }).join(''),
      't',
    );
    mid += path(`M72 102c54 -16 112 -10 168 18v194c-56 -26 -114 -32 -168 -16Z`, 'k f');
    mid += path(`M408 102c-54 -16 -112 -10 -168 18v194c56 -26 114 -32 168 -16Z`, 'k f');
    mid += path(`M${cx} 120v194`, 'k');

    mid += path(
      rect(92, 118, 34, 34) + rect(97, 123, 24, 24) +
        `M134 122h88M134 134h78M134 146h58` + `M92 162h130`,
      'k',
    );
    mid += path(
      `M101 127l16 16M117 127l-16 16` +
        range(8).map((i) => {
          const y = 174 + i * 14.5;
          return `M92 ${n(y)}c42 -6 86 -2 ${i === 7 ? 94 : 130} ${n(8 + i * 0.3)}`;
        }).join(''),
      't',
    );
    mid += path(
      circ(324, 124, 15) + circ(324, 124, 10) + circ(324, 124, 4) +
        `M258 154c40 -12 82 -16 130 -10`,
      'k',
    );
    mid += path(
      range(8).map((i) => {
        const y = 172 + i * 14.5;
        return `M258 ${n(y)}c19 -6 39 -8 58 -7M324 ${n(y - 6)}c19 -2 38 0 ${i === 7 ? 40 : 62} 5`;
      }).join(''),
      't',
    );
    mid += path(`M${cx - 8} 348v24l6 -7l6 7v-24M${cx + 4} 348v18l5 -5l5 5v-18`, 'k f');

    // Fore Plane: Chased Fountain Pen angled diagonally across Right Spread
    fore += fountainPen(306, 224, 1.05, 132);

    return `<g class="hp-back">${back}</g><g class="hp-mid">${mid}</g><g class="hp-fore">${fore}</g>`;
  },

  /** /sectors/ — Twelve-Sector Regulatory Compass & Constitutional Exchange Hall */
  'india-commerce-compass'() {
    let back = '', mid = '', fore = '';
    const cx = 240;
    const cy = 188;

    // Back Plane: 12-Sector Graduated Statutory Astrolabe Ring (tucked cleanly into plinth at base)
    back += path(
      circ(cx, cy, 176) + circ(cx, cy, 162) + circ(cx, cy, 146),
      'k f',
    );
    back += path(
      range(72).map((i) => {
        const a = (i / 72) * Math.PI * 2;
        const rIn = i % 6 === 0 ? 146 : i % 3 === 0 ? 156 : 159;
        return seg([cx + rIn * Math.cos(a), cy + rIn * Math.sin(a)], [cx + 162 * Math.cos(a), cy + 162 * Math.sin(a)]);
      }).join('') +
        range(24).map((i) => {
          const a = (i / 24) * Math.PI * 2;
          return seg([cx + 162 * Math.cos(a), cy + 162 * Math.sin(a)], [cx + 176 * Math.cos(a), cy + 176 * Math.sin(a)]);
        }).join(''),
      't',
    );
    // Twelve Sector Medallion Nodes around outer ring bezel (clear of dome Kalasha spire)
    back += path(
      range(12).map((i) => {
        const a = ((i * 30 - 90) * Math.PI) / 180;
        const r = 169;
        return circ(cx + r * Math.cos(a), cy + r * Math.sin(a), i % 3 === 0 ? 3.8 : 2.5);
      }).join(''),
      'k f',
    );
    // Inner Astrolabe Meridian Mesh behind Architecture
    back += path(
      circ(cx, cy, 126) +
        range(12).map((i) => {
          const a = ((i * 30 - 90) * Math.PI) / 180;
          return seg([cx + 62 * Math.cos(a), cy + 62 * Math.sin(a)], [cx + 146 * Math.cos(a), cy + 146 * Math.sin(a)]);
        }).join(''),
      't',
    );

    // Mid Plane: Unified Constitutional Commercial & Regulatory Exchange Building (Anchored solidly on stepped plinth)
    // Flanking Bilateral Arcade Wings (x = 58..164 and x = 316..422, grounded cleanly onto y = 338)
    mid += path(
      rect(58, 224, 108, 114) + rect(52, 214, 114, 10) +
        rect(314, 224, 108, 114) + rect(314, 214, 114, 10),
      'k f',
    );
    // Rooftop Balustrades above Side Arcade Wings
    mid += path(
      rect(60, 202, 100, 12) + rect(320, 202, 100, 12) +
        range(9).map((i) => `M${66 + i * 11} 202v12M${326 + i * 11} 202v12`).join(''),
      't',
    );
    // Corner Fluted Wing Pilasters & Double-Tiered Arched Registry Windows (3 bays per wing)
    mid += column(66, 224, 338, 6.2, 5.4, 'k f');
    mid += column(414, 224, 338, 6.2, 5.4, 'k f');
    [-1, 1].forEach((side) => {
      const startX = side < 0 ? 84 : 332;
      range(3).forEach((b) => {
        const wx = startX + b * 24;
        mid += path(
          `M${wx} 274v-24a7 7 0 0 1 14 0v24Z` +
            `M${wx} 326v-30a7 7 0 0 1 14 0v30Z`,
          'k f',
        );
        mid += path(`M${wx + 7} 244v30M${wx + 7} 290v36M${wx} 258h14M${wx} 308h14`, 't');
      });
    });

    // Imperial Dome Seated Squarely on Fluted Drum, Attic Parapet & Entablature (zero gaps, zero overlapping roof line)
    mid += path(
      rect(cx - 52, 128, 104, 32) + rect(cx - 56, 121, 112, 7) +
        rect(cx - 66, 160, 132, 12) +
        `M${cx - 46} 121C${cx - 46} 76 ${cx - 20} 63 ${cx} 63C${cx + 20} 63 ${cx + 46} 76 ${cx + 46} 121Z`,
      'k f',
    );
    mid += kalashaFinial(cx, 63, 0.78);
    mid += path(
      range(7).map((i) => {
        const dx = (i - 3) * 13.5;
        return `M${n(cx + dx * 0.16)} 64C${n(cx + dx * 0.72)} 78 ${n(cx + dx)} 98 ${n(cx + dx)} 121`;
      }).join('') +
        range(7).map((i) => `M${cx - 39 + i * 13} 132v24`).join('') +
        `M${cx - 54} 166h108`,
      't',
    );

    // Central Portico: Backing Masonry Wall, Pediment tucked cleanly under Terrace (y = 172..218), and Architrave
    mid += path(
      rect(cx - 78, 172, 156, 166) +
        `M${cx - 86} 218H${cx + 86}L${cx} 174ZM${cx - 64} 213H${cx + 64}L${cx} 183Z` +
        rect(cx - 78, 218, 156, 12),
      'k f',
    );
    // Four Grand Indo-Classical Columns with generous inner bay clearance
    [-62, -32, 32, 62].forEach((dx) => {
      mid += column(cx + dx, 230, 338, 6.8, 5.8, 'k f');
    });
    // Central Sanctum Arched Portal & Coffered Double Doors
    mid += path(`M${cx - 15} 338v-52a15 15 0 0 1 30 0v52Z`, 'k f');
    mid += path(
      `M${cx} 271v67M${cx - 15} 288h30` +
        rect(cx - 11, 294, 8, 17) + rect(cx + 3, 294, 8, 17) +
        rect(cx - 11, 316, 8, 17) + rect(cx + 3, 316, 8, 17),
      't',
    );

    // Fore Plane: Unified 3-Tiered Granite & Brass Foundation Plinth + End Pier Finials + Clear Equity Scale
    fore += path(
      rect(34, 338, 412, 11) + rect(26, 349, 428, 11) + rect(18, 360, 444, 12) +
        rect(42, 312, 16, 26) + rect(39, 306, 22, 6) +
        rect(422, 312, 16, 26) + rect(419, 306, 22, 6),
      'k f',
    );
    fore += path(
      circ(50, 300, 5.5) + circ(430, 300, 5.5) + `M46 344h388M38 355h404`,
      't',
    );
    // Poised Regulatory Balance Scale centered cleanly between Inner Columns without colliding with shafts
    fore += `<g class="hp-beam" style="transform-origin:${cx}px 239px">${balanceScale(cx, 239, 14.5, 16, 5)}</g>`;

    return `<g class="hp-back">${back}</g><g class="hp-mid">${mid}</g><g class="hp-fore">${fore}</g>`;
  },

  /** /disclaimer/, /privacy/, /404/ — Framed Constitutional Charter & Sovereign Seal between Classical Columns */
  'constitutional-charter'() {
    let out = '';
    const cx = 240;
    out += path(`M68 78H412L240 28ZM98 71H382L240 38Z` + rect(78, 78, 324, 16), 'k f');
    out += path(rect(66, 348, 348, 12) + rect(54, 360, 372, 10), 'k f');
    out += column(96, 94, 348, 11.5, 9, 'k f');
    out += column(384, 94, 348, 11.5, 9, 'k f');

    out += path(
      rect(134, 108, 212, 216) +
        rect(122, 102, 236, 12) + rect(122, 318, 236, 12) +
        circ(120, 108, 7) + circ(360, 108, 7) + circ(120, 324, 7) + circ(360, 324, 7),
      'k f',
    );
    out += path(`M166 138h148M188 154h104`, 'k');
    out += path(range(6).map((i) => `M162 ${178 + i * 16}h156`).join(''), 't');
    out += waxSeal(cx, 286, 22);
    return out;
  },
};

/** Generates crisp inner-page `<Mast>` judicial SVG geometry by slug. */
export function heroPlate(name: string): string {
  k = 0;
  return (innerHeroPlates[name] ?? innerHeroPlates['constitutional-charter'])();
}
