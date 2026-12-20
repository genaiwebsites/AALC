/**
 * Static multi-color architectural & legal lithographs for the 15 Practice Area subpage heroes.
 * Styled around the Chambers' steel-silver (#9bb4ce) and antique-gold (--gold) palette
 * with deep navy panel occlusion (.nf / .n8) and restrained judicial accents (.c crimson, .e emerald).
 * Zero stroke animation: crisp on initial paint.
 */
type P = [number, number];
const T = Math.PI * 2;
const n = (v: number) => String(Math.round(v * 10) / 10);
const rect = (x: number, y: number, w: number, h: number, r = 0) =>
  r
    ? `M${n(x + r)} ${n(y)}h${n(w - 2 * r)}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(r)}v${n(h - 2 * r)}a${n(r)} ${n(r)} 0 0 1 ${n(-r)} ${n(r)}h${n(-(w - 2 * r))}a${n(r)} ${n(r)} 0 0 1 ${n(-r)} ${n(-r)}v${n(-(h - 2 * r))}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(-r)}Z`
    : `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;
const circ = (cx: number, cy: number, r: number) =>
  `M${n(cx + r)} ${n(cy)}A${n(r)} ${n(r)} 0 1 1 ${n(cx - r)} ${n(cy)}A${n(r)} ${n(r)} 0 1 1 ${n(cx + r)} ${n(cy)}`;
const ell = (cx: number, cy: number, rx: number, ry: number) =>
  `M${n(cx + rx)} ${n(cy)}A${n(rx)} ${n(ry)} 0 1 1 ${n(cx - rx)} ${n(cy)}A${n(rx)} ${n(ry)} 0 1 1 ${n(cx + rx)} ${n(cy)}`;
const seg = (a: P, b: P) => `M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}`;
const poly = (pts: P[], close = false) =>
  'M' + pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L') + (close ? 'Z' : '');
const range = (c: number) => Array.from({ length: c }, (_, i) => i);

const path = (d: string, cls = 's') => `<path class="${cls}" d="${d}"/>`;
const label = (x: number, y: number, txt: string, cls = 'tg', size = 10, anchor: 'start' | 'middle' | 'end' = 'middle') =>
  `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" font-size="${size}" class="${cls}">${txt}</text>`;

function frameDatum(tagLeft: string, tagRight: string) {
  let out = '';
  // Subtle blueprint registration ticks at 4 corners + bottom datum rule
  const c = 18;
  out += path(
    `M20 ${20 + c}V20h${c} M500 ${20 + c}V20h-${c} M20 ${400 - c}V400h${c} M500 ${400 - c}V400h-${c}`,
    'sd',
  );
  out += path('M46 392h428', 'sd');
  out += range(15).map((i) => path(`M${n(58 + i * 28.8)} 389v6`, 'sd')).join('');
  out += label(28, 30, tagLeft, 'ts', 8.5, 'start');
  out += label(492, 30, tagRight, 'tg', 8.5, 'end');
  return out;
}

function pillar(cx: number, topY: number, botY: number, r = 9, cls = 'n8 s') {
  let out = '';
  out += path(rect(cx - r, topY + 8, r * 2, botY - topY - 16), cls);
  out += path(rect(cx - r - 4, topY, (r + 4) * 2, 8) + rect(cx - r - 5, botY - 8, (r + 5) * 2, 8), 'nf g');
  out += path(range(4).map((i) => `M${n(cx - r + 4 + i * ((r * 2 - 8) / 3))} ${topY + 10}V${botY - 10}`).join(''), 'sd');
  return out;
}

function seal(cx: number, cy: number, r: number, cls = 'cf c') {
  let out = '';
  const pts: P[] = range(24).map((i) => {
    const a = (i / 24) * T;
    const rad = i % 2 === 0 ? r : r * 0.86;
    return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
  });
  out += path(poly(pts, true), cls);
  out += path(circ(cx, cy, r * 0.66), 'c');
  out += path(circ(cx, cy, r * 0.44), 'g t');
  // Ribbon tails
  out += path(`M${n(cx - 7)} ${n(cy + r * 0.72)}l-6 26l6 -5l5 5l3 -26Z M${n(cx + 3)} ${n(cy + r * 0.72)}l4 28l5 -6l5 6l-5 -28Z`, cls);
  return out;
}

const practicePlates: Record<string, () => string> = {
  'tender-public-procurement'() {
    let out = frameDatum('PUBLIC PROCUREMENT', 'ART. 14 · GFR 2017');
    // Background technical specification & NIT blueprint folio
    out += path(rect(56, 48, 280, 316, 3), 'nf s');
    out += path(rect(56, 48, 280, 38, 3), 'n8 s');
    out += label(74, 71, 'NOTICE INVITING TENDER (NIT)', 'ts', 10, 'start');
    out += label(320, 71, 'BID EVAL', 'tg', 9.5, 'end');

    // Technical grid / BoQ matrix lines inside folio
    out += path(
      range(5).map((i) => `M74 ${112 + i * 26}h244`).join('') + 'M158 104v124 M236 104v124',
      'sd',
    );
    out += label(76, 106, 'CRITERIA', 'ts', 8, 'start');
    out += label(196, 106, 'TECHNICAL', 'ts', 8, 'middle');
    out += label(276, 106, 'FINANCIAL', 'ts', 8, 'middle');

    // Row 1: Eligible & Qualified (Emerald checks + progress bars)
    out += path(rect(74, 118, 244, 20, 2), 'ef');
    out += path('M170 128l4 4l9 -9 M252 128l4 4l9 -9', 'e');
    out += path('M82 128h58', 's');

    // Row 2: Eligible & Qualified (Gold highest score L1)
    out += path(rect(74, 144, 244, 20, 2), 'gf');
    out += path('M170 154l4 4l9 -9', 'g');
    out += label(276, 157, 'L-1 AWARD', 'tg', 8.5, 'middle');
    out += path('M82 154h64', 'gk');

    // Row 3: Disqualified / Blacklisting challenge (Crimson mark)
    out += path(rect(74, 170, 244, 20, 2), 'cf');
    out += path('M170 176l9 9 M179 176l-9 9', 'c');
    out += label(276, 183, 'REJECTED', 'tc', 8.5, 'middle');
    out += path('M82 180h52', 's');

    // Row 4: EMD / Bank Guarantee bar
    out += path(rect(74, 196, 244, 20, 2), 'sf');
    out += path('M82 206h142 M244 206h60', 'sb');

    // Bank Guarantee / EMD Financial Instrument Box at bottom-left
    out += path(rect(74, 246, 166, 94, 2), 'n8 g');
    out += path(rect(82, 254, 150, 78), 'sd');
    out += label(92, 271, 'BANK GUARANTEE & EMD', 'tg', 8.5, 'start');
    out += path('M92 284h128 M92 296h108 M92 308h120', 's t');
    out += label(92, 324, 'PRE-BID REPRESENTATION', 'ts', 7.5, 'start');

    // Front Overlapping Sealed Tender Envelope (Right side)
    out += path(rect(272, 194, 192, 134, 3), 'nf g');
    out += path('M272 194L368 258L464 194', 'g');
    out += path('M272 328L332 268 M464 328L404 268', 'sd');
    out += label(368, 224, 'SEALED BID', 'tg', 9, 'middle');
    // Brass proportional divider calipers standing upper-right
    out += path('M388 54L360 176 M388 54L426 176', 'sb');
    out += path('M388 46v12', 'gk');
    out += path(circ(388, 60, 7), 'nf gk');
    out += path('M366 138A38 38 0 0 0 416 138', 'g');
    // Official Crimson Wax Seal locking the tender flap
    out += seal(368, 260, 22, 'cf c');
    return out;
  },

  'administrative-public-law'() {
    let out = '';
    out += label(58, 34, 'WRIT JURISDICTION · HIGH COURT', 'ts', 8.5, 'start');
    out += label(462, 34, 'ARTICLES 226 & 227', 'tg', 8.5, 'end');
    // Classical High Court Portico framing Constitutional Review
    out += path('M58 118L260 44L462 118Z', 'nf g');
    out += path('M82 112L260 54L438 112Z', 'n8 s');
    out += label(260, 99, 'CONSTITUTIONAL BENCH', 'tg', 9, 'middle');
    out += path(rect(68, 118, 384, 16), 'n8 s');

    // Four Classical Pillars (flanking twin outer + inner bays)
    out += pillar(88, 134, 354, 10, 'n8 s');
    out += pillar(152, 134, 354, 9, 'sf s');
    out += pillar(368, 134, 354, 9, 'sf s');
    out += pillar(432, 134, 354, 10, 'n8 s');

    // Stylobate Base Steps
    out += path(rect(52, 354, 416, 10) + rect(42, 364, 436, 10), 'n8 s');

    // Central Writ Petition Scroll & Judicial Review Prism
    out += path(rect(180, 148, 160, 194, 3), 'nf sb');
    out += path(rect(186, 154, 148, 182), 'sd');
    out += label(260, 174, 'WRIT OF CERTIORARI', 'tg', 8.5, 'middle');
    out += label(260, 187, 'MANDAMUS · PROHIBITION', 'ts', 7, 'middle');

    // Three Concentric Grounds of Review (Illegality, Irrationality, Natural Justice)
    out += path(circ(260, 246, 46), 'sf s');
    out += path(circ(260, 246, 31), 'gf g');
    out += path(circ(260, 246, 14), 'cf c');
    // Radial checks connecting to executive action bars
    out += path('M214 246h-22 M306 246h22 M260 200v-10 M260 292v18', 'gk');
    out += path('M198 312h124 M198 322h96', 's t');

    // Left bay: Administrative Order folio struck down / examined
    out += path(rect(104, 174, 36, 148, 2), 'n8 s');
    out += path(range(8).map((i) => `M110 ${190 + i * 15}h24`).join(''), 'sd');
    // Right bay: Supervisory Art. 227 Tribunal hierarchy nodes
    out += path(rect(380, 174, 36, 148, 2), 'n8 g');
    out += path(circ(398, 204, 9) + circ(398, 246, 9) + circ(398, 288, 9), 'gf g');
    out += path('M398 213v24 M398 255v24', 's');
    return out;
  },

  'service-law'() {
    let out = frameDatum('PUBLIC EMPLOYMENT', 'ART. 309 · ART. 311');
    // Stepped Cadre / Seniority & Promotion Ladder (Left-Center)
    const steps = 6;
    out += range(steps).map((i) => {
      const x = 66 + i * 32, y = 326 - i * 38, w = 230 - i * 24;
      const cls = i === steps - 1 ? 'gf g' : i % 2 === 0 ? 'n8 s' : 'sf s';
      return path(rect(x, y, w, 28, 2), cls) + path(`M${n(x + 12)} ${n(y + 14)}h${n(w * 0.42)}`, i === steps - 1 ? 'gk' : 'sd');
    }).join('');
    out += label(66, 86, 'SENIORITY & CADRE', 'tg', 8.5, 'start');
    out += path('M66 96h104', 'sd');

    // Departmental Inquiry Dossier (Right-Top overlapping card)
    out += path(rect(278, 56, 186, 176, 3), 'nf sb');
    out += path(rect(278, 56, 186, 30, 3), 'n8 g');
    out += label(371, 75, 'ART. 311 INQUIRY', 'tg', 9.5, 'middle');
    const checks = [
      ['Article of Charge', 'e'],
      ['Opportunity to Hear', 'e'],
      ['Reasoned Order', 'g'],
      ['Disproportionate Penalty', 'c'],
    ];
    out += checks.map((c, idx) => {
      const y = 104 + idx * 28;
      return (
        path(rect(294, y - 9, 13, 13, 2), c[1] === 'c' ? 'cf c' : c[1] === 'g' ? 'gf g' : 'ef e') +
        (c[1] === 'c' ? path(`M297 ${y - 6}l7 7 M304 ${y - 6}l-7 7`, 'c') : path(`M297 ${y - 2}l3 3l5 -6`, c[1])) +
        label(315, y + 1, c[0], 'ts', 8.5, 'start')
      );
    }).join('');

    // Bottom-Right Pension & Retirement Benefit Seal / Folio
    out += path(rect(246, 252, 218, 114, 3), 'n8 s');
    out += path(circ(302, 309, 34), 'gf g');
    out += path(circ(302, 309, 22), 'nf s');
    out += path('M302 275v34l24 14', 'gk');
    out += label(352, 286, 'PENSION & GRATUITY', 'tg', 8.5, 'start');
    out += path('M352 300h92 M352 314h84 M352 328h72 M352 342h88', 'sd');
    return out;
  },

  'company-commercial'() {
    let out = frameDatum('CORPORATE & COMMERCIAL', 'COMPANIES ACT · SEC. 12A');
    // Ornate Engraved Share Certificate (Left-Back)
    out += path(rect(48, 56, 286, 222, 3), 'nf g');
    out += path(rect(58, 66, 266, 202), 'sd');
    out += path(rect(64, 72, 254, 190), 'g t');
    // Corner rosettes
    out += [
      [64, 72],
      [318, 72],
      [64, 262],
      [318, 262],
    ].map(([rx, ry]) => path(circ(rx, ry, 6), 'nf g')).join('');
    out += label(191, 96, 'SHAREHOLDERS & GOVERNANCE', 'tg', 9.5, 'middle');
    out += path('M96 106h190', 'g');

    // Cap-Table Equity Ring (showing 10% oppression & 51% / 75% special resolution slices)
    const cx = 148, cy = 186, r = 50;
    out += path(circ(cx, cy, r), 'sf s');
    out += path(`M${cx} ${cy}L${cx} ${cy - r}A${r} ${r} 0 1 1 ${n(cx - r * 0.8)} ${n(cy + r * 0.6)}Z`, 'gf g');
    out += path(`M${cx} ${cy}L${n(cx - r * 0.8)} ${n(cy + r * 0.6)}A${r} ${r} 0 0 1 ${n(cx - r * 0.55)} ${n(cy - r * 0.83)}Z`, 'cf c');
    out += path(circ(cx, cy, 20), 'nf g');
    out += label(cx, cy + 3, '2013', 'tg', 9, 'middle');

    // Governance Boardroom Table / Clauses next to Cap-table (well above overlapping contract card)
    out += label(214, 130, 'EQUITY SHARES', 'ts', 8, 'start');
    out += path('M214 140h84 M214 150h72', 's');
    out += label(214, 168, '10% MINORITY', 'tc', 8, 'start');
    out += path('M214 176h68', 'c');

    // Executed Commercial Contract Card (Front-Right)
    out += path(rect(256, 188, 212, 180, 3), 'nf sb');
    out += path(rect(256, 188, 212, 32, 3), 'n8 s');
    out += label(362, 208, 'COMMERCIAL CONTRACT', 'ts', 9, 'middle');
    out += path(
      range(4).map((i) => `M274 ${238 + i * 15}h${174 - (i % 2) * 26}`).join(''),
      'sd',
    );
    // Stamp duty embossment & signature flourish
    out += path(rect(274, 308, 92, 40, 2), 'ef e');
    out += label(320, 326, 'STAMPED', 'te', 8.5, 'middle');
    out += label(320, 338, 'MEDIATION s.12A', 'ts', 6.5, 'middle');
    out += seal(422, 324, 21, 'cf c');
    return out;
  },

  'banking-insolvency'() {
    let out = frameDatum('INSOLVENCY & BANKING', 'IBC 2016 · 2026 AMEND.');
    // Section 53 Insolvency Waterfall Tiers (Left)
    out += path(rect(50, 52, 232, 316, 3), 'nf s');
    out += path(rect(50, 52, 232, 34, 3), 'n8 g');
    out += label(166, 73, 'SEC. 53 WATERFALL', 'tg', 9.5, 'middle');

    const tiers = [
      { w: 196, label: '1 · CIRP & Liquidation Cost', cls: 'ef e', tc: 'te' },
      { w: 186, label: '2 · Secured & Workmen Dues', cls: 'gf g', tc: 'tg' },
      { w: 176, label: '3 · Employee Wages (12M)', cls: 'sf s', tc: 'ts' },
      { w: 166, label: '4 · Unsecured Financial Debt', cls: 'sf s', tc: 'ts' },
      { w: 156, label: '5 · Govt. & Operational Dues', cls: 'n8 s', tc: 'ts' },
      { w: 146, label: '6 · Preference & Equity', cls: 'cf c', tc: 'tc' },
    ];
    out += tiers.map((t, i) => {
      const y = 104 + i * 42;
      return (
        path(rect(68, y, t.w, 24, 2), t.cls) +
        label(76, y + 15, t.label, t.tc, 7.5, 'start')
      );
    }).join('');

    // Committee of Creditors Vault Wheel (Right)
    const cx = 382, cy = 194;
    out += path(circ(cx, cy, 94), 'nf sb');
    out += path(circ(cx, cy, 80), 'n8 s');
    // 66% CoC Voting threshold arc highlighted in gold
    out += path(`M${cx} ${cy - 68}A68 68 0 1 1 ${n(cx - 56)} ${n(cy + 39)}`, 'gk');
    out += path(`M${n(cx - 56)} ${n(cy + 39)}A68 68 0 0 1 ${cx} ${cy - 68}`, 'c');
    // 12 Radial vault locking bolts
    out += range(12).map((i) => {
      const a = (i / 12) * T;
      return path(seg([cx + 42 * Math.cos(a), cy + 42 * Math.sin(a)], [cx + 56 * Math.cos(a), cy + 56 * Math.sin(a)]), i % 3 === 0 ? 'gk' : 's');
    }).join('');
    out += path(circ(cx, cy, 36), 'gf g');
    out += label(cx, cy - 2, '66%', 'tg', 13, 'middle');
    out += label(cx, cy + 12, 'CoC VOTE', 'ts', 7.5, 'middle');

    // Bottom Right Statutory Timeline Badge (14 Days / 7 Days Cure)
    out += path(rect(306, 306, 154, 58, 3), 'n8 g');
    out += label(383, 327, '14 DAYS ADMISSION', 'tg', 8.5, 'middle');
    out += label(383, 343, '7 DAYS CURE · CLEAN SLATE', 'ts', 7.5, 'middle');
    return out;
  },

  'debt-recovery'() {
    let out = frameDatum('SECURED ENFORCEMENT', 'SARFAESI · DRT & DRAT');
    // Architectural Collateral Property Survey Blueprint (Left-Top)
    out += path(rect(52, 56, 224, 174, 3), 'nf s');
    out += path('M68 84h192v130h-192Z', 'sd');
    // Isometric collateral factory / industrial unit elevation
    out += path('M88 188V128l34 -24l34 24v60Z', 'sf s');
    out += path('M156 188V142l68 -16v62Z', 'gf g');
    out += path('M88 148h68 M88 168h68 M174 156v32 M198 150v38', 'sd');
    out += label(164, 73, 'SECURED ASSET & VALUATION', 'tg', 8.5, 'middle');

    // Enforcement Statutory Timeline Rail (Bottom full-width track)
    out += path(rect(52, 254, 416, 114, 3), 'n8 s');
    out += path('M84 316h352', 'gk');
    const nodes = [
      { x: 96, code: 's.13(2)', days: '60 DAYS', cls: 'sf s', tc: 'ts' },
      { x: 196, code: 's.13(4)', days: 'POSSESS', cls: 'gf g', tc: 'tg' },
      { x: 304, code: 's.17 DRT', days: '45 DAYS', cls: 'cf c', tc: 'tc' },
      { x: 408, code: 's.18 DRAT', days: '30 DAYS', cls: 'nf g', tc: 'tg' },
    ];
    out += nodes.map((nd) => (
      path(circ(nd.x, 316, 13), nd.cls) +
      label(nd.x, 286, nd.code, nd.tc, 8.5, 'middle') +
      label(nd.x, 348, nd.days, 'ts', 7.5, 'middle')
    )).join('');

    // Auction Gavel & Reserve Price Card (Right-Top)
    out += path(rect(294, 56, 174, 174, 3), 'nf g');
    // Precision Judicial Gavel angled
    out += path('M344 128l48 -36l16 20l-48 36Z', 'gf g');
    out += path('M378 124l38 48l-10 8l-38 -48Z', 'sf sb');
    out += path(rect(322, 176, 86, 14, 2) + rect(310, 190, 110, 10, 2), 'n8 g');
    out += label(381, 76, 'AUCTION & REDEMPTION', 'tg', 8.5, 'middle');
    return out;
  },

  'taxation'() {
    let out = frameDatum('DIRECT & INDIRECT TAX', 'GST · INCOME-TAX 2025 · CUSTOMS');
    // Double-entry ITC & Tax Demand Comparison Matrix (Left)
    out += path(rect(52, 54, 248, 314, 3), 'nf sb');
    out += path(rect(52, 54, 248, 34, 3), 'n8 g');
    out += label(176, 75, 'LEDGER & ITC RECONCILIATION', 'tg', 9, 'middle');

    // Bar chart columns: CGST, SGST, IGST, Customs vs Demand
    const bars = [
      { x: 82, h1: 112, h2: 96, tag: 'CGST' },
      { x: 132, h1: 112, h2: 96, tag: 'SGST' },
      { x: 182, h1: 152, h2: 118, tag: 'IGST' },
      { x: 232, h1: 88, h2: 78, tag: 'CUS' },
    ];
    out += path('M68 268h216', 's');
    out += bars.map((b) => (
      path(rect(b.x, 268 - b.h1, 16, b.h1), 'sf s') +
      path(rect(b.x + 18, 268 - b.h2, 16, b.h2), 'gf g') +
      label(b.x + 17, 286, b.tag, 'ts', 8, 'middle')
    )).join('');
    out += path(rect(72, 304, 208, 46, 2), 'n8 s');
    out += label(176, 323, '10% APPELLATE PRE-DEPOSIT', 'tg', 8, 'middle');
    out += label(176, 338, 'GSTAT · ITAT · CESTAT', 'ts', 7.5, 'middle');

    // Brass Precision Assessment Balance & Tariff Loupe (Right)
    out += path(rect(318, 54, 152, 314, 3), 'n8 s');
    // Balance standard
    out += path('M394 114v136 M364 250h60', 'sb');
    out += path('M344 134h100', 'gk');
    out += path(circ(394, 114, 6), 'nf gk');
    // Pans
    out += path('M344 134l-14 54h28Z M444 134l-14 54h28Z', 'sd');
    out += path('M324 188h40c0 12 -40 12 -40 0Z', 'gf g');
    out += path('M424 188h40c0 12 -40 12 -40 0Z', 'ef e');
    // Classification Inspection Loupe below scale
    out += path(circ(386, 308, 26), 'nf sb');
    out += path(circ(386, 308, 18), 'gf g');
    out += path('M406 326l26 24', 'gk');
    out += label(386, 312, 'HSN', 'tg', 9, 'middle');
    return out;
  },

  'arbitration-adr'() {
    let out = frameDatum('ARBITRATION & ADR', 'A&C ACT 1996 · MEDIATION 2023');
    // Plan View Semicircular Tripartite Arbitral Bench (Neutral Equal Appointment)
    const cx = 260, cy = 198;
    out += path(`M${cx - 178} ${cy}A178 134 0 0 1 ${cx + 178} ${cy}`, 'sd');
    out += path(`M${cx - 144} ${cy}A144 108 0 0 1 ${cx + 144} ${cy}h-288Z`, 'nf s');
    out += path(`M${cx - 102} ${cy}A102 74 0 0 1 ${cx + 102} ${cy}h-204Z`, 'n8 g');

    // Three Arbitrator Seats along arc
    const seats: [number, number, string, string][] = [
      [148, 134, 'CO-ARBITRATOR', 'sf s'],
      [260, 102, 'PRESIDING ARBITRATOR', 'gf g'],
      [372, 134, 'CO-ARBITRATOR', 'sf s'],
    ];
    out += seats.map(([sx, sy, txt, cls]) => (
      path(rect(sx - 24, sy - 16, 48, 32, 4), cls) +
      path(circ(sx, sy, 8), 'nf sb') +
      label(sx, sy - 24, txt, cls.includes('gf') ? 'tg' : 'ts', 7.5, 'middle')
    )).join('');

    // Opposing Party Submission Podiums at Lower Flanks (Equal Arms)
    out += path(rect(66, 226, 136, 44, 2), 'sf s');
    out += label(134, 252, 'CLAIMANT', 'ts', 8.5, 'middle');
    out += path(rect(318, 226, 136, 44, 2), 'sf s');
    out += label(386, 252, 'RESPONDENT', 'ts', 8.5, 'middle');

    // Signed Award Scroll + Seat Compass Rose + Severability Line (Gayatri Balasamy s.34)
    out += path(rect(164, 286, 192, 84, 3), 'nf g');
    out += label(260, 307, 'ARBITRAL AWARD · SEC. 34', 'tg', 8.5, 'middle');
    out += path('M182 322h156 M182 334h128 M182 348h156', 's t');
    // Severability scissor cut line in emerald/crimson showing valid vs severed part
    out += path('M272 316v42', 'c');
    out += seal(332, 340, 16, 'cf c');
    // Seat Compass center
    out += path(circ(260, 248, 22), 'nf gk');
    out += path('M260 222v52 M234 248h52', 'g');
    return out;
  },

  'mining-laws'() {
    let out = frameDatum('MINING & MINERALS', 'MMDR ACT 1957 · SEC. 9D');
    // Stratified Geological Cross-Section + Open-Cast Benches
    out += path(rect(52, 54, 416, 314, 3), 'nf s');
    // Sky / Surface Forest Boundary strip (Emerald)
    out += path(rect(52, 54, 416, 56, 3), 'n8 e');
    out += path('M52 110c65 -14 115 12 180 4c70 -10 120 14 236 -4', 'e');
    // Surface contour trees / forest clearance markers
    out += [92, 118, 146, 392, 418].map((tx) => path(`M${tx} 104v-20l-8 12h16l-8 -12`, 'ef e')).join('');

    // Terraced Open-Cast Mine Cut (center) with dense bench strata shading
    out += path('M140 110h40v28h36v28h36v28h44v-28h36v-28h36v-28', 'gk');
    out += path('M140 110l40 0v28h36v28h36v28h44v-28h36v-28h36v-28Z', 'gf');
    out += path(
      'M180 138h160 M216 166h88 M252 194h44 M152 124h20 M348 124h20 M190 152h20 M310 152h20',
      'sd',
    );
    // Geological ore strata layers below pit
    out += path('M52 162c95 8 190 -6 416 10', 'sd');
    out += path('M52 214c125 -12 250 18 416 -8', 's');
    out += path('M52 266c110 16 260 -12 416 6', 'g t');
    out += path('M52 318c130 -8 240 14 416 -4', 'sd');

    // Exploration Drill Borehole Columns flanking left & right
    out += [88, 428].map((bx) => (
      path(rect(bx - 12, 110, 24, 246), 'n8 s') +
      path(rect(bx - 8, 148, 16, 34), 'cf c') +
      path(rect(bx - 8, 198, 16, 48), 'gf g') +
      path(rect(bx - 8, 260, 16, 42), 'sf s')
    )).join('');

    // Overlaid Section 9D / Royalty & Transit Pass Compliance Gauge
    out += path(rect(146, 232, 228, 116, 3), 'nf sb');
    out += label(260, 256, 'LEASE · ROYALTY · TRANSIT PASS', 'tg', 8.5, 'middle');
    out += path('M164 274h192', 'sd');
    out += label(166, 294, 'Fe / Cr / BAUXITE / COAL', 'ts', 8, 'start');
    out += label(166, 314, 'MMDR SEC. 9D · REVISION s.30', 'tg', 8, 'start');
    out += label(166, 332, 'ENVIRONMENTAL & FOREST CLEARANCE', 'te', 7.5, 'start');
    return out;
  },

  'electricity-laws'() {
    let out = frameDatum('POWER & REGULATORY', 'ELECTRICITY ACT · OERC · APTEL');
    // High-Voltage Transmission Pylon (Center-Left)
    const tx = 162;
    out += path(
      `M${tx} 64L${tx - 46} 352 M${tx} 64L${tx + 46} 352 M${tx - 66} 118h132 M${tx - 84} 174h168 M${tx - 58} 236h116`,
      'sb',
    );
    // Lattice bracing inside tower
    out += path(
      `M${tx - 10} 118l20 56 M${tx + 10} 118l-20 56 M${tx - 20} 174l40 62 M${tx + 20} 174l-40 62 M${tx - 32} 236l64 116 M${tx + 32} 236l-64 116`,
      'sd',
    );
    // Ceramic insulator strings hanging from cross-arms in gold
    out += [96, 228, 78, 246].map((ix, idx) =>
      path(`M${ix} ${idx < 2 ? 118 : 174}v18`, 'gk') + path(circ(ix, idx < 2 ? 140 : 196, 4), 'gf g')
    ).join('');

    // Captive Generation Dual-Rule Gauge (Right-Top): 26% Ownership / 51% Consumption
    out += path(rect(272, 62, 196, 152, 3), 'nf g');
    out += label(370, 84, 'CAPTIVE RULE 3 METERS', 'tg', 8.5, 'middle');
    out += path(circ(322, 144, 32), 'n8 s');
    out += path('M322 112A32 32 0 0 1 352 154', 'gk');
    out += label(322, 148, '26%', 'tg', 10, 'middle');
    out += label(322, 192, 'OWNERSHIP', 'ts', 7, 'middle');

    out += path(circ(416, 144, 32), 'n8 s');
    out += path('M416 112A32 32 0 1 1 410 176', 'e');
    out += label(416, 148, '51%', 'te', 10, 'middle');
    out += label(416, 192, 'CONSUMED', 'ts', 7, 'middle');

    // Open Access & Tariff Wave Scope (Right-Bottom)
    out += path(rect(272, 232, 196, 128, 3), 'nf sb');
    out += label(370, 254, 'OPEN ACCESS & TARIFF', 'ts', 8.5, 'middle');
    out += path('M286 306h168 M370 268v76', 'sd');
    out += path('M288 306c14 -32 28 -32 42 0s28 32 42 0s28 -32 42 0s28 32 40 0', 'gk');
    out += path('M288 306c14 -18 28 -18 42 0s28 18 42 0s28 -18 42 0s28 18 40 0', 's t');
    return out;
  },

  'environmental-energy'() {
    let out = frameDatum('ENVIRONMENT & ENERGY', 'EIA 2006 · NGT · RENEWABLES');
    // Multi-zone Ecological & EIA Buffer Basin Plate
    out += path(rect(52, 54, 416, 314, 3), 'nf s');
    // Concentric Buffer Impact Zones (EIA / NGT Monitoring Radius)
    out += path(circ(186, 198, 122), 'sd');
    out += path(circ(186, 198, 86), 'ef e');
    out += path(circ(186, 198, 46), 'gf g');

    // Topographic Hill Contours + Clean Hydro Stream across lower bay
    out += range(4).map((i) =>
      path(`M64 ${132 + i * 18}c44 -28 84 16 142 -10s92 -18 148 12`, i % 2 === 0 ? 'e t' : 'sd')
    ).join('');
    out += path('M52 324c78 -24 148 18 232 -6s120 -18 184 10', 'sb');
    out += path('M52 336c78 -24 148 18 232 -6s120 -18 184 10', 'e');

    // Renewable Solar Array Matrix (Upper-Right)
    out += path(rect(308, 72, 142, 92, 3), 'n8 g');
    out += range(4).map((c) => path(`M${322 + c * 32} 84h24v52h-24Z`, 'sf s')).join('');
    out += range(4).map((c) => path(`M${322 + c * 32} 102h24 M${322 + c * 32} 118h24`, 'sd')).join('');
    out += label(379, 152, 'SOLAR & CONSENT', 'tg', 8, 'middle');

    // SPCB Air/Water Monitoring Telemetry Card (Lower-Right)
    out += path(rect(308, 182, 142, 126, 3), 'n8 e');
    out += label(379, 204, 'EC · CTO · CTE', 'te', 9, 'middle');
    out += path('M324 226h110 M324 244h86 M324 262h98 M324 280h74', 's');
    // NGT Eastern Bench Callout
    out += path(circ(186, 198, 18), 'nf e');
    out += path('M186 184v28 M174 196l12 -12l12 12', 'gk');
    out += label(186, 260, 'NGT s.14 / s.16', 'tg', 8.5, 'middle');
    return out;
  },

  'real-estate-infrastructure'() {
    let out = frameDatum('LAND, RERA & TITLE', 'OLR 1960 · RFCTLARR · RERA 2016');
    // Cadastral Survey Settlement Plot Grid (Left-Center)
    out += path(rect(52, 54, 276, 314, 3), 'nf s');
    out += label(68, 76, 'CADASTRAL SURVEY & KHATA PLOT', 'ts', 8.5, 'start');
    // Grid of land parcels with numbered boundaries
    out += path('M68 92h244v224h-244Z', 'n8 s');
    out += path('M152 92v224 M234 92v224 M68 170h244 M68 242h244', 'sd');
    // Highlighted Acquired Highway Corridor slicing diagonally across plots (National Highways Act s.3G)
    out += path('M68 286L312 128', 'c');
    out += path('M68 262L312 104L312 152L68 310Z', 'gf g');
    out += label(112, 134, 'PLOT 412', 'ts', 8, 'middle');
    out += label(194, 134, 'PLOT 413', 'ts', 8, 'middle');
    out += label(272, 206, 'RERA ZONE', 'tg', 8, 'middle');

    // North Survey Compass (Top right of map)
    out += path(circ(286, 122, 18), 'nf sb');
    out += path('M286 104v36 M278 122l8 -18l8 18Z', 'gk');

    // Chain-of-Title & Deed Dossier (Right)
    out += path(rect(344, 54, 126, 314, 3), 'n8 g');
    out += label(407, 78, 'CHAIN OF TITLE', 'tg', 8.5, 'middle');
    const deeds = ['ROR / Patta', '1960 OLR Check', 'Encumbrance', '3G Award', 'RERA s.18'];
    out += deeds.map((d, idx) => {
      const y = 104 + idx * 46;
      return (
        path(rect(358, y, 98, 30, 2), idx === 1 ? 'cf c' : idx === 4 ? 'ef e' : 'nf s') +
        label(407, y + 19, d, idx === 1 ? 'tc' : idx === 4 ? 'te' : 'ts', 8, 'middle')
      );
    }).join('');
    out += seal(407, 342, 15, 'cf c');
    return out;
  },

  'labour-employment'() {
    let out = frameDatum('LABOUR & EMPLOYMENT', '4 LABOUR CODES · POSH 2013');
    // Four Labour Codes Quadrants Hub (Left-Top)
    const qx = 178, qy = 192;
    const quads = [
      { dx: -112, dy: -118, title: 'WAGES CODE', sub: '2019', cls: 'gf g', tc: 'tg' },
      { dx: 8, dy: -118, title: 'IND. RELATIONS', sub: '2020', cls: 'sf s', tc: 'ts' },
      { dx: -112, dy: 8, title: 'SOC. SECURITY', sub: '2020', cls: 'ef e', tc: 'te' },
      { dx: 8, dy: 8, title: 'OSH & SAFETY', sub: '2020', cls: 'n8 s', tc: 'ts' },
    ];
    out += quads.map((q) => (
      path(rect(qx + q.dx, qy + q.dy, 104, 110, 3), q.cls) +
      label(qx + q.dx + 52, qy + q.dy + 48, q.title, q.tc, 8, 'middle') +
      label(qx + q.dx + 52, qy + q.dy + 64, q.sub, 'ts', 8, 'middle')
    )).join('');
    // Central Statutory Union Hub Ring
    out += path(circ(qx, qy, 28), 'nf sb');
    out += path(circ(qx, qy, 20), 'gf g');
    out += label(qx, qy + 3, '2025', 'tg', 9, 'middle');

    // 50% Wage Exclusion Cap Bar Gauge (Right)
    out += path(rect(308, 62, 160, 294, 3), 'nf s');
    out += label(388, 86, '50% WAGE THRESHOLD', 'tg', 8.5, 'middle');
    // Vertical stacked bar
    out += path(rect(344, 110, 56, 104, 2), 'ef e');
    out += label(372, 166, 'BASIC + DA', 'te', 7.5, 'middle');
    out += path(rect(344, 214, 56, 98, 2), 'cf c');
    out += label(372, 266, 'ALLOWANCES', 'tc', 7.5, 'middle');
    // 50% Threshold dashed cutoff needle
    out += path('M324 214h128', 'gk');
    out += label(434, 210, '50%', 'tg', 9, 'middle');
    // POSH Internal Committee badge bottom-right
    out += path(rect(322, 322, 132, 24, 2), 'n8 g');
    out += label(388, 338, 'POSH IC COMPLIANCE', 'tg', 7.5, 'middle');
    return out;
  },

  'family-matrimonial'() {
    let out = frameDatum('FAMILY & MATRIMONIAL', 'CUSTODY · MAINTENANCE · BNSS s.144');
    // Protective Architectural Sanctuary Arch & Mediation Accord
    out += path(rect(56, 52, 408, 316, 3), 'nf s');
    out += path('M116 336V192a144 128 0 0 1 288 0V336', 'n8 g');
    out += path('M136 336V196a124 110 0 0 1 248 0V336', 'sd');

    // Intertwined Silver & Gold Accord Rings inside upper sanctuary
    out += path(circ(224, 164, 48), 'sf sb');
    out += path(circ(296, 164, 48), 'gf g');
    out += path(circ(224, 164, 34), 's t');
    out += path(circ(296, 164, 34), 'g t');

    // Symmetric Olive Branches framing lower Welfare Hearth / Custody Shield
    out += path('M162 276c24 -12 42 -36 52 -64 M358 276c-24 -12 -42 -36 -52 -64', 'e');
    out += [-1, 1].map((side) =>
      range(5).map((i) => {
        const bx = 260 + side * (86 - i * 11), by = 266 - i * 10;
        return path(ell(bx, by, 7, 3.5), 'ef e');
      }).join('')
    ).join('');

    // Central Child Welfare Shield & Settlement Charter
    out += path('M220 228h80v46c0 24 -40 40 -40 40s-40 -16 -40 -40Z', 'nf g');
    out += path('M228 236h64v38c0 18 -32 30 -32 30s-32 -12 -32 -30Z', 'sd');
    out += path(circ(260, 260, 14), 'gf g');
    out += path(circ(260, 260, 6), 'sf sb');
    out += label(260, 336, 'WELFARE · PRIVACY · SETTLEMENT', 'tg', 8.5, 'middle');
    return out;
  },

  'intellectual-property'() {
    let out = frameDatum('INTELLECTUAL PROPERTY', 'TM · COPYRIGHT · PATENT · GI');
    // Typographic Golden-Ratio Trade Mark Grid (Left-Top)
    out += path(rect(52, 54, 212, 206, 3), 'nf sb');
    out += range(7).map((i) => path(`M68 ${82 + i * 24}h180 M${82 + i * 28} 72v168`, 'sd')).join('');
    out += path(circ(158, 156, 62), 'gf g');
    out += path(circ(158, 156, 40), 'sf s');
    out += label(158, 170, 'TM', 'tg', 30, 'middle');
    out += label(228, 108, '®', 'ts', 16, 'middle');

    // Exploded Patent Gears & Engineering Invention (Right-Top)
    out += path(rect(282, 54, 186, 206, 3), 'n8 s');
    const gear = (gx: number, gy: number, r: number, teeth: number, cls: string) => {
      const pts: P[] = range(teeth * 2).map((i) => {
        const a = (i / (teeth * 2)) * T;
        const rad = i % 2 === 0 ? r : r * 0.82;
        return [gx + rad * Math.cos(a), gy + rad * Math.sin(a)];
      });
      return path(poly(pts, true), cls) + path(circ(gx, gy, r * 0.38), 'nf sb');
    };
    out += gear(354, 142, 42, 12, 'gf g');
    out += gear(418, 198, 28, 10, 'ef e');
    out += label(375, 80, 'PATENT & DESIGN', 'ts', 8.5, 'middle');

    // Copyright & Cuttack Silver Filigree (Tarakasi) GI Rosette Bottom Banner
    out += path(rect(52, 276, 416, 92, 3), 'nf g');
    // Tarakasi silver filigree 12-petal GI medallion
    const fx = 122, fy = 322;
    out += range(12).map((i) => {
      const a = (i / 12) * T;
      return path(ell(fx + 19 * Math.cos(a), fy + 19 * Math.sin(a), 7, 3.5), 'sf sb');
    }).join('');
    out += path(circ(fx, fy, 30), 's') + path(circ(fx, fy, 9), 'gf g');
    out += label(184, 308, 'COPYRIGHT · TRADE SECRETS · ODISHA GI', 'tg', 8.5, 'start');
    out += label(184, 326, 'SILVER FILIGREE · REGISTERED USERS', 'ts', 8, 'start');
    out += path('M184 342h244', 'sd');
    return out;
  },
};

export const practicePlate = (slug: string) => practicePlates[slug]();
