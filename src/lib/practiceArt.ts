/**
 * Museum-grade static multi-color representational & architectural illustrations
 * for the 15 Practice Area subpage heroes (`viewBox="0 0 520 420"`).
 *
 * Palette:
 * - Silver-steel structure (`.s`, `.sb` bright silver, `.sf` translucent steel, `.st` hairline)
 * - Antique gold accents (`.g`, `.gk` champagne gold, `.gf` gold glaze, `.gt` gold engraving)
 * - Architectural depth fills (`.nf` #061629, `.n8` #0f2c4a, `.n7` #163b61)
 * - Controlled judicial crimson wax/ribbon (`.c`, `.cf`, `.ct`) & mineral/patina emerald (`.e`, `.ef`, `.et`)
 * Zero UI cards, zero flowchart widgets, zero text labels, zero stroke-draw animation.
 */
type P = [number, number];
const T = Math.PI * 2;
const n = (v: number) => String(Math.round(v * 10) / 10);
const seg = (a: P, b: P) => `M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}`;
const poly = (pts: P[], close = false) =>
  'M' + pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L') + (close ? 'Z' : '');
const rect = (x: number, y: number, w: number, h: number) =>
  `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;
const circ = (cx: number, cy: number, r: number) =>
  `M${n(cx + r)} ${n(cy)}A${n(r)} ${n(r)} 0 1 1 ${n(cx - r)} ${n(cy)}A${n(r)} ${n(r)} 0 1 1 ${n(cx + r)} ${n(cy)}`;
const ell = (cx: number, cy: number, rx: number, ry: number) =>
  `M${n(cx + rx)} ${n(cy)}A${n(rx)} ${n(ry)} 0 1 1 ${n(cx - rx)} ${n(cy)}A${n(rx)} ${n(ry)} 0 1 1 ${n(cx + rx)} ${n(cy)}`;
const range = (c: number) => Array.from({ length: c }, (_, i) => i);
const p = (d: string, cls = 's') => `<path class="${cls}" d="${d}"/>`;

function flutedColumn(cx: number, topY: number, botY: number, rBot: number, rTop: number) {
  let out = '';
  const capH = 14;
  const baseH = 10;
  const sTop = topY + capH;
  const sBot = botY - baseH;
  // Shaft with entasis curve
  out += p(
    `M${n(cx - rBot)} ${n(sBot)}C${n(cx - rBot - 0.8)} ${n((sBot + sTop) / 2)} ${n(cx - rTop)} ${n(sTop + 20)} ${n(cx - rTop)} ${n(sTop)}` +
      `H${n(cx + rTop)}C${n(cx + rTop)} ${n(sTop + 20)} ${n(cx + rBot + 0.8)} ${n((sBot + sTop) / 2)} ${n(cx + rBot)} ${n(sBot)}Z`,
    'n8 sb',
  );
  // Fluting vertical grooves
  out += p(
    range(7)
      .map((j) => {
        const u = Math.sin(((j - 3) / 4) * 1.35);
        return `M${n(cx + u * rBot)} ${n(sBot - 1)}L${n(cx + u * rTop)} ${n(sTop + 1)}`;
      })
      .join(''),
    'st',
  );
  // Molded Attic base
  out += p(
    rect(cx - rBot - 4.5, botY - 5, (rBot + 4.5) * 2, 5) +
      rect(cx - rBot - 2.5, botY - baseH, (rBot + 2.5) * 2, 5),
    'gf g',
  );
  // Gold Corinthian / Ionic volute capital
  out += p(
    rect(cx - rTop - 1.5, sTop - 3, (rTop + 1.5) * 2, 3) +
      `M${n(cx - rTop - 4.5)} ${n(topY + 5)}h${n((rTop + 4.5) * 2)}l-4 6h${n(-rTop * 2)}Z` +
      rect(cx - rTop - 6, topY, (rTop + 6) * 2, 5),
    'gf gk',
  );
  out += p(circ(cx - rTop - 3.5, topY + 7.5, 2) + circ(cx + rTop + 3.5, topY + 7.5, 2), 'gk');
  return out;
}

function waxSeal(cx: number, cy: number, r: number, cls = 'cf c') {
  let out = '';
  const pts: P[] = range(28).map((i) => {
    const a = (i / 28) * T;
    const rad = i % 2 === 0 ? r : r * 0.87;
    return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
  });
  // Twin swallowtail ribbons behind seal
  out += p(
    `M${n(cx - 8)} ${n(cy + r * 0.6)}l-8 34l8 -7l7 7l3 -34Z M${n(cx + 2)} ${n(cy + r * 0.6)}l6 36l6 -8l8 8l-8 -36Z`,
    cls,
  );
  out += p(poly(pts, true), cls);
  out += p(circ(cx, cy, r * 0.72), 'c');
  out += p(circ(cx, cy, r * 0.46), 'gf g');
  out += p(range(8).map((i) => {
    const a = (i / 8) * T;
    return seg([cx + r * 0.18 * Math.cos(a), cy + r * 0.18 * Math.sin(a)], [cx + r * 0.38 * Math.cos(a), cy + r * 0.38 * Math.sin(a)]);
  }).join(''), 'gt');
  return out;
}

function gear(cx: number, cy: number, r: number, teeth: number, rimCls = 'gf g', hubCls = 'n8 sb') {
  const pts: P[] = [];
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * T;
    const a1 = ((i + 0.22) / teeth) * T;
    const a2 = ((i + 0.48) / teeth) * T;
    const a3 = ((i + 0.72) / teeth) * T;
    const ri = r * 0.84;
    pts.push(
      [cx + r * Math.cos(a0), cy + r * Math.sin(a0)],
      [cx + r * Math.cos(a1), cy + r * Math.sin(a1)],
      [cx + ri * Math.cos(a2), cy + ri * Math.sin(a2)],
      [cx + ri * Math.cos(a3), cy + ri * Math.sin(a3)],
    );
  }
  let out = p(poly(pts, true), rimCls);
  out += p(circ(cx, cy, r * 0.66), hubCls);
  // 5 spokes
  out += p(range(5).map((i) => {
    const a = (i / 5) * T - 0.3;
    return `M${n(cx + r * 0.22 * Math.cos(a))} ${n(cy + r * 0.22 * Math.sin(a))}L${n(cx + r * 0.6 * Math.cos(a))} ${n(cy + r * 0.6 * Math.sin(a))}`;
  }).join(''), 'st');
  out += p(circ(cx, cy, r * 0.24), 'nf gk');
  out += p(circ(cx, cy, r * 0.1), 'cf c');
  return out;
}

function isometricPrism(ox: number, oy: number, w: number, d: number, h: number, topCls = 'gf g', leftCls = 'n8 s', rightCls = 'n7 s') {
  // Isometric 30deg vectors
  const ux = 0.866, uy = 0.5;
  const p0: P = [ox, oy];
  const p1: P = [ox + w * ux, oy - w * uy];
  const p2: P = [ox + w * ux - d * ux, oy - w * uy - d * uy];
  const p3: P = [ox - d * ux, oy - d * uy];
  const b0: P = [p0[0], p0[1] + h];
  const b1: P = [p1[0], p1[1] + h];
  const b3: P = [p3[0], p3[1] + h];
  return (
    p(poly([p0, p3, b3, b0], true), leftCls) +
    p(poly([p0, p1, b1, b0], true), rightCls) +
    p(poly([p0, p1, p2, p3], true), topCls)
  );
}

const practicePlates: Record<string, () => string> = {
  /** 1. Sealed Public Tender Ballot Chest, Bound Specification Scroll, Crimson Wax Seal & Brass Dividers */
  'tender-public-procurement'() {
    let out = '';
    // Architectural stone plinth supporting the sealed tender chamber
    out += p('M62 346h396l-18 22H80Z', 'n8 s');
    out += p('M84 368h352l-10 14H94Z', 'nf g');
    out += p(range(18).map((i) => `M${92 + i * 19} 346v22`).join(''), 'st');

    // Back Unrolled Technical Schedule & Contract Folio standing upright
    out += p('M92 268V74c0 -12 10 -20 24 -20h236c14 0 22 8 22 20v194Z', 'nf sb');
    out += p('M108 68h244 M108 82h244', 'gt');
    // Architectural drafting blueprint arcs inside scroll
    out += p('M124 226V110h118v116Z', 'n8 s');
    out += p('M124 168h118 M183 110v116', 'st');
    out += p(circ(183, 168, 42) + circ(183, 168, 22), 'sf g');
    // Fine engraved specification clauses beside diagram
    out += p(range(9).map((i) => `M262 ${112 + i * 13}h${i % 3 === 0 ? 78 : 92}`).join(''), 'st');

    // Foreground 3D Isometric Brass-Bound Tender Deposit Chest (Left-Center)
    const cx = 186, cy = 236;
    out += isometricPrism(cx, cy, 134, 118, 96, 'n7 gk', 'n8 sb', 'nf s');
    // Slotted stainless tender insertion throat on chest lid
    out += p(`M${n(cx - 28)} ${n(cy - 44)}l66 -38l16 9l-66 38Z`, 'nf gk');
    out += p(`M${n(cx - 20)} ${n(cy - 44)}l54 -31`, 'gk');
    // Corner brass reinforcing brackets & rivets
    out += p(`M${cx} ${cy}v96 M${n(cx - 102)} ${n(cy - 59)}v96 M${n(cx + 116)} ${n(cy - 67)}v96`, 'g');
    out += p(
      `M${n(cx - 12)} ${n(cy + 30)}h24v32c0 8 -24 8 -24 0Z` + circ(cx, cy + 44, 4),
      'gf gk',
    );
    // Horizontal side strengthening ribs
    out += p(
      `M${n(cx - 102)} ${n(cy - 25)}L${cx} ${n(cy + 34)}L${n(cx + 116)} ${n(cy - 33)}`,
      'st',
    );

    // Sculpted Sealed Bid Envelope with Crimson Ribbons & Embossed Wax Seal (Right)
    out += p('M278 242h174v104H278Z', 'n8 gk');
    out += p('M278 242l87 58l87 -58', 'gk');
    out += p('M278 346l58 -48 M452 346l-58 -48', 'st');
    // Crossed official crimson/gold binding tapes
    out += p('M278 290h174 M365 242v104', 'cf c');
    // Heavy Brass Caliper Dividers standing diagonally behind envelope
    out += p('M392 84L348 228 M392 84L444 226', 'sb');
    out += p(circ(392, 84, 9) + 'M392 66v9', 'nf gk');
    out += p('M364 176A46 46 0 0 0 428 176', 'g');
    out += waxSeal(365, 294, 21, 'cf c');
    return out;
  },

  /** 2. High Court Classical Portico, Fluted Arcade & Open Illuminated Constitution Volume on Lectern */
  'administrative-public-law'() {
    let out = '';
    // Grand stepped sandstone marble base plinth
    out += p('M42 368h436v14H42Z M54 356h412v12H54Z M68 344h384v12H68Z', 'n8 s');
    out += p('M54 356h412 M68 344h384', 'gk');

    // Classical Domed Rotunda Drum crowning pediment
    out += p('M162 114c10 -46 48 -68 98 -68s88 22 98 68Z', 'n7 g');
    out += p(range(7).map((i) => {
      const u = (i - 3) / 4;
      const bx = 260 + 96 * u;
      return `M${n(bx)} 114Q${n(260 + 82 * u)} 64 260 46`;
    }).join(''), 'gt');
    // Finial crown atop dome
    out += p('M250 46h20l-4 -9h-12Z M260 37v-14 M254 29h12', 'gf gk');

    // Sculpted Triangular Pediment with tympanum relief
    out += p('M64 148L260 82L456 148Z', 'n8 gk');
    out += p('M92 142L260 92L428 142Z', 'nf g');
    // Entablature frieze & dentil molding
    out += p('M72 148h376v18H72Z', 'n7 sb');
    out += p(range(24).map((i) => `M${80 + i * 15} 151v12`).join(''), 'gt');

    // Six Fluted Classical Columns spanning facade
    [90, 148, 206, 314, 372, 430].forEach((x) => {
      out += flutedColumn(x, 166, 344, 10, 8.5);
    });

    // Recessed arched High Court courtroom bay behind center gap
    out += p('M222 344V212a38 38 0 0 1 76 0v132Z', 'nf s');
    out += p('M230 344V214a30 30 0 0 1 60 0v130Z', 'gt');

    // Foreground Ornate Brass Lectern cradling Open Hardbound Constitution Volume
    out += p('M246 344h28l-6 -48h-16Z', 'gf g');
    out += p('M186 244l74 14l74 -14v64l-74 16l-74 -16Z', 'nf gk');
    // Open curved parchment book pages with fine printed columns
    out += p('M192 246c26 -14 52 -10 68 8c16 -18 42 -22 68 -8v54c-26 -12 -52 -8 -68 8c-16 -16 -42 -20 -68 -8Z', 'n8 sb');
    out += p('M260 254v54', 'gk');
    out += p(
      range(6).map((i) => `M202 ${256 + i * 7}c16 -5 32 -4 48 4 M270 ${260 + i * 7}c16 -8 32 -9 48 -4`).join(''),
      'st',
    );
    // Crimson page marker bookmark hanging over lectern
    out += p('M257 308l-4 32l5 -5l5 5l-2 -32Z', 'cf c');
    return out;
  },

  /** 3. Official Brass Fountain Pen, Open Bound Service Gazette Register & Engraved Watch on Standing Desk */
  'service-law'() {
    let out = '';
    // Sloped Executive Writing Desk in 3D isometric depth
    out += p('M56 266L278 156L468 250L246 362Z', 'n8 s');
    out += p('M56 266v22l190 96v-22Z M246 362v22l222 -112v-22Z', 'nf g');
    out += p('M72 266L278 164L452 250L246 352Z', 'st');

    // Open Standing Official Gazette / Service Book angled across desk
    out += p('M114 218l112 -56l78 38l-112 56Z', 'n7 sb');
    out += p('M192 256l112 -56l78 38l-112 56Z', 'n7 gk');
    // Curved upper page edges & spine crease
    out += p('M192 256L304 200', 'gk');
    out += p(
      range(7).map((i) => `M${138 + i * 10} ${218 - i * 4}l52 25 M${218 + i * 10} ${258 - i * 4}l52 25`).join(''),
      'st',
    );

    // Classic Engraved Silver & Gold Official Pocket Watch upper-right
    const wx = 384, wy = 122;
    out += p('M384 62c0 0 0 -16 0 -16', 'gk');
    out += p(circ(wx, wy - 44, 10), 'gf g');
    out += p('M378 72h12v14h-12Z', 'gf g');
    out += p(circ(wx, wy + 24, 48), 'nf sb');
    out += p(circ(wx, wy + 24, 40), 'n8 g');
    out += p(range(12).map((i) => {
      const a = (i / 12) * T;
      return seg([wx + 31 * Math.cos(a), wy + 24 + 31 * Math.sin(a)], [wx + 37 * Math.cos(a), wy + 24 + 37 * Math.sin(a)]);
    }).join(''), 'gk');
    out += p(`M${wx} ${wy + 24}v-22 M${wx} ${wy + 24}l16 12`, 'sb');
    out += p(circ(wx, wy + 24, 4), 'cf c');

    // Precision Gold-Nibbed Fountain Pen resting diagonally left-to-right in foreground
    out += p('M84 316l24 -22l128 -64l14 18l-128 64l-38 4Z', 'gf gk');
    out += p('M84 316l24 -22l9 15Z', 'sb');
    out += p('M99 304l10 -5', 'c');
    out += p('M186 249l10 15 M194 245l10 15', 'sb');

    // Official Wax Signet & Crimson Seal resting lower-left on desk
    out += waxSeal(148, 304, 20, 'cf c');

    // Small Brass Balance Finial flanking top-left behind book (proportional justice in service)
    out += p('M114 58v104 M92 162h44 M68 78h92', 'g');
    out += p('M68 78l-12 42h24Z M160 78l-12 42h24Z', 'st');
    out += p('M52 120h32c0 10 -32 10 -32 0Z M144 120h32c0 10 -32 10 -32 0Z', 'sf sb');
    return out;
  },

  /** 4. 3D Corporate Glass Tower, Precision Cast-Iron & Brass Company Seal Press & Ribboned Share Scroll */
  'company-commercial'() {
    let out = '';
    // Architectural 3D Perspective Corporate Towers in background-left
    out += p('M64 336V84l76 -36v288Z', 'n8 s');
    out += p('M140 336V48l78 36v252Z', 'n7 sb');
    // Dense structural glass curtain-wall mullions & floor spandrels
    out += p(range(12).map((i) => `M74 ${96 + i * 20}l66 -28 M140 ${68 + i * 20}l68 30`).join(''), 'st');
    out += p(range(4).map((i) => `M${82 + i * 16} ${76 - i * 7}v252 M${156 + i * 16} ${56 + i * 7}v272`).join(''), 'sd');

    // Secondary Recessed Commercial Tower
    out += p('M226 336V128l54 -22v230Z', 'nf g');
    out += p(range(9).map((i) => `M234 ${142 + i * 20}l40 -16`).join(''), 'gt');

    // Heavy Cast-Iron & Brass Company Embossing Seal Press (Foreground Right)
    // Heavy cast base plate
    out += isometricPrism(288, 324, 138, 92, 24, 'n7 sb', 'nf s', 'n8 s');
    // Arched heavy C-frame neck & golden jaw platen
    out += p('M338 306V216c0 -42 26 -72 64 -72c28 0 46 18 46 42v18h-28v-14c0 -12 -8 -20 -20 -20c-22 0 -32 22 -32 48v88Z', 'nf gk');
    // Brass embossing screw spindle & winged lever handle crowning the press
    out += p('M406 110v52 M398 118h16 M398 128h16 M398 138h16', 'gk');
    out += p('M352 104h108l6 10h-120Z', 'gf gk');
    out += p(circ(352, 109, 7) + circ(460, 109, 7), 'gf g');
    // Brass cylindrical embossing die jaws clamping share certificate
    out += p(ell(418, 232, 22, 9) + 'M396 232v14c0 6 44 6 44 0v-14', 'gf gk');
    out += p(ell(418, 272, 24, 10) + 'M394 272v12c0 6 48 6 48 0v-12', 'n8 sb');

    // Rolled Share Certificate Scroll emerging across foreground plinth
    out += p('M108 326h268c10 0 18 14 18 28c0 14 -8 24 -18 24H108Z', 'n8 gk');
    out += p(ell(108, 352, 14, 26), 'gf gk');
    out += p(ell(108, 352, 6, 13), 'nf s');
    out += p('M146 342h176 M146 354h154 M146 364h168', 'st');
    out += waxSeal(342, 352, 18, 'cf c');
    return out;
  },

  /** 5. Heavy Circular Bank Vault Door (Slightly Ajar), Spoked Locking Wheel, Combination Dial & Ledger Stacks */
  'banking-insolvency'() {
    let out = '';
    // Reinforced vault masonry frame
    out += p('M136 52h268v316H136Z', 'nf s');
    out += p('M152 68h236v284H152Z', 'n8 g');
    // Massive horizontal steel hinge crane & lugs (left of circular vault door)
    out += p('M142 128h64v22h-64Z M142 256h64v22h-64Z', 'n7 sb');
    out += p('M154 114v178', 'gk');

    // Giant Circular Steel Bank Vault Door angled slightly in depth
    const vx = 278, vy = 208;
    out += p(circ(vx, vy, 128), 'n7 sb');
    out += p(circ(vx, vy, 118), 'nf g');
    // Stepped concentric armor rings & 16 perimeter locking bolts
    out += p(circ(vx, vy, 102), 'n8 s');
    out += p(range(16).map((i) => {
      const a = (i / 16) * T;
      return `M${n(vx + 96 * Math.cos(a))} ${n(vy + 96 * Math.sin(a))}L${n(vx + 114 * Math.cos(a))} ${n(vy + 114 * Math.sin(a))}`;
    }).join(''), 'sb');
    out += p(circ(vx, vy, 74), 'gf gk');
    // Eight-spoked brass hand-wheel inside center vault
    out += p(range(8).map((i) => {
      const a = (i / 8) * T;
      return seg([vx + 16 * Math.cos(a), vy + 16 * Math.sin(a)], [vx + 72 * Math.cos(a), vy + 72 * Math.sin(a)]);
    }).join(''), 'gk');
    out += p(circ(vx, vy, 24), 'nf gk');
    out += p(circ(vx, vy, 12), 'cf c');

    // Precision Combination Dial & Hourglass Timepiece stacked on lower-left foreground
    out += p(circ(278, 118, 18), 'nf sb');
    out += p(range(12).map((i) => {
      const a = (i / 12) * T;
      return seg([278 + 13 * Math.cos(a), 118 + 13 * Math.sin(a)], [278 + 16 * Math.cos(a), 118 + 16 * Math.sin(a)]);
    }).join(''), 'gt');

    // Foreground Stacked Bound Promissory Ledgers & Gold Ingot Bars (Left & Bottom-Right)
    out += isometricPrism(74, 344, 126, 78, 28, 'gf gk', 'n8 g', 'nf g');
    out += isometricPrism(82, 314, 114, 72, 24, 'n7 sb', 'n8 s', 'nf s');
    // Brass-framed Glass Hourglass measuring resolution clock (Bottom-Right)
    const hx = 434, hy = 312;
    out += p(`M${hx - 24} ${hy - 46}h48v8h-48Z M${hx - 24} ${hy + 38}h48v8h-48Z`, 'gf gk');
    out += p(`M${hx - 18} ${hy - 38}v76 M${hx + 18} ${hy - 38}v76`, 'g');
    out += p(`M${hx - 14} ${hy - 38}c0 22 12 30 14 38c2 -8 14 -16 14 -38Z`, 'sf sb');
    out += p(`M${hx - 14} ${hy + 38}c0 -22 12 -30 14 -38c2 8 14 16 14 38Z`, 'gf g');
    return out;
  },

  /** 6. Monumental Brass Judicial Auction Gavel over Sound-Block, Forged Collateral Key & Mortgaged Title Deed */
  'debt-recovery'() {
    let out = '';
    // Mortgaged Immovable Asset & Industrial Collateral Deed folded behind (Left-Top)
    out += p('M64 294V82h208v212Z', 'nf s');
    out += p('M80 98h176v180H80Z', 'sd');
    // Miniature architectural elevation drawn onto the mortgaged collateral deed
    out += p('M102 222V148l34 -24l34 24v74Z M170 222v-58l62 -16v74Z', 'sf sb');
    out += p('M102 174h68 M102 198h68 M188 176v46 M212 170v52', 'st');
    out += p('M96 248h144 M96 260h116', 'gt');

    // Turned Circular Wooden & Brass Sound-Block Base (Bottom-Right)
    out += p(ell(326, 336, 114, 24), 'nf g');
    out += p('M212 320v16c0 14 228 14 228 0v-16', 'n8 g');
    out += p(ell(326, 320, 114, 24), 'gf gk');
    out += p(ell(326, 310, 88, 17), 'n7 sb');
    out += p(ell(326, 310, 62, 11), 'gf g');

    // Monumental Tilted Judicial Auction Gavel striking above sound-block
    // Gavel handle extending down-right
    out += p('M298 188l136 108l-10 14l-136 -108Z', 'n8 sb');
    out += p('M418 282l20 16c6 4 0 16 -8 10l-20 -16Z', 'gf gk');
    // Turned brass & oak Gavel cylindrical head angled at 36deg
    out += p('M244 152l86 -68l42 52l-86 68Z', 'n7 gk');
    // Gold ferrule rings around gavel head
    out += p('M260 139l42 52 M314 97l42 52', 'gk');
    out += p('M244 152c-10 8 24 58 42 52 M330 84c14 -10 52 38 42 52', 'gf g');

    // Heavy Forged Steel Collateral Security Key lying diagonally across foreground deed (Bottom-Left)
    out += p(circ(116, 318, 30), 'nf sb');
    out += p(circ(116, 318, 17), 'n8 g');
    out += p('M146 318h146v11h-146Z', 'n7 sb');
    out += p('M248 329v24h14v-12h12v12h14v-24', 'gf gk');
    out += waxSeal(216, 286, 17, 'cf c');
    return out;
  },

  /** 7. Towering Treasury Brass Balance Scales, Milled Sovereign Coin Stacks & Double-Entry Tax Ledger */
  'taxation'() {
    let out = '';
    // Octagonal Custom-House Portico Pediment subtly etched in deep slate behind balance
    out += p('M92 344V138l168 -74l168 74v206Z', 'nf s');
    out += p('M114 344V152h292v192', 'sd');
    out += p('M144 344V168M376 344V168', 'st');

    // Heavy Stepped Marble Balance Pedestal Base
    out += p('M192 332h136v14H192Z M212 316h96v16H212Z M232 302h56v14H232Z', 'n8 g');
    // Tall Turned Brass Balance Standard Column with Crown Finial
    out += p('M254 114h12v188h-12Z', 'gf gk');
    out += p('M260 66l10 24l-10 24l-10 -24Z', 'gf gk');
    // Ornamental Cross-Beam slightly tilted in keen assessment poise
    out += p('M116 144c44 -18 92 -18 144 -14c52 -4 100 -4 144 14c-48 -4 -96 -2 -144 -2c-48 0 -96 -2 -144 2Z', 'n7 gk');
    out += p(circ(260, 130, 11), 'nf gk');

    // Left Pan: Open Double-Entry Assessment Account Book
    out += p('M116 144l-42 108 M116 144l42 108 M116 144v108', 'st');
    out += p('M64 252h104c-10 22 -94 22 -104 0Z', 'sf sb');
    out += isometricPrism(96, 246, 52, 34, 14, 'n8 gk', 'nf s', 'n7 s');
    out += p('M102 224l36 -18', 'gt');

    // Right Pan: Stacked Milled Sovereign Rupee Coins & Precision Brass Weights
    out += p('M404 144l-42 108 M404 144l42 108 M404 144v108', 'gt');
    out += p('M352 252h104c-10 22 -94 22 -104 0Z', 'gf gk');
    // Milled coin stacks inside right pan
    out += range(6).map((i) => p(ell(388, 246 - i * 6, 17, 5), 'gf gk')).join('');
    out += range(4).map((i) => p(ell(422, 246 - i * 6, 15, 4.5), 'n7 sb')).join('');

    // Foreground Precision Assessment Inspection Loupe crossing pedestal right
    out += p(circ(352, 338, 26), 'nf sb');
    out += p(circ(352, 338, 19), 'sf g');
    out += p('M372 356l28 24l-8 8l-28 -24Z', 'gf gk');
    return out;
  },

  /** 8. Architectural Semicircular Arbitral Tribunal Hearing Chamber, 3 Dais Chairs, Lecterns & Ribboned Award */
  'arbitration-adr'() {
    let out = '';
    // Semicircular Acoustic Timber-Panelled Arbitral Hearing Rotunda wall
    out += p('M56 238A204 176 0 0 1 464 238', 'n8 s');
    out += p('M74 238A186 158 0 0 1 446 238', 'sd');
    // Vertical acoustic wall ribs around chamber curve
    out += p(range(17).map((i) => {
      const a = Math.PI + (i / 16) * Math.PI;
      return seg([260 + 204 * Math.cos(a), 238 + 176 * Math.sin(a)], [260 + 186 * Math.cos(a), 238 + 158 * Math.sin(a)]);
    }).join(''), 'st');

    // Sweeping Curved Rosewood & Steel Arbitrators' Dais Table
    out += p('M92 238A168 124 0 0 1 428 238L392 246A132 94 0 0 0 128 246Z', 'n7 gk');
    out += p('M128 246h264v18H128Z', 'nf g');

    // Three High-Back Leather & Brass Judicial Tribunal Chairs (Equal Impartial Bench)
    [
      [148, 146, 'sf sb'],
      [260, 108, 'gf gk'],
      [372, 146, 'sf sb'],
    ].forEach(([cx, cy, cls]) => {
      const x = Number(cx), y = Number(cy), c = String(cls);
      out += p(`M${x - 22} ${y + 18}v-34c0 -10 44 -10 44 0v34Z`, c);
      out += p(`M${x - 16} ${y + 14}v-26c0 -6 32 -6 32 0v26`, 'st');
      // Brass gooseneck microphone curving forward onto table
      out += p(`M${x} ${y + 38}c0 -12 8 -20 14 -24`, 'sb');
      out += p(circ(x + 15, y + 13, 2.5), 'gk');
    });

    // Opposing Party Counsel Lecterns & Stacked Pleadings Volumes (Left & Right Foreground)
    out += isometricPrism(58, 338, 86, 54, 32, 'n7 sb', 'nf s', 'n8 s');
    out += isometricPrism(384, 338, 86, 54, 32, 'n7 sb', 'nf s', 'n8 s');
    // Brass Table Clock / Procedural Timer & Ribboned Final Award Manuscript Centerpiece
    out += p('M186 292h148v76H186Z', 'nf gk');
    out += p('M204 310h112 M204 322h96 M204 334h108 M204 346h88', 'st');
    out += waxSeal(314, 348, 18, 'cf c');
    // Brass Tribunal Timepiece / Compass centered on table
    out += p(circ(260, 212, 22), 'nf gk');
    out += p(circ(260, 212, 15), 'sf sb');
    out += p('M260 198v14l9 7', 'gk');
    return out;
  },

  /** 9. Terraced Open-Cast Odisha Ore Mine Amphitheatre, Latticed Headframe, Ore Conveyor & Crystal Seam */
  'mining-laws'() {
    let out = '';
    // Deep Geological Cross-Section Bedrock Cutaway Block
    out += p('M46 178L260 88L474 178V316L260 396L46 316Z', 'nf s');
    // Stratified geological iron-ore / chromite bands on front-left & front-right cutaway walls
    out += p('M46 218L260 298L474 218 M46 254L260 334L474 254 M46 286L260 366L474 286', 'gt');
    out += p('M46 236L260 316L474 236', 'ct');
    // Vertical fracture hatch lines inside ore strata
    out += p(range(14).map((i) => `M${62 + i * 14} ${224 + i * 5}v28`).join(''), 'st');
    out += p(range(14).map((i) => `M${274 + i * 14} ${326 - i * 5}v26`).join(''), 'st');

    // Top Undulating Surface Forest Contour Perimeter
    out += p('M46 178L260 88L474 178L260 268Z', 'n8 e');
    // Terraced Concentric Open-Cast Pit Benches descending into center quarry
    [1, 0.78, 0.56, 0.36].forEach((s, idx) => {
      const rx = 148 * s, ry = 66 * s, cy = 176 + idx * 14;
      out += p(ell(260, cy, rx, ry), idx % 2 === 0 ? 'gf gk' : 'n7 s');
      out += p(ell(260, cy + 5, rx * 0.96, ry * 0.96), 'gt');
    });

    // Steel Latticed Mine Headframe / Winding Tower & Pulley Wheel crowning upper-left ridge
    const hx = 178, hy = 128;
    out += p(`M${hx - 24} ${hy}L${hx - 10} ${hy - 78}h20L${hx + 24} ${hy}`, 'sb');
    out += p(`M${hx - 18} ${hy - 28}h36 M${hx - 14} ${hy - 54}h28 M${hx - 18} ${hy - 28}l32 -26 M${hx + 18} ${hy - 28}l-32 -26`, 'st');
    out += p(circ(hx, hy - 78, 13), 'gf gk');
    // Diagonal Ore Conveyor Truss descending right
    out += p(`M${hx + 10} ${hy - 48}L366 154l6 12L${hx + 14} ${hy - 36}Z`, 'n7 sb');

    // Clustered Polyhedral Mineral Crystal Seam emerging right-ridge (Amber Gold)
    out += p('M368 188l16 -38l18 14l-10 32Z M388 192l22 -44l14 18l-16 34Z M354 192l8 -26l14 10l-4 22Z', 'gf gk');
    return out;
  },

  /** 10. Cathedral-Scale 220kV Transmission Pylon Line with Catenary Cables & Brass Hydro-Turbine Rotor */
  'electricity-laws'() {
    let out = '';
    // Horizon undulating ground datum + distant receding perspective pylons
    out += p('M36 332c96 -14 192 -12 448 4', 'st');
    // Distant smaller perspective tower (Back-Right)
    out += p('M406 206l-18 126 M406 206l18 126 M382 232h48 M376 260h60', 'sd');

    // Monumental Primary 220kV Double-Circuit Steel Lattice Tower (Center-Right)
    const tx = 312;
    out += p(`M${tx} 46L${tx - 54} 348h108Z`, 'nf sb');
    // Tapered diagonal X-bracing inside steel lattice body
    out += p(
      `M${tx - 14} 118l28 48 M${tx + 14} 118l-28 48 M${tx - 24} 166l48 56 M${tx + 24} 166l-48 56` +
        `M${tx - 34} 222l68 62 M${tx + 34} 222l-68 62 M${tx - 44} 284l88 64 M${tx + 44} 284l-88 64`,
      'st',
    );
    // Three cantilevered steel cross-arms
    out += p(`M${tx - 78} 118h156l-12 -14H${tx - 66}Z M${tx - 102} 174h204l-14 -14H${tx - 88}Z M${tx - 72} 234h144`, 'n7 sb');
    // Hanging glass & gold ceramic insulator strings + high-voltage catenary cables sweeping left-to-right
    [
      [tx - 74, 118],
      [tx + 74, 118],
      [tx - 98, 174],
      [tx + 98, 174],
    ].forEach(([ix, iy]) => {
      out += p(`M${ix} ${iy}v22`, 'gk');
      out += p(circ(ix, iy + 25, 4.5), 'cf c');
    });
    // Sweeping twin power conductor catenaries spanning horizon
    out += p(`M44 102Q${tx - 120} 176 ${tx - 74} 144Q384 188 476 232`, 'gk');
    out += p(`M44 166Q${tx - 135} 234 ${tx - 98} 200Q380 236 476 260`, 's');

    // Foreground Heavy Brass Hydro/Thermal Turbine Rotor Wheel (Lower-Left)
    const rx = 136, ry = 286;
    out += p(circ(rx, ry, 76), 'nf sb');
    out += p(circ(rx, ry, 64), 'n8 g');
    // 12 curved sculpted turbine impeller blades
    out += p(
      range(12)
        .map((i) => {
          const a = (i / 12) * T;
          const b = a + 0.36;
          return `M${n(rx + 22 * Math.cos(a))} ${n(ry + 22 * Math.sin(a))}Q${n(rx + 46 * Math.cos(a + 0.14))} ${n(ry + 46 * Math.sin(a + 0.14))} ${n(rx + 62 * Math.cos(b))} ${n(ry + 62 * Math.sin(b))}`;
        })
        .join(''),
      'gf gk',
    );
    out += p(circ(rx, ry, 22), 'gf gk');
    out += p(circ(rx, ry, 9), 'n8 sb');
    return out;
  },

  /** 11. Wind Turbines & Tilted Solar Panels over Terraced Forest Watershed & Winding River */
  'environmental-energy'() {
    let out = '';
    // Distant Mountain Ridge & Terraced Watershed Hills in emerald-patina & steel
    out += p('M44 268c54 -48 118 -56 178 -18c64 40 132 14 198 -22c24 -12 42 -10 56 -2v124H44Z', 'n8 e');
    out += p('M44 294c76 -34 148 -8 228 18c74 24 142 6 204 -26v82H44Z', 'ef e');
    // Fine topographic contour lines & botanical tree crowns along ridge
    out += p(range(5).map((i) => `M54 ${268 + i * 11}c68 -24 134 12 212 -4`).join(''), 'et');
    [76, 98, 122, 148, 398, 422, 446].forEach((tx, idx) => {
      const ty = idx < 4 ? 236 - (idx % 2) * 10 : 216 + (idx % 2) * 12;
      out += p(`M${tx} ${ty}v-16 M${tx - 10} ${ty - 6}c0 -14 20 -14 20 0Z`, 'ef e');
    });

    // Twin Modern Clean-Energy Wind Turbines rising smoothly from ridge (Left-Center)
    [
      [152, 134, 62],
      [234, 166, 44],
    ].forEach(([tx, ty, blen]) => {
      out += p(`M${tx - 4} ${ty + 114}L${tx - 1.5} ${ty}h3L${tx + 4} ${ty + 114}Z`, 'n7 sb');
      out += p(circ(tx, ty, 5), 'gf gk');
      // 3 aerodynamic tapered blades
      out += [0, 2.094, 4.188].map((a) => {
        const bx = tx + blen * Math.cos(a - 0.5), by = ty + blen * Math.sin(a - 0.5);
        const mx = tx + blen * 0.45 * Math.cos(a - 0.38), my = ty + blen * 0.45 * Math.sin(a - 0.38);
        return p(`M${tx} ${ty}Q${n(mx)} ${n(my)} ${n(bx)} ${n(by)}L${tx} ${ty}`, 'sf sb');
      }).join('');
    });

    // Faceted Tilted Photovoltaic Solar Arrays in 3D isometric perspective (Right)
    [
      [304, 212],
      [256, 256],
    ].forEach(([sx, sy]) => {
      out += p(`M${sx + 26} ${sy + 48}v34 M${sx + 104} ${sy + 18}v34`, 'sd');
      out += p(`M${sx} ${sy + 38}l116 -46l48 34l-116 46Z`, 'nf gk');
      // Solar photovoltaic cell grid mullions
      out += p(
        range(5).map((i) => `M${n(sx + i * 24)} ${n(sy + 38 - i * 9.5)}l48 34`).join('') +
          range(3).map((j) => `M${n(sx + 12 + j * 14)} ${n(sy + 47 + j * 9)}l116 -46`).join(''),
        'st',
      );
    });

    // Winding Clear River Basin Ribbon across foreground bottom
    out += p('M44 344c92 -28 164 22 252 -6c88 -28 128 -10 180 8v28H44Z', 'sf sb');
    out += p('M44 354c92 -26 164 20 252 -6c88 -26 128 -8 180 8', 'e');
    return out;
  },

  /** 12. Optical Surveyor's Theodolite on Tripod, Multi-Pier Highway Viaduct & Unrolled Site Plan */
  'real-estate-infrastructure'() {
    let out = '';
    // Receding Perspective Multi-Pier Highway / Viaduct Span across upper background
    out += p('M48 168c116 -24 256 -28 424 12v22c-168 -36 -308 -32 -424 -8Z', 'n7 sb');
    out += p('M48 176c116 -24 256 -28 424 12', 'gk');
    // Tapering concrete bridge piers descending into surveyed ground contour
    [98, 174, 256, 344, 424].forEach((px, idx) => {
      const topY = 186 + (idx === 2 ? -6 : 0);
      const w = 16 - idx * 1.4;
      out += p(`M${n(px - w / 2)} ${topY}h${w}l2 94h${-w - 4}Z`, 'n8 s');
    });

    // Foreground Brass Optical Surveyor's Theodolite mounted on Splayed Tripod (Left-Center)
    const tx = 178, ty = 196;
    // Three splayed tripod legs anchored firmly
    out += p(`M${tx} ${ty + 28}L98 372h12L${tx + 6} ${ty + 28} M${tx} ${ty + 28}v146 M${tx} ${ty + 28}L258 372h-12L${tx - 6} ${ty + 28}`, 'n8 s');
    // Brass leveling tribrach plate & U-standard telescope housing
    out += p(`M${tx - 24} ${ty + 18}h48v10h-48Z`, 'gf gk');
    out += p(`M${tx - 18} ${ty + 18}v-34h36v34`, 'gf g');
    // Optical barrel telescope & objective lens gleaming silver/gold
    out += p(`M${tx - 38} ${ty - 24}h78v18h-78Z`, 'n7 sb');
    out += p(circ(tx + 40, ty - 15, 9), 'gf gk');
    out += p(`M${tx - 46} ${ty - 20}h8v10h-8Z`, 'gf g');

    // Unrolled Isometric Cadastral Site Plan & Weighted Survey Deed Scroll (Bottom-Right)
    out += p('M246 318l132 -66l94 46l-132 66Z', 'nf sb');
    // Cadastral plot boundary lines & highway right-of-way hatched across map
    out += p('M286 298l68 34 M318 282l68 34 M266 328l112 -56', 'st');
    out += p('M264 316l124 -44 M276 324l124 -44', 'ct');
    // Heavy rolled cylindrical edge of site blueprint
    out += p('M340 364l132 -66c10 -4 16 14 4 20l-132 66Z', 'gf gk');
    // Architect's Set Square & Compass resting on map margin
    out += p('M312 310l42 -20v30Z', 'sf g');
    return out;
  },

  /** 13. Sculpted Ribbed Industrial Safety Helmet, Riveted Steel I-Beam, Factory Gear & Scales of Justice */
  'labour-employment'() {
    let out = '';
    // Architectural Multi-Bay Saw-Tooth Industrial Factory Roof silhouette in recessed background
    out += p('M56 176l68 -54v54l68 -54v54l68 -54v54l68 -54v54v166H56Z', 'nf s');
    out += p(range(4).map((i) => `M${78 + i * 68} 194h44v48h-44Z`).join(''), 'st');
    // Tall smokestack / ventilation flue on far left bay
    out += p('M72 162V64h22v82', 'n8 s');
    out += p('M72 74h22', 'gk');

    // Heavy Riveted Steel I-Beam Structural Girder running horizontally across lower middle
    out += p('M52 288h416v14H52Z M52 346h416v14H52Z M64 302h392v44H64Z', 'n7 sb');
    out += p(range(12).map((i) => circ(82 + i * 32, 324, 3)).join(''), 'gf g');

    // Sculpted Domed Engineer's Safety Helmet resting center-left atop steel girder
    const hx = 178, hy = 274;
    out += p(`M${hx - 74} ${hy}c0 -58 34 -94 74 -94s74 36 74 94`, 'gf gk');
    // Raised central helmet crown rib & ventilation ridges
    out += p(`M${hx - 12} ${hy - 94}h24v82h-24Z`, 'n8 gk');
    out += p(`M${hx - 48} ${hy - 58}c-4 18 -4 38 0 58 M${hx + 48} ${hy - 58}c4 18 4 38 0 58`, 'st');
    // Sweeping front safety visor brim
    out += p(`M${hx - 82} ${hy}h164c6 0 10 14 -6 14H${hx - 76}c-16 0 -12 -14 -6 -14Z`, 'n7 sb');

    // Heavy Cast-Steel Industrial Gear meshing right of helmet
    out += gear(366, 224, 62, 14, 'n8 sb', 'nf g');

    // Fine Hanging Workplace Balance Beam suspended above factory bay (Right-Top)
    out += p('M366 64v48 M316 88h100', 'gk');
    out += p('M316 88l-14 40h28Z M416 88l-14 40h28Z', 'st');
    out += p('M300 128h32c0 10 -32 10 -32 0Z M400 128h32c0 10 -32 10 -32 0Z', 'ef e');
    return out;
  },

  /** 14. Neo-Classical Fluted Sanctuary Alcove Dome sheltering Twin Joined Bands, Botanical Olive Stems & Heraldic Hearth */
  'family-matrimonial'() {
    let out = '';
    // Stepped quiet marble sanctuary plinth
    out += p('M72 356h376v12H72Z M92 344h336v12H92Z', 'n8 s');
    out += p('M92 344h336', 'gk');

    // Grand Fluted Classical Sanctuary Arch / Pavilion Sheltering Hearth
    out += p('M108 344V202a152 146 0 0 1 304 0v142Z', 'nf g');
    out += p('M124 344V204a136 130 0 0 1 272 0v140', 'sd');
    // Architectural keystone archivolts curving over top vault
    out += p(range(9).map((i) => {
      const a = Math.PI + ((i + 1) / 10) * Math.PI;
      return seg([260 + 152 * Math.cos(a), 202 + 146 * Math.sin(a)], [260 + 136 * Math.cos(a), 204 + 130 * Math.sin(a)]);
    }).join(''), 'gt');

    // Twin Slender Fluted Sanctuary Columns inside arch shoulders
    out += flutedColumn(148, 198, 344, 7.5, 6.5);
    out += flutedColumn(372, 198, 344, 7.5, 6.5);

    // Velvet Draped Cushion Pedestal centered beneath sanctuary
    out += p('M194 316h132l12 28H182Z', 'n7 sb');
    out += p('M204 286c34 -12 78 -12 112 0l12 30H192Z', 'n8 g');

    // Twin Sculpted 3D Interlocked Silver & Antique-Gold Wedding Bands resting center
    out += p(circ(234, 212, 42), 'sb');
    out += p(circ(234, 212, 33), 'n8 s');
    out += p(circ(286, 212, 42), 'gk');
    out += p(circ(286, 212, 33), 'n8 g');
    // Beveled inner rim highlights at intersection
    out += p('M258 178A38 38 0 0 1 258 246', 'sb');

    // Symmetrical Veined Botanical Olive Branches sweeping around base of rings (emerald patina)
    [-1, 1].forEach((side) => {
      out += p(`M260 282c${side * 36} -8 ${side * 66} -28 ${side * 86} -62`, 'e');
      range(5).forEach((i) => {
        const lx = 260 + side * (24 + i * 14), ly = 276 - i * 11;
        out += p(ell(lx, ly, 8, 4), 'ef e');
      });
    });

    // Hanging Sanctuary Crown Finial suspended softly from arch keystone
    out += p('M260 56v42', 'gt');
    out += p('M250 98h20l-4 14h-12Z', 'gf gk');
    return out;
  },

  /** 15. Cut-Away Mechanical Chronometer Escapement Gears, Brass Fountain Nib Drawing Spiral & Odisha Tarakasi Filigree */
  'intellectual-property'() {
    let out = '';
    // Open Inventor's Manuscript & Architectural Specification Sheet behind center
    out += p('M58 64h256v244H58Z', 'nf s');
    out += p('M72 78h228v216H72Z', 'sd');

    // Intricate Exposed Mechanical Patent Chronometer / Gearworks Movement (Left-Center)
    out += gear(174, 186, 78, 18, 'gf gk', 'n8 s');
    out += gear(278, 126, 44, 12, 'n7 sb', 'nf g');
    out += gear(112, 274, 34, 10, 'ef e', 'n8 s');
    // Engraved balance cock bridge curving over primary gearwheel
    out += p('M124 148c32 -24 68 -24 100 0l-14 26c-22 -14 -50 -14 -72 0Z', 'n7 gk');
    out += p(circ(174, 152, 6), 'cf c');

    // Sculpted Silver Fountain Pen Nib & Golden Construction Spiral (Right-Top)
    out += p('M346 54h44l8 108l-30 44l-30 -44Z', 'n7 sb');
    out += p('M346 68h44', 'gk');
    out += p('M368 158v48', 'gk');
    out += p(circ(368, 154, 4.5), 'gf gk');
    // Delicate Golden-Ratio logarithmic spiral drawn from nib tip
    out += p('M368 206c0 24 -24 38 -48 30c-30 -10 -42 -48 -24 -76c22 -34 72 -40 108 -14', 'gk');

    // Odisha Cuttack Silver Filigree (Tarakasi) Craft GI Medallion (Bottom-Right)
    const fx = 398, fy = 304;
    out += p(circ(fx, fy, 74), 'nf sb');
    out += p(circ(fx, fy, 66), 'n8 g');
    // Scalloped double ring of silver filigree petals
    range(16).forEach((i) => {
      const a = (i / 16) * T;
      out += p(ell(fx + 46 * Math.cos(a), fy + 46 * Math.sin(a), 11, 5.5), 'sf sb');
    });
    range(12).forEach((i) => {
      const a = (i / 12) * T;
      out += p(ell(fx + 25 * Math.cos(a), fy + 25 * Math.sin(a), 8, 4), 'gf gk');
    });
    out += p(circ(fx, fy, 11), 'cf c');
    return out;
  },
};

export const practicePlate = (slug: string) => practicePlates[slug]();
