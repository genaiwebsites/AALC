// Engraved line artwork, computed at build time. Nothing here ships as JavaScript.
type P = [number, number];
const T = Math.PI * 2;
const n = (v: number) => String(Math.round(v * 10) / 10);
const line = (p: P[], close = false) => 'M' + p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L') + (close ? 'Z' : '');
/** Smooth curve through the midpoints of a polyline. */
const curve = (p: P[], close = false) => {
  const mid = (a: P, b: P): P => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const q = (c: P, e: P) => `Q${n(c[0])} ${n(c[1])} ${n(e[0])} ${n(e[1])}`;
  if (close) {
    const s = mid(p[p.length - 1], p[0]);
    return `M${n(s[0])} ${n(s[1])}` + p.map((c, i) => q(c, mid(c, p[(i + 1) % p.length]))).join('') + 'Z';
  }
  return `M${n(p[0][0])} ${n(p[0][1])}` + p.slice(1, -1).map((c, i) => q(c, i === p.length - 3 ? p[p.length - 1] : mid(c, p[i + 2]))).join('');
};
const range = (c: number) => Array.from({ length: c }, (_, i) => i);
let k = 0;
const path = (d: string, cls = '') => `<path pathLength="1" style="--i:${k++}"${cls && ` class="${cls}"`} d="${d}"/>`;

const plates: Record<string, () => string> = {
  'steel-metals'() {
    const w = 168, h = 214, f = 26, b = 13, r = 13, c = w / 2;
    const sec = (x: number, y: number) =>
      `M${n(x)} ${n(y)}h${w}v${f}h${-(c - b - r)}q${-r} 0 ${-r} ${r}v${h - 2 * f - 2 * r}q0 ${r} ${r} ${r}h${c - b - r}v${f}h${-w}v${-f}h${c - b - r}q${r} 0 ${r} ${-r}v${-(h - 2 * f - 2 * r)}q0 ${-r} ${-r} ${-r}h${-(c - b - r)}z`;
    return range(25).reverse().map((i) => path(sec(42 + i * 9.2, 160 - i * 5.4), i === 0 ? 'k f' : 'f')).join('')
      + path(range(5).map((i) => `M${n(48 + i * 36)} 386l22 -13`).join(''), 't');
  },
  'mining-minerals'() {
    const ring = (r: number, cy: number, m: number) => range(m).map((i): P => {
      const a = (i / m) * T, w = r * (1 + 0.07 * Math.sin(2 * a + 0.6) + 0.045 * Math.sin(3 * a + 2) + 0.018 * Math.sin(7 * a + 1));
      return [234 + w * Math.cos(a), cy + w * 0.58 * Math.sin(a)];
    });
    return range(12).map((i) => {
      const crest = ring(212 - i * 16.6, 182 + i * 7.4, 30), toe = ring(204 - i * 16.6, 188 + i * 7.6, 30);
      const a = ring(212 - i * 16.6, 182 + i * 7.4, 84 - i * 5), b = ring(204 - i * 16.6, 188 + i * 7.6, 84 - i * 5);
      return path(curve(crest, true), 'k') + path(curve(toe, true), 't') + path(a.map((p, j) => line([p, b[j]])).join(''), 't');
    }).join('');
  },
  'maritime-ports-shipping'() {
    const cx = 240, keel = 356, H = 270, B = 206;
    const half = (s: number, dir: 1 | -1) => {
      const ex = dir > 0 ? 0.09 + 1.25 * s ** 1.5 : 0.09 + 0.95 * s ** 2.2, br = B * (1 - (dir > 0 ? 0.5 : 0.3) * s ** 2.4), top = H * (1 + 0.1 * s * s);
      return curve(range(17).map((j): P => { const t = (j / 16) ** 1.8; return [cx + dir * br * t ** ex, keel - top * t]; }));
    };
    const s = range(11).map((i) => i / 10);
    return path(range(10).map((i) => `M${cx - B - 14} ${n(keel - i * 27)}h${2 * B + 28}`).join(''), 't')
      + path(range(9).map((i) => `M${n(cx - B + i * B / 4)} ${keel + 10}V${keel - H - 20}`).join(''), 't')
      + s.map((v) => path(half(v, 1), v === 0 ? 'k' : '') + path(half(v, -1), v === 0 ? 'k' : '')).join('')
      + path(`M${cx} ${keel + 22}V${keel - H - 44}M${cx - B - 26} ${keel - 162}h${2 * B + 52}`, 'k');
  },
  'power-energy'() {
    const tower = (x: number, y: number, s: number) => {
      const at = (dx: number, dy: number): P => [x + dx * s, y - dy * s];
      const w = (h: number) => (h < 190 ? 44 - h * 0.17 : 11.7 - (h - 190) * 0.06);
      const hs = [0, 58, 104, 142, 172, 198, 224, 250, 276, 302];
      let d = line([at(-w(0), 0), at(-w(190), 190), at(0, 326), at(w(190), 190), at(w(0), 0)]), t = '';
      hs.slice(1).forEach((h, i) => { const l = hs[i]; t += line([at(-w(l), l), at(w(h), h)]) + line([at(w(l), l), at(-w(h), h)]) + line([at(-w(h), h), at(w(h), h)]); });
      ([[198, 78], [244, 64], [290, 50]] as P[]).forEach(([h, a]) => { d += line([at(-w(h), h + 14), at(-a, h), at(a, h), at(w(h), h + 14)]); t += line([at(-a, h), at(-a, h - 12)]) + line([at(a, h), at(a, h - 12)]); });
      return { k: path(d, 'k') + path(t, 't'), tips: ([[198, 78], [244, 64], [290, 50]] as P[]).flatMap(([h, a]) => [at(-a, h - 12), at(a, h - 12)]) };
    };
    const ts = [tower(140, 372, 1.06), tower(296, 340, 0.56), tower(372, 325, 0.34), tower(414, 317, 0.22)];
    const sag = (a: P, b: P, d: number) => `M${n(a[0])} ${n(a[1])}Q${n((a[0] + b[0]) / 2)} ${n((a[1] + b[1]) / 2 + d)} ${n(b[0])} ${n(b[1])}`;
    const wires = range(6).map((i) => path(sag([-60, ts[0].tips[i][1] - 66], ts[0].tips[i], 70) + sag(ts[0].tips[i], ts[1].tips[i], 62) + sag(ts[1].tips[i], ts[2].tips[i], 26) + sag(ts[2].tips[i], ts[3].tips[i], 12) + sag(ts[3].tips[i], [500, 262 - i * 2], 10))).join('');
    const ground = range(9).map((i) => path(curve(range(9).map((j): P => [j * 62 - 8, 316 + i * i * 1.15 + i * 2 + 5 * Math.sin(j * 0.9 + i * 0.5) * (0.3 + i * 0.1)])), 't')).join('');
    return ground + wires + ts.reverse().map((t) => t.k).join('');
  },
  'banking-finance'() {
    const rose = (id: string, R: number, A: number, m: number, c: number, pts: number, B = 0) => {
      const d = curve(range(pts).map((i): P => { const a = (i / pts) * T, r = R + A * Math.sin(m * a) + B * Math.sin(2 * m * a); return [r * Math.cos(a), r * Math.sin(a)]; }), true);
      return `<defs><path id="${id}" pathLength="1" d="${d}"/></defs>` + range(c).map((i) => `<use href="#${id}" style="--i:${k++}" transform="rotate(${n((360 / m / c) * i)})"/>`).join('');
    };
    return `<g transform="translate(240 200)">${rose('gr1', 152, 38, 12, 10, 144)}${rose('gr2', 92, 26, 8, 9, 112, 8)}${rose('gr3', 40, 17, 6, 8, 72)}${[194, 110, 62].map((r) => path(`M${r} 0A${r} ${r} 0 1 1 ${-r} 0A${r} ${r} 0 1 1 ${r} 0`, 'k')).join('')}</g>`;
  },
  'infrastructure-construction'() {
    const deck = (x: number) => 274 - 14 * Math.sin((x / 480) * Math.PI);
    const tower = (x: number) => {
      const top = 46;
      const stays = range(15).flatMap((i) => [-1, 1].map((d) => { const e = x + d * (14 + i * 9.4); return line([[x, top + 10 + i * 6.4], [e, deck(e)]].reverse() as P[]); }));
      return path(`M${x - 6} 330L${x - 3} ${top}h6L${x + 6} 330M${x - 6} ${n(deck(x) + 14)}h12`, 'k') + stays.map((s) => path(s)).join('');
    };
    const xs = range(13).map((i) => i * 42 - 12);
    return path(curve(xs.map((x): P => [x, deck(x)])), 'k') + path(curve(xs.map((x): P => [x, deck(x) + 8])), 'k') + tower(128) + tower(352)
      + path(range(40).map((i) => `M${i * 12 + 6} ${n(deck(i * 12 + 6) + 1)}v7`).join(''), 't')
      + range(11).map((i) => path(curve(range(25).map((j): P => [j * 21 - 12, 332 + i * 6 + Math.sin(j * 1.1 + i * 1.7) * (1 + i * 0.22)])), 't')).join('');
  },
  'real-estate'() {
    const W = (x: number, y: number): P => [x * 0.94 + y * 0.16 + 14 * Math.sin(y / 86) - 18, y * 0.96 - x * 0.1 + 13 * Math.sin(x / 104) + 30];
    const seg = (a: P, b: P) => curve(range(6).map((i) => W(a[0] + ((b[0] - a[0]) * i) / 5, a[1] + ((b[1] - a[1]) * i) / 5)));
    let key = '', thin = '', hatch = '';
    for (let c = -1; c < 4; c++) for (let r = -1; r < 4; r++) {
      const x = c * 140 + 8, y = r * 112 + 6, w = 120, h = 92;
      key += seg([x, y], [x + w, y]) + seg([x + w, y], [x + w, y + h]) + seg([x + w, y + h], [x, y + h]) + seg([x, y + h], [x, y]);
      thin += seg([x, y + h / 2], [x + w, y + h / 2]);
      const m = 4 + ((c * 7 + r * 5 + 40) % 3);
      range(m - 1).forEach((i) => { thin += line([W(x + (w * (i + 1)) / m, y), W(x + (w * (i + 1)) / m, y + h / 2)]) + line([W(x + (w * (i + 1)) / m, y + h / 2), W(x + (w * (i + 1)) / m, y + h)]); });
      if ((c === 1 && r === 1) || (c === 2 && r === 0)) { const pw = w / m; range(12).forEach((i) => { const t = i / 11; hatch += line([W(x + pw * (1 + t), y), W(x + pw * (1 + t), y + h / 2)]); }); }
      if ((c + r * 2 + 8) % 4 === 0) range(m).forEach((i) => { const a = x + (w * i) / m + 5, b = y + 10, e = w / m - 10; thin += line([W(a, b), W(a + e, b), W(a + e, b + 22), W(a, b + 22)], true); });
    }
    return path(key, 'k') + path(thin) + path(hatch, 't')
      + path(curve([...range(13).map((i): P => [i * 48 - 60, 196 + 62 * Math.sin(i * 0.62)]), ...range(13).reverse().map((i): P => [i * 48 - 60, 226 + 60 * Math.sin(i * 0.62)])], true), 'k f')
      + [8, 15, 22].map((o) => path(curve(range(13).map((i): P => [i * 48 - 60, 196 + o + 61 * Math.sin(i * 0.62)])), 't')).join('');
  },
  'public-sector'() {
    let key = 'M44 350H436M52 341H428M60 332H420M66 112H414V96H66ZM58 96H422L240 34ZM84 90H396L240 46Z', thin = '';
    range(6).forEach((i) => {
      const x = 88 + i * 60.8, b = 14, t = 11.4;
      key += `M${n(x - b)} 324C${n(x - b - 0.8)} 250 ${n(x - t)} 190 ${n(x - t)} 128M${n(x + b)} 324C${n(x + b + 0.8)} 250 ${n(x + t)} 190 ${n(x + t)} 128M${n(x - 18)} 332v-8h36v8M${n(x - 16)} 120h32l-4 8h-24zM${n(x - 18)} 112v8h36v-8`;
      range(7).forEach((j) => { const u = Math.sin(((j - 3) / 4) * 1.45); thin += `M${n(x + u * b)} 324L${n(x + u * t)} 128`; });
    });
    range(36).forEach((i) => { thin += `M${n(71 + i * 9.7)} 96v16`; });
    range(13).forEach((i) => { const y = 88 - i * 3; const h = (y - 46) * (156 / 44); thin += `M${n(240 - h)} ${y}H${n(240 + h)}`; });
    return path(key, 'k') + path(thin) + range(9).map((i) => path(`M${n(36 - i * 4)} ${n(357 + i * 5)}H${n(444 + i * 4)}`, 't')).join('');
  },
  'manufacturing-msme'() {
    const gear = (cx: number, cy: number, z: number, m: number, rot: number) => {
      const R = (z * m) / 2, p: P[] = [];
      range(z).forEach((i) => { const a = (i / z) * T + rot, u = T / z; ([[R - m * 1.15, -0.31], [R, -0.245], [R + m * 0.95, -0.12], [R + m * 0.95, 0.12], [R, 0.245], [R - m * 1.15, 0.31]] as P[]).forEach(([r, o]) => p.push([cx + r * Math.cos(a + o * u), cy + r * Math.sin(a + o * u)])); });
      const circ = (r: number) => `M${n(cx + r)} ${n(cy)}A${n(r)} ${n(r)} 0 1 1 ${n(cx - r)} ${n(cy)}A${n(r)} ${n(r)} 0 1 1 ${n(cx + r)} ${n(cy)}`;
      const rim = R - m * 2.1, hub = R * 0.3;
      const spokes = range(6).map((i) => { const a = (i / 6) * T + rot; return [-1, 1].map((s) => line([[cx + hub * Math.cos(a + s * 0.36), cy + hub * Math.sin(a + s * 0.36)], [cx + rim * Math.cos(a + s * 0.1), cy + rim * Math.sin(a + s * 0.1)]])).join(''); }).join('');
      return path(line(p, true), 'k f') + path(circ(rim) + circ(hub) + circ(hub * 0.5) + spokes) + range(Math.floor((R - m * 1.2 - rim) / 2.4)).map((i) => path(circ(rim + 2.4 * (i + 1)), 't')).join('') + range(5).map((i) => path(circ(hub * (0.58 + i * 0.085)), 't')).join('') + path(`M${n(cx - R - 22)} ${n(cy)}h${2 * R + 44}M${n(cx)} ${n(cy - R - 22)}v${2 * R + 44}`, 't');
    };
    const m = 11, z1 = 24, z2 = 14, ang = -0.62, d = ((z1 + z2) * m) / 2, x1 = 172, y1 = 236;
    return gear(x1 + d * Math.cos(ang) + 3, y1 + d * Math.sin(ang) - 2, z2, m, ang + Math.PI + Math.PI / z2) + gear(x1, y1, z1, m, ang);
  },
  'technology-startups'() {
    const N = 130, R = 182, g = Math.PI * (3 - Math.sqrt(5));
    const pts = range(N).map((i) => { const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), a = g * i, x = r * Math.cos(a), z = r * Math.sin(a), c = Math.cos(0.42), s = Math.sin(0.42); return [x, y * c - z * s, y * s + z * c]; });
    let front = '', back = '', nodes = '';
    pts.forEach((p, i) => {
      pts.map((q, j) => [j, (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2]).filter(([j]) => j > i).sort((a, b) => a[1] - b[1]).slice(0, 4).forEach(([j, d]) => {
        if (d > 0.16) return;
        const q = pts[j], s = line([[240 + p[0] * R, 200 + p[1] * R], [240 + q[0] * R, 200 + q[1] * R]]);
        if (p[2] + q[2] > 0) front += s; else back += s;
      });
      if (p[2] > 0) { const r = 1.4 + p[2] * 2.4, x = 240 + p[0] * R, y = 200 + p[1] * R; nodes += `M${n(x + r)} ${n(y)}A${n(r)} ${n(r)} 0 1 1 ${n(x - r)} ${n(y)}A${n(r)} ${n(r)} 0 1 1 ${n(x + r)} ${n(y)}`; }
    });
    return path(back, 't') + path(front) + path(nodes, 'k f');
  },
  'healthcare-pharma'() {
    const at = (x: number, ph: number, o = 0): P => { const u = x * 0.0218 + ph; return [x + o * 0.35 - 30 + 0.09 * (200 - x), 200 + 112 * Math.sin(u) + o - (x - 240) * 0.2]; };
    const strand = (ph: number) => range(9).map((o) => path(curve(range(30).map((i) => at(i * 20 - 20, ph, (o - 4) * 3.4 * (1 + 0.3 * Math.cos((i * 20 - 20) * 0.0218 + ph))))), o === 0 || o === 8 ? 'k' : 't')).join('');
    const rungs = range(46).map((i) => { const x = i * 12 - 18, a = at(x, 0), b = at(x, 2.35), g = (b[1] - a[1]) / 2; return Math.abs(g) < 16 ? '' : line([[a[0], a[1] + Math.sign(g) * 13], [a[0], a[1] + g - 2.5]]) + line([[b[0], a[1] + g + 2.5], [b[0], b[1] - Math.sign(g) * 13]]); }).join('');
    return path(rungs) + strand(0) + strand(2.35);
  },
  education() {
    const leaf = (d: 1 | -1, i: number) => { const t = i / 20, ex = 240 + d * (206 - t * 14 - t * t * 88), ey = 286 - t * 22 - t * t * 168; return `M240 ${n(330 - t * 6)}C${n(240 + d * (26 + t * 12))} ${n(250 - t * 100)} ${n(240 + d * (120 - t * 40))} ${n(240 - t * 108)} ${n(ex)} ${n(ey)}`; };
    const page = (d: 1 | -1) => range(13).map((r) => { const y = r * 5.4; return `M${240 + d * 34} ${n(300 + y * 1.1 - 20)}C${240 + d * 70} ${n(270 + y - 14)} ${240 + d * 130} ${n(262 + y - 8)} ${n(240 + d * (r % 5 === 4 ? 150 : 190))} ${n(292 + y - (r % 5 === 4 ? 10 : 0))}`; }).join('');
    return '<g transform="translate(0 -36)">' + range(21).map((i) => path(leaf(1, i), i % 10 ? '' : 'k') + path(leaf(-1, i), i % 10 ? '' : 'k')).join('')
      + path(page(1) + page(-1), 't')
      + path('M240 330V392M34 286V352C110 318 190 334 240 392C290 334 370 318 446 352V286', 'k') + range(5).map((i) => path(`M34 ${298 + i * 11}C110 ${266 + i * 11} 190 ${280 + i * 11} 240 ${340 + i * 11}C290 ${280 + i * 11} 370 ${266 + i * 11} 446 ${298 + i * 11}`, 't')).join('') + '</g>';
  },
};
export const plate = (slug: string) => { k = 0; return plates[slug](); };

/** Chain of counter-phased waves, as on a banknote or stamp paper. One seamless tile. */
export const guilloche = (w = 72, h = 26) => {
  const wave = (amp: number, ph: number) => curve(range(27).map((i): P => { const x = (i - 1) * (w / 24); return [x, h / 2 + amp * Math.sin((x / w) * T + ph)]; }));
  const A = h / 2 - 1.5;
  return range(7).map((i) => { const a = A * (1 - (i / 3)); return `<path d="${wave(a, 0)}"/><path d="${wave(a * 0.72, Math.PI / 2)}"/>`; }).join('');
};

// 48-unit practice icons. `g` strokes take the gold accent.
const I: Record<string, [string, string]> = {
  'tender-public-procurement': ['M6 14h36v24H6zM6 14l18 14 18-14M6 38l12.5-14M42 38 29.5 24', 'M24 23.5a5 5 0 1 0 0 10 5 5 0 0 0 0-10M21.5 33l-1.5 6 4-2 4 2-1.5-6'],
  'administrative-public-law': ['M6 41h36M9 37h30M11 37V25M18 37V25M30 37V25M37 37V25M8 25h32M12 21h24', 'M14 21a10 10 0 0 1 20 0M24 11V6M24 21v-10M18.5 21c0-5 2-8.5 5.5-10 3.500 1.500 5.500 5 5.500 10'],
  'service-law': ['M8 12h32v28H8zM19 12V7h10v5M27 22h8M27 27h8M27 32h5', 'M17 20a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7M11.500 34c.5-3.500 2.500-5 5.500-5s5 1.500 5.500 5'],
  'company-commercial': ['M18 10a14 14 0 1 0 0 28 14 14 0 0 0 0-28M30 10a14 14 0 1 0 0 28 14 14 0 0 0 0-28', 'M24 12v24M21 16v16M27 16v16'],
  'banking-insolvency': ['M7 8h34v30H7zM12 38v4M36 38v4M11 12h26v22H11z', 'M24 16a7 7 0 1 0 0 14 7 7 0 0 0 0-14M24 16v-2M24 32v-2M17 23h-2M33 23h-2M24 20.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5'],
  'debt-recovery': ['M19 25c7 0 12-2 12-4.500S26 16 19 16 7 18 7 20.500 12 25 19 25M7 20.500v6C7 29 12 31 19 31s12-2 12-4.500v-6M7 26.500v6C7 35 12 37 19 37s12-2 12-4.500v-6M7 32.500v5C7 40 12 42 19 42s12-2 12-4.500v-5', 'M41 30V14a6 6 0 0 0-6-6H20M25 3.500 20 8l5 4.500'],
  taxation: ['M10 5h28v38l-4.700-3-4.700 3L24 40l-4.600 3-4.700-3-4.700 3zM16 34h16', 'M30 13 18 27M19 13.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5M29 21.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5'],
  'arbitration-adr': ['M24 8v32M15 42h18M19 42c0-2 2-3 5-3s5 1 5 3M8 13c6 1.500 10 0 16-2 6 2 10 3.500 16 2M24 5a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5', 'M9 14 3.500 28h12zM3.500 28a6 5 0 0 0 12 0M39 14l-6.500 14h12zM32.500 28a6 5 0 0 0 12 0'],
  'mining-laws': ['M13 40 33 18M16 42 36 20M13 40l3 2', 'M8 17C16 7 29 5 41 12 33 13 27 16 23 21M8 17c5-1 10 0 15 4M35 34l7 8M12 10l13 14'],
  'electricity-laws': ['M14 43 21 18h6l7 25M21 18l3-13 3 13M17.500 31h13M15.800 37 31 31M32.200 37 17.500 31M19.500 24 30.500 31M28.500 24 17.500 31', 'M10 18h28M14 12h20M10 18v4M38 18v4M14 12v3M34 12v3'],
  'environmental-energy': ['M9 39C5 20 17 7 41 7c1 22-11 35-29 29', 'M7 43c5-13 13-21 24-27M15.500 30V19M15.500 30h12M22 22.500V14M22 22.500h10'],
  'real-estate-infrastructure': ['M8 42V16l14-8v34M22 18h18v24M4 42h40M27 24h3M33 24h3M27 30h3M33 30h3M27 36h3M33 36h3', 'M12 20l6-3M12 26l6-2M12 32l6-1M12 38h6'],
  'labour-employment': ['M7 33h34v4H7zM10 33v-4a14 14 0 0 1 28 0v4', 'M20 16v-4h8v4M20 16v9M28 16v9M14 23v6M34 23v6'],
  'family-matrimonial': ['M15 8a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9M33 8a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9M6 41V30a9 9 0 0 1 11-8.800M42 41V30a9 9 0 0 0-11-8.800', 'M24 23a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7M17 41v-2a7 7 0 0 1 14 0v2'],
  'intellectual-property': ['M24 43 13 25l5-13h12l5 13zM18 12V6h12v6', 'M24 43V27M24 21a3 3 0 1 0 0 6 3 3 0 0 0 0-6'],
};
export const icon = (slug: string) => { const [a, g] = I[slug]; return `<path d="${a}"/><path class="g" d="${g}"/>`; };
