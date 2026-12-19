// Engraved line artwork, computed at build time. Nothing here ships as JavaScript.
type P = [number, number];
const T = Math.PI * 2;
const n = (v: number) => String(Math.round(v * 10) / 10);
const line = (p: P[], close = false) => 'M' + p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L') + (close ? 'Z' : '');
const seg = (a: P, b: P) => `M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}`;
const rect = (x: number, y: number, w: number, h: number) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;
const circ = (cx: number, cy: number, r: number) => `M${n(cx + r)} ${n(cy)}A${n(r)} ${n(r)} 0 1 1 ${n(cx - r)} ${n(cy)}A${n(r)} ${n(r)} 0 1 1 ${n(cx + r)} ${n(cy)}`;
const ell = (cx: number, cy: number, rx: number, ry: number) => `M${n(cx + rx)} ${n(cy)}A${n(rx)} ${n(ry)} 0 1 1 ${n(cx - rx)} ${n(cy)}A${n(rx)} ${n(ry)} 0 1 1 ${n(cx + rx)} ${n(cy)}`;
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
    // Coiled steel strip (right-back) + stacked rolled I-beam & structural billet deck (left-front)
    let out = '';
    // Base industrial floor grid / scale datum
    out += path(range(12).map((i) => `M${36 + i * 38} 364h22M${36 + i * 38} 360v8`).join(''), 't');
    // Steel coil cylinder in isometric depth (back-right)
    const cx = 342, cy = 148, rx = 74, ry = 88, dx = 56, dy = -34;
    // Outer cylinder body shell
    out += path(`M${n(cx - rx * 0.72)} ${n(cy - ry * 0.68)}L${n(cx - rx * 0.72 + dx)} ${n(cy - ry * 0.68 + dy)}A${rx} ${ry} 0 0 1 ${n(cx + rx * 0.72 + dx)} ${n(cy + ry * 0.68 + dy)}L${n(cx + rx * 0.72)} ${n(cy + ry * 0.68)}Z`, 'k f');
    // Coil wrap lines along cylinder length
    out += path(range(9).map((i) => {
      const a = -0.85 + i * 0.21;
      const sx = cx + rx * Math.cos(a), sy = cy + ry * Math.sin(a);
      return `M${n(sx)} ${n(sy)}l${n(dx)} ${n(dy)}`;
    }).join(''), 't');
    // Coil front face & concentric rolled steel sheet wraps
    out += path(ell(cx, cy, rx, ry), 'k f');
    out += range(11).map((i) => {
      const s = 0.34 + i * 0.056;
      return path(ell(cx, cy, rx * s, ry * s), i === 0 ? 'k' : 't');
    }).join('');
    out += path(ell(cx, cy, rx * 0.28, ry * 0.28), 'k f');
    // Inner bore shading
    out += path(range(7).map((i) => `M${n(cx - 12 + i * 4)} ${n(cy - 18)}v36`).join(''), 't');

    // Heavy structural I-beam extruded in 3D from back-center toward front-left
    const w = 152, h = 192, f = 24, b = 14, r = 12, c = w / 2;
    const sec = (x: number, y: number) =>
      `M${n(x)} ${n(y)}h${w}v${f}h${-(c - b - r)}q${-r} 0 ${-r} ${r}v${h - 2 * f - 2 * r}q0 ${r} ${r} ${r}h${c - b - r}v${f}h${-w}v${-f}h${c - b - r}q${r} 0 ${r} ${-r}v${-(h - 2 * f - 2 * r)}q0 ${-r} ${-r} ${-r}h${-(c - b - r)}z`;
    out += range(20).reverse().map((i) => path(sec(44 + i * 7.8, 166 - i * 4.6), i === 0 ? 'k f' : 'f')).join('');
    // Fine grain / rolling-mill chamfer & web section hatching on front I-beam face
    out += path(range(14).map((i) => `M${48 + i * 10} 169l6 18`).join('') + range(14).map((i) => `M${48 + i * 10} 337l6 18`).join(''), 't');
    out += path(range(11).map((i) => `M108 ${198 + i * 12}h24`).join(''), 't');
    // Dimension & gauge callout lines
    out += path(`M34 166v192M29 166h10M29 358h10M44 376h152M44 371v10M196 371v10`, 't');
    // Stacked billet bars (bottom-right, clear of I-beam callout)
    out += range(3).map((row) =>
      range(3 - row).map((col) => {
        const bx = 282 + col * 36 + row * 18, by = 326 - row * 22;
        return path(`M${bx} ${by}h30l24 -14h-30Z`, 'f') + path(rect(bx, by, 30, 18), 'k f') + path(`M${bx + 30} ${by}l24 -14v18l-24 14Z`, 'f') + path(`M${bx + 4} ${by + 6}h22M${bx + 4} ${by + 12}h22`, 't');
      }).join('')
    ).join('');
    return out;
  },

  'mining-minerals'() {
    // Open-cast terraced pit with spiraling haul road, strata hatching & surface headframe + conveyor
    let out = '';
    const ring = (r: number, cy: number, m: number) => range(m).map((i): P => {
      const a = (i / m) * T, w = r * (1 + 0.065 * Math.sin(2 * a + 0.5) + 0.04 * Math.sin(3 * a + 1.9) + 0.016 * Math.sin(7 * a + 1));
      return [232 + w * Math.cos(a), cy + w * 0.55 * Math.sin(a)];
    });
    // Surface topography contours around pit rim
    out += range(4).map((i) => path(curve(ring(228 + i * 14, 198 - i * 4, 32), true), 't')).join('');
    // 12 terraced benches
    out += range(12).map((i) => {
      const crest = ring(206 - i * 15.6, 204 + i * 7.6, 34);
      const toe = ring(198 - i * 15.6, 210 + i * 7.8, 34);
      const a = ring(206 - i * 15.6, 204 + i * 7.6, 86 - i * 5);
      const b = ring(198 - i * 15.6, 210 + i * 7.8, 86 - i * 5);
      return path(curve(crest, true), i < 3 || i > 9 ? 'k' : '') + path(curve(toe, true), 't') + path(a.map((p, j) => seg(p, b[j])).join(''), 't');
    }).join('');
    // Spiraling haul-road ramp descending across benches
    const rampL: P[] = [], rampR: P[] = [];
    range(26).forEach((i) => {
      const t = i / 25, a = 0.35 + t * 4.4, r = 202 * (1 - t * 0.78), cy = 204 + t * 84;
      const w = r * (1 + 0.065 * Math.sin(2 * a + 0.5) + 0.04 * Math.sin(3 * a + 1.9));
      const x = 232 + w * Math.cos(a), y = cy + w * 0.55 * Math.sin(a);
      rampL.push([x - 5, y - 3]); rampR.push([x + 5, y + 3]);
    });
    out += path(curve(rampL) + curve(rampR), 'k');
    // Surface crusher / conveyor gantry & headframe on upper-right rim
    const gx = 340, gy = 98;
    out += path(`M${gx} ${gy}l14 -54h16l14 54M${gx + 6} ${gy - 22}h32M${gx + 10} ${gy - 40}h24`, 'k f');
    out += path(`M${gx + 14} ${gy - 54}l16 32M${gx + 30} ${gy - 54}l-16 32M${gx + 22} ${gy - 66}a10 10 0 1 1 -0.1 0`, 't');
    // Inclined ore conveyor truss running from pit rim to crusher
    out += path(`M258 118l88 -42M258 128l88 -42`, 'k');
    out += path(range(10).map((i) => `M${264 + i * 9} ${n(115 - i * 4.3)}v10l9 -14`).join(''), 't');
    // Survey grid crosshairs
    out += path('M232 34v18M232 344v20M28 204h18M434 204h18', 't');
    return out;
  },

  'maritime-ports-shipping'() {
    // Harbour STS gantry cranes towering above container/bulk cargo vessel in 3/4 profile + waterline waves
    let out = '';
    // Sea horizon & swell ripples
    out += path('M14 320H466', 'k');
    out += range(7).map((i) => path(curve(range(19).map((j): P => [16 + j * 25, 330 + i * 7.8 + Math.sin(j * 0.95 + i * 1.1) * (1.8 + i * 0.25)])), 't')).join('');

    // Quay wall on left & far-right background
    out += path('M16 320V298h140v22', 'k f');
    out += path(range(7).map((i) => `M${24 + i * 19} 298v22`).join(''), 't');

    // Towering Ship-to-Shore (STS) harbour gantry cranes visibly rising above vessel
    const crane = (cx: number, s: number, dir: 1 | -1) => {
      const y0 = 298, h = 224 * s, boom = 178 * s * dir, back = 58 * s * dir;
      const top = y0 - h, arm = y0 - h * 0.66;
      let d = '', t = '';
      d += `M${n(cx - 24 * s)} ${y0}l${n(10 * s)} ${n(-h)}h${n(28 * s)}l${n(10 * s)} ${n(h)}`;
      d += `M${n(cx - back)} ${n(arm)}H${n(cx + boom)}M${n(cx - 12 * s * dir)} ${n(top)}L${n(cx + boom * 0.86)} ${n(arm)}`;
      d += `M${n(cx + 12 * s * dir)} ${n(top)}L${n(cx - back * 0.88)} ${n(arm)}`;
      d += `M${n(cx - 16 * s)} ${n(arm)}h${n(32 * s)}`;
      t += range(8).map((i) => {
        const y1 = y0 - (i / 8) * h, y2 = y0 - ((i + 1) / 8) * h;
        return `M${n(cx - 20 * s + i * 1.2 * s)} ${n(y1)}L${n(cx + 20 * s - i * 1.2 * s)} ${n(y2)}M${n(cx + 20 * s - i * 1.2 * s)} ${n(y1)}L${n(cx - 20 * s + i * 1.2 * s)} ${n(y2)}`;
      }).join('');
      t += range(11).map((i) => {
        const bx = cx - back + (i * (boom + back)) / 11;
        return `M${n(bx)} ${n(arm)}v${n(7 * s)}l${n((boom + back) / 11)} ${n(-7 * s)}`;
      }).join('');
      // Trolley + hoist cables + suspended container spreader clearly visible over ship
      const tx = cx + boom * 0.64;
      d += `M${n(tx - 8 * s)} ${n(arm)}h${n(16 * s)}v${n(6 * s)}h${n(-16 * s)}z`;
      t += `M${n(tx - 4 * s)} ${n(arm + 6 * s)}v${n(28 * s)}M${n(tx + 4 * s)} ${n(arm + 6 * s)}v${n(28 * s)}`;
      d += rect(tx - 16 * s, arm + 34 * s, 32 * s, 12 * s);
      return path(d, 'k f') + path(t, 't');
    };
    out += crane(132, 0.86, 1) + crane(64, 1.0, 1);

    // Cargo Vessel Hull (bow pointing right-front, stern left-aft)
    const hull = `M42 262L54 320H398C406 312 426 320 428 308C430 296 408 290 412 278L438 232L352 238L246 244L132 250L42 262Z`;
    out += path(hull, 'k f');
    out += path('M52 306H414M48 280C164 274 294 268 424 258', '');
    out += path(range(14).map((i) => `M${78 + i * 24} 252v58`).join(''), 't');
    // Bow hawsepipe, anchor & Plimsoll draft marks
    out += path('M394 256a4 6 0 1 1 -0.1 0M394 262v15l-6 6m6-6l6 6', 'k');
    out += path('M380 286v24M377 290h6M377 296h6M377 302h6M366 296a5 5 0 1 1 -0.1 0M359 296h14', 't');

    // Multi-tier Aft Bridge Superstructure (left side of deck)
    out += path('M58 260V220h58v34Z', 'k f');
    out += path('M64 220V192h46v28Z', 'k f');
    out += path('M60 192V176h56v16Z', 'k f');
    out += path(range(6).map((i) => rect(65 + i * 8, 180, 5, 6)).join(''), 't');
    out += path(range(4).map((i) => rect(69 + i * 10, 200, 6, 5)).join('') + range(5).map((i) => rect(64 + i * 10, 230, 6, 5)).join(''), 't');
    // Funnel & radar mast
    out += path('M50 220l4 -34h16l4 34Z', 'k f');
    out += path('M53 194h18M54 200h16', 't');
    out += path('M88 176V134M78 150h20M82 140h12', 'k');

    // Stacked Intermodal Container Bays on deck
    [
      [130, 248, 44, 3],
      [178, 246, 44, 4],
      [226, 243, 44, 4],
      [274, 240, 44, 3],
    ].forEach(([bx, by, bw, tiers]) => {
      range(tiers).forEach((row) => {
        const cy = by - (row + 1) * 14;
        out += path(rect(bx, cy, bw, 14), 'k f');
        out += path(range(6).map((c) => `M${bx + 5 + c * 6.5} ${cy + 2}v10`).join(''), 't');
      });
    });
    // Foremast & bow crane
    out += path('M338 238V192M338 208l34 -20', 'k');
    out += path('M372 188v26', 't');
    return out;
  },

  'power-energy'() {
    // High-voltage transmission towers + twin wind turbines + solar PV array + terrain contours
    let out = '';
    // Contoured terrain grid
    out += range(8).map((i) => path(curve(range(10).map((j): P => [j * 56 - 10, 318 + i * i * 1.15 + i * 2 + 4 * Math.sin(j * 0.85 + i * 0.5)])), 't')).join('');

    // Transmission towers (perspective receding right)
    const tower = (x: number, y: number, s: number) => {
      const at = (dx: number, dy: number): P => [x + dx * s, y - dy * s];
      const w = (h: number) => (h < 190 ? 40 - h * 0.155 : 10.5 - (h - 190) * 0.055);
      const hs = [0, 56, 102, 140, 170, 196, 222, 248, 274, 300];
      let d = line([at(-w(0), 0), at(-w(190), 190), at(0, 322), at(w(190), 190), at(w(0), 0)]), t = '';
      hs.slice(1).forEach((h, i) => {
        const l = hs[i];
        t += line([at(-w(l), l), at(w(h), h)]) + line([at(w(l), l), at(-w(h), h)]) + line([at(-w(h), h), at(w(h), h)]);
      });
      ([[196, 74], [242, 60], [288, 46]] as P[]).forEach(([h, a]) => {
        d += line([at(-w(h), h + 13), at(-a, h), at(a, h), at(w(h), h + 13)]);
        t += line([at(-a, h), at(-a, h - 12)]) + line([at(a, h), at(a, h - 12)]);
      });
      return {
        k: path(d, 'k') + path(t, 't'),
        tips: ([[196, 74], [242, 60], [288, 46]] as P[]).flatMap(([h, a]) => [at(-a, h - 12), at(a, h - 12)]),
      };
    };
    const ts = [tower(146, 368, 0.96), tower(302, 336, 0.52), tower(382, 322, 0.32)];
    const sag = (a: P, b: P, d: number) => `M${n(a[0])} ${n(a[1])}Q${n((a[0] + b[0]) / 2)} ${n((a[1] + b[1]) / 2 + d)} ${n(b[0])} ${n(b[1])}`;
    out += range(6).map((i) =>
      path(sag([-40, ts[0].tips[i][1] - 52], ts[0].tips[i], 58) + sag(ts[0].tips[i], ts[1].tips[i], 52) + sag(ts[1].tips[i], ts[2].tips[i], 24) + sag(ts[2].tips[i], [490, 260 - i * 2], 12))
    ).join('');
    out += ts.reverse().map((t) => t.k).join('');

    // Two Wind Turbines (left & center-right horizon)
    const turbine = (tx: number, ty: number, h: number, r: number, rot: number) => {
      let d = `M${n(tx - 4)} ${n(ty)}L${n(tx - 2)} ${n(ty - h)}h4L${n(tx + 4)} ${n(ty)}Z`;
      const hy = ty - h;
      d += rect(tx - 5, hy - 5, 14, 7);
      let blades = '';
      range(3).forEach((i) => {
        const a = rot + (i * T) / 3;
        const bx = tx + r * Math.cos(a), by = hy + r * Math.sin(a);
        const px = -Math.sin(a), py = Math.cos(a);
        blades += `M${n(tx)} ${n(hy)}L${n(tx + r * 0.22 * Math.cos(a) + px * 4.5)} ${n(hy + r * 0.22 * Math.sin(a) + py * 4.5)}L${n(bx)} ${n(by)}L${n(tx + r * 0.18 * Math.cos(a) - px * 2)} ${n(hy + r * 0.18 * Math.sin(a) - py * 2)}Z`;
      });
      return path(d, 'k f') + path(blades, 'k f') + path(circ(tx, hy, 4), 'k f');
    };
    out += turbine(54, 336, 152, 54, -0.45) + turbine(424, 318, 108, 38, 0.35);

    // Tilted Solar PV Panels (foreground right)
    [
      [228, 356, 76, 44],
      [318, 356, 76, 44],
    ].forEach(([px, py, pw, ph]) => {
      const skew = 22;
      // Mounting struts
      out += path(`M${px + 14} ${py}v14M${px + pw - 10} ${py}v14`, 'k');
      // Solar panel frame
      out += path(`M${px} ${py}h${pw}l${skew} ${-ph}h${-pw}Z`, 'k f');
      // PV cell matrix
      let cells = '';
      range(4).forEach((r) => {
        const t = (r + 1) / 5;
        cells += `M${n(px + skew * t)} ${n(py - ph * t)}h${pw}`;
      });
      range(5).forEach((c) => {
        const u = (c + 1) / 6;
        cells += `M${n(px + pw * u)} ${py}l${skew} ${-ph}`;
      });
      out += path(cells, 't');
    });
    return out;
  },

  'banking-finance'() {
    // Precision Reserve Bank Vault Door + Radial Locking Bolts + Combination Dials + Engraved Bulkhead Frame
    let out = '';
    const cx = 240, cy = 200;
    // Engraved vault bulkhead plate frame with beveled corners, rivets & banknote border hatching
    out += path(rect(34, 28, 412, 344), '');
    out += path(rect(44, 38, 392, 324), 't');
    [[56, 50], [424, 50], [424, 350], [56, 350]].forEach(([rx, ry]) => {
      out += path(circ(rx, ry, 5) + circ(rx, ry, 2), 't');
    });
    // Fine horizontal security ledger engraving behind vault casing
    out += path(range(14).map((i) => `M44 ${58 + i * 22}h392`).join(''), 't');

    // Outer vault casing frame & 12 radial steel locking bolts
    out += path(circ(cx, cy, 164), 'k f');
    out += path(circ(cx, cy, 152), '');
    // 12 locking bolt sleeves & bolts around perimeter
    out += range(12).map((i) => {
      const a = (i / 12) * T;
      const ca = Math.cos(a), sa = Math.sin(a), px = -sa, py = ca;
      const r1 = 128, r2 = 164, bw = 5.5;
      return path(line([
        [cx + r1 * ca - px * bw, cy + r1 * sa - py * bw],
        [cx + r2 * ca - px * bw, cy + r2 * sa - py * bw],
        [cx + r2 * ca + px * bw, cy + r2 * sa + py * bw],
        [cx + r1 * ca + px * bw, cy + r1 * sa + py * bw],
      ], true), 'k f');
    }).join('');

    // Articulated heavy vault crane hinge arm on left
    out += path(`M72 138h24v124H72Z`, 'k f');
    out += path(`M96 154l44 14v64l-44 14`, 'k f');
    out += path(circ(84, 154, 6) + circ(84, 246, 6), 'k f');

    // Main circular vault door plate + security guilloche ring
    out += path(circ(cx, cy, 132), 'k f');
    const rose = (id: string, R: number, A: number, m: number, c: number, pts: number) => {
      const d = curve(range(pts).map((i): P => {
        const a = (i / pts) * T, r = R + A * Math.sin(m * a);
        return [r * Math.cos(a), r * Math.sin(a)];
      }), true);
      return `<defs><path id="${id}" pathLength="1" d="${d}"/></defs>` + range(c).map((i) => `<use href="#${id}" class="t" style="--i:${k++}" transform="translate(${cx} ${cy}) rotate(${n((360 / m / c) * i)})"/>`).join('');
    };
    out += rose('vg1', 112, 12, 16, 4, 120);
    // 24 perimeter rivets on door bezel
    out += path(range(24).map((i) => {
      const a = (i / 24) * T;
      return circ(cx + 123 * Math.cos(a), cy + 123 * Math.sin(a), 2.1);
    }).join(''), 't');

    // Inner gear ring & bolt-actuator linkage bars
    out += path(circ(cx, cy, 94), 'k f');
    out += path(range(48).map((i) => {
      const a = (i / 48) * T;
      return seg([cx + 87 * Math.cos(a), cy + 87 * Math.sin(a)], [cx + 94 * Math.cos(a), cy + 94 * Math.sin(a)]);
    }).join(''), 't');
    out += path(range(4).map((i) => {
      const a = (i / 4) * T + Math.PI / 4;
      return seg([cx + 36 * Math.cos(a), cy + 36 * Math.sin(a)], [cx + 86 * Math.cos(a), cy + 86 * Math.sin(a)]);
    }).join(''), '');

    // Dual precision combination dials (left & right)
    [cx - 54, cx + 54].forEach((dx) => {
      out += path(circ(dx, cy, 20), 'k f');
      out += path(circ(dx, cy, 11), '');
      out += path(range(16).map((i) => {
        const a = (i / 16) * T;
        return seg([dx + 14 * Math.cos(a), cy + 14 * Math.sin(a)], [dx + 19 * Math.cos(a), cy + 19 * Math.sin(a)]);
      }).join(''), 't');
    });

    // Central 6-spoke Vault Handwheel
    out += path(circ(cx, cy, 42) + circ(cx, cy, 35), 'k f');
    out += path(range(6).map((i) => {
      const a = (i / 6) * T + 0.25;
      const ca = Math.cos(a), sa = Math.sin(a), px = -sa, py = ca;
      return line([
        [cx + 12 * ca - px * 3, cy + 12 * sa - py * 3],
        [cx + 35 * ca - px * 2.2, cy + 35 * sa - py * 2.2],
        [cx + 35 * ca + px * 2.2, cy + 35 * sa + py * 2.2],
        [cx + 12 * ca + px * 3, cy + 12 * sa + py * 3],
      ], true);
    }).join(''), 'k f');
    out += path(circ(cx, cy, 14) + circ(cx, cy, 6), 'k f');
    return out;
  },

  'infrastructure-construction'() {
    // Twin A-frame Cable-Stayed Bridge + Truss Deck + Construction Tower Crane + River Contours
    let out = '';
    const deck = (x: number) => 270 - 15 * Math.sin((x / 480) * Math.PI);

    // River contours
    out += range(9).map((i) => path(curve(range(25).map((j): P => [j * 21 - 12, 336 + i * 5.8 + Math.sin(j * 1.1 + i * 1.6) * (1 + i * 0.2)])), 't')).join('');

    // Background construction tower crane on right bank
    const tx = 424, ty = 328;
    out += path(`M${tx - 6} ${ty}v-210h12v210M${tx - 96} 118h140l-44 -28l-96 28M${tx + 28} 118v12h16v-12`, 'k');
    out += path(range(14).map((i) => `M${tx - 6} ${ty - i * 15}l12 -15M${tx + 6} ${ty - i * 15}l-12 -15`).join('') + range(9).map((i) => `M${tx - 90 + i * 14} 118l7 -12l7 12`).join(''), 't');
    out += path(`M${tx - 62} 118v54M${tx - 66} 172h8l-4 8z`, 't');

    // Bridge piers & box-girder truss deck
    const xs = range(15).map((i) => i * 36 - 12);
    out += path(curve(xs.map((x): P => [x, deck(x)])), 'k');
    out += path(curve(xs.map((x): P => [x, deck(x) + 12])), 'k');
    // Warren truss diagonal bracing inside deck girder
    out += path(range(40).map((i) => {
      const x1 = i * 12, x2 = x1 + 12;
      return `M${x1} ${n(deck(x1) + 1)}L${x1 + 6} ${n(deck(x1 + 6) + 11)}L${x2} ${n(deck(x2) + 1)}`;
    }).join(''), 't');
    // Road lamp standards along deck
    out += path(range(11).map((i) => {
      const lx = 36 + i * 40, ly = deck(lx);
      return `M${lx} ${n(ly)}v-10l4 -2`;
    }).join(''), 't');

    // Twin sculpted A-frame pylons with stay cable fans & pier caissons
    const pylon = (x: number) => {
      const top = 46, dy = deck(x);
      let d = `M${x - 16} 336L${x - 5} ${top}h10L${x + 16} 336M${x - 10} 336L${x - 3} ${top + 48}L${x + 3} ${top + 48}L${x + 10} 336`;
      d += `M${x - 14} ${n(dy + 12)}h28M${x - 12} 336h24v8h-24z`;
      d += `M${x - 7} 138h14M${x - 9} 198h18`;
      const stays = range(14).flatMap((i) =>
        [-1, 1].map((dir) => {
          const e = x + dir * (18 + i * 9.8);
          return seg([e, deck(e)], [x + dir * 2, top + 12 + i * 6.4]);
        })
      );
      return path(stays.join('')) + path(d, 'k f');
    };
    out += pylon(126) + pylon(344);
    return out;
  },

  'real-estate'() {
    // Isometric Stepped Architectural Towers + Colonnaded Podium + Surveyed Cadastral Site Plan
    const iso = (u: number, v: number, z = 0): P => [
      244 + (u - v) * 0.866,
      276 + (u + v) * 0.48 - z,
    ];
    let out = '';

    // Ground cadastral site plan & survey boundaries
    const poly = (pts: P[], cls = '') => path(line(pts, true), cls);
    out += poly([iso(-165, -145), iso(165, -145), iso(165, 145), iso(-165, 145)], 'k');
    // Survey corner monument squares + setback boundary + parcel divisions
    [[-165, -145], [165, -145], [165, 145], [-165, 145]].forEach(([u, v]) => {
      const [x, y] = iso(u, v);
      out += path(rect(x - 3.5, y - 3.5, 7, 7), 'k f');
    });
    out += poly([iso(-145, -125), iso(145, -125), iso(145, 125), iso(-145, 125)], 't');
    // Plot division lines & courtyard approach drive
    out += path(
      seg(iso(-165, 25), iso(165, 25))
      + seg(iso(-165, 55), iso(165, 55))
      + seg(iso(35, -145), iso(35, 145))
      + seg(iso(-65, 55), iso(-65, 145))
      + seg(iso(95, 55), iso(95, 145)),
      't'
    );
    // Plaza steps & landscaped court lines
    out += path(range(5).map((i) => seg(iso(-55 + i * 22, 65), iso(-55 + i * 22, 115))).join(''), 't');

    // Helper to draw an isometric extruded rectangular building block with floor slabs & curtain-wall mullions
    const block = (u0: number, v0: number, u1: number, v1: number, z0: number, z1: number, floors: number, colsU: number, colsV: number) => {
      const b10 = iso(u1, v0, z0), b11 = iso(u1, v1, z0), b01 = iso(u0, v1, z0);
      const t00 = iso(u0, v0, z1), t10 = iso(u1, v0, z1), t11 = iso(u1, v1, z1), t01 = iso(u0, v1, z1);
      // Left face (u0..u1 at v1) + Right face (v0..v1 at u1) + Roof
      let s = path(line([b01, b11, t11, t01], true), 'k f');
      s += path(line([b11, b10, t10, t11], true), 'k f');
      s += path(line([t00, t10, t11, t01], true), 'k f');
      // Floor slab bands
      let detail = '';
      range(floors - 1).forEach((f) => {
        const z = z0 + ((z1 - z0) * (f + 1)) / floors;
        detail += seg(iso(u0, v1, z), iso(u1, v1, z)) + seg(iso(u1, v1, z), iso(u1, v0, z));
      });
      // Vertical facade mullions
      range(colsU - 1).forEach((c) => {
        const u = u0 + ((u1 - u0) * (c + 1)) / colsU;
        detail += seg(iso(u, v1, z0), iso(u, v1, z1));
      });
      range(colsV - 1).forEach((c) => {
        const v = v0 + ((v1 - v0) * (c + 1)) / colsV;
        detail += seg(iso(u1, v, z0), iso(u1, v, z1));
      });
      // Rooftop parapet inset
      const pad = 6;
      detail += line([iso(u0 + pad, v0 + pad, z1), iso(u1 - pad, v0 + pad, z1), iso(u1 - pad, v1 - pad, z1), iso(u0 + pad, v1 - pad, z1)], true);
      return s + path(detail, 't');
    };

    // Commercial & residential development massing (back-to-front painter order!)
    // 1. Podium base
    out += block(-110, -100, 105, 18, 0, 34, 2, 10, 6);
    // 2. Main high-rise tower rising behind
    out += block(-88, -86, 8, -4, 34, 198, 13, 6, 5);
    // 3. Rooftop mechanical penthouse
    out += block(-66, -66, -14, -22, 198, 222, 2, 3, 2);
    // 4. Secondary stepped wing (front-right)
    out += block(20, -68, 96, 12, 34, 136, 8, 5, 5);
    // 5. Entrance canopy / colonnade portico (front-left)
    out += block(-96, 18, -28, 46, 0, 22, 1, 4, 2);
    // Landscaped avenue courtyard plan trees (architectural plan circles) & boundary tick marks
    [[-122, 82], [-86, 98], [58, 92], [116, 78]].forEach(([tu, tv]) => {
      const [tx, ty] = iso(tu, tv);
      out += path(circ(tx, ty, 11) + circ(tx, ty, 3), 't');
    });
    // Architectural survey & height callout ticks on margin
    out += path('M38 78v198M33 78h10M33 276h10M33 176h10', 't');
    return out;
  },

  'public-sector'() {
    // Neo-Classical High Court / Secretariat Facade with Central Ribbed Dome, Fluted Colonnade & Grand Plinth
    let out = '';
    const cx = 240;
    // Perspective ground paving & plinth steps
    out += path(range(7).map((i) => `M${42 - i * 4} ${352 + i * 5}H${438 + i * 4}`).join(''), 't');
    out += path('M46 346H434M54 338H426M62 330H418', 'k');

    // Central Ribbed Dome + Lantern Cupola rising above entablature
    out += path(`M166 132V98h148v34`, 'k f'); // Drum base
    out += path(range(10).map((i) => rect(176 + i * 13.5, 105, 7, 18)).join(''), 't');
    // Dome hemisphere
    out += path('M174 98C174 48 206 34 240 34C274 34 306 48 306 98Z', 'k f');
    // Dome vertical ribs
    out += path(range(7).map((i) => {
      const dx = (i - 3) * 19;
      return `M${cx + dx * 0.16} 35C${cx + dx * 0.72} 46 ${cx + dx} 68 ${cx + dx} 98`;
    }).join(''), 't');
    // Cupola lantern & finial spire
    out += path('M226 36V22h28v14M230 22L240 12L250 22M240 12V4', 'k f');

    // Recessed background wall with tall arched windows & central portico portal
    out += path(rect(72, 146, 336, 184), 'f');
    [-1, 1].forEach((dir) => {
      [118, 178].forEach((off) => {
        const wx = cx + dir * off;
        out += path(`M${wx - 9} 240v-44a9 9 0 0 1 18 0v44zM${wx - 9} 310v-48h18v48z`, 't');
      });
    });
    // Central grand double doorway
    out += path('M224 330v-76a16 16 0 0 1 32 0v76M240 254v76', 'k');

    // Entablature & Triangular Carved Pediment
    out += path('M54 132H426L240 76ZM78 126H402L240 84Z', 'k f');
    out += path(range(13).map((i) => {
      const y = 124 - i * 3, hw = (y - 84) * (162 / 42);
      return `M${n(cx - hw)} ${y}H${n(cx + hw)}`;
    }).join(''), 't');
    out += path('M64 132H416v16H64Z', 'k f');
    out += path(range(34).map((i) => `M${n(72 + i * 10)} 132v16`).join(''), 't');

    // 6 Fluted Columns with Attic Bases and Capitals
    range(6).forEach((i) => {
      const x = 88 + i * 60.8, b = 13.5, t = 11;
      const shaft = `M${n(x - b)} 322C${n(x - b - 0.6)} 250 ${n(x - t)} 200 ${n(x - t)} 162H${n(x + t)}C${n(x + t)} 200 ${n(x + b + 0.6)} 250 ${n(x + b)} 322Z`;
      out += path(shaft, 'k f');
      out += path(`M${n(x - 17)} 330v-8h34v8zM${n(x - 15)} 154h30l-4 8h-22zM${n(x - 17)} 148v6h34v-6z`, 'k f');
      out += path(range(7).map((j) => {
        const u = Math.sin(((j - 3) / 4) * 1.4);
        return `M${n(x + u * b)} 322L${n(x + u * t)} 162`;
      }).join(''), 't');
    });
    return out;
  },

  'manufacturing-msme'() {
    // Precision Compound Gear Train + Bolted Flanged Bearing Housing + Cross-Hatched Baseplate & Drive Belt
    let out = '';
    const gear = (cx: number, cy: number, z: number, m: number, rot: number) => {
      const R = (z * m) / 2, pts: P[] = [];
      range(z).forEach((i) => {
        const a = (i / z) * T + rot, u = T / z;
        ([[R - m * 1.15, -0.31], [R, -0.245], [R + m * 0.95, -0.115], [R + m * 0.95, 0.115], [R, 0.245], [R - m * 1.15, 0.31]] as P[]).forEach(([r, o]) =>
          pts.push([cx + r * Math.cos(a + o * u), cy + r * Math.sin(a + o * u)])
        );
      });
      let g = path(line(pts, true), 'k f');
      const rim = R - m * 2.1, hub = R * 0.32;
      const spokes = range(6).map((i) => {
        const a = (i / 6) * T + rot;
        return [-1, 1].map((s) => seg([cx + hub * Math.cos(a + s * 0.36), cy + hub * Math.sin(a + s * 0.36)], [cx + rim * Math.cos(a + s * 0.1), cy + rim * Math.sin(a + s * 0.1)])).join('');
      }).join('');
      g += path(circ(cx, cy, rim) + circ(cx, cy, rim - 6) + circ(cx, cy, hub) + circ(cx, cy, hub * 0.48) + spokes);
      // Keyway slot & boss rivets
      g += path(rect(cx - 3, cy - hub * 0.48 - 4, 6, 5), 'k');
      g += path(range(6).map((i) => {
        const a = (i / 6) * T + rot + 0.52;
        return circ(cx + (rim - 3) * Math.cos(a), cy + (rim - 3) * Math.sin(a), 1.8);
      }).join(''), 't');
      // Pitch & root machining rings + centerlines
      g += path(range(4).map((i) => circ(cx, cy, rim + 2.4 * (i + 1))).join('') + circ(cx, cy, R), 't');
      g += path(`M${n(cx - R - 18)} ${n(cy)}h${n(2 * R + 36)}M${n(cx)} ${n(cy - R - 18)}v${n(2 * R + 36)}`, 't');
      return g;
    };

    // Machined baseplate & micrometer caliper scale ticks
    out += path(rect(38, 344, 404, 18), 'k f');
    out += path(range(38).map((i) => `M${48 + i * 10} 344v${i % 5 === 0 ? 10 : 5}`).join(''), 't');

    // Pinion (top-right) & Bull gear (left)
    const m = 9.5, z1 = 24, z2 = 14, ang = -0.58, dist = ((z1 + z2) * m) / 2, x1 = 158, y1 = 216;
    const x2 = x1 + dist * Math.cos(ang) + 2, y2 = y1 + dist * Math.sin(ang) - 2;
    // Drive belt linking outer pulley of pinion to bolted bearing flange
    out += path(seg([x2 + 24, y2 - 8], [392, 240]) + seg([x2 - 18, y2 + 16], [312, 304]), 't');
    out += gear(x2, y2, z2, m, ang + Math.PI + Math.PI / z2);
    out += gear(x1, y1, z1, m, ang);

    // Bolted flanged bearing housing & roller-bearing cutaway (bottom-right)
    const bx = 356, by = 276;
    out += path(circ(bx, by, 68), 'k f');
    out += path(circ(bx, by, 54) + circ(bx, by, 34) + circ(bx, by, 20), '');
    out += path(range(6).map((i) => {
      const a = (i / 6) * T + 0.25, hx = bx + 61 * Math.cos(a), hy = by + 61 * Math.sin(a);
      return line(range(6).map((v): P => [hx + 4.2 * Math.cos((v / 6) * T), hy + 4.2 * Math.sin((v / 6) * T)]), true);
    }).join(''), 'k f');
    out += path(range(10).map((i) => {
      const a = (i / 10) * T;
      return circ(bx + 44 * Math.cos(a), by + 44 * Math.sin(a), 5.2);
    }).join(''), 'k f');
    out += path(range(7).map((i) => `M${bx - 16 + i * 5} ${by - 14}l8 28`).join(''), 't');
    return out;
  },

  'technology-startups'() {
    // VLSI Silicon Microprocessor Die + Gold Wire-Bond Leads + 45-degree Mitred PCB Copper Traces & Vias
    let out = '';
    const cx = 240, cy = 200;

    // 48 PCB traces fanning outward from chip package to circular via pads
    const tracesPerSide = 12;
    const span = 148, pHalf = 92;
    let traces = '', vias = '';
    range(tracesPerSide).forEach((i) => {
      const offset = -span / 2 + (span * i) / (tracesPerSide - 1);
      const fan = offset * 1.95;
      const run1 = 22 + (i % 3) * 14;
      const run2 = 44 + ((i + 1) % 3) * 16;
      // Top
      traces += line([[cx + offset, cy - pHalf], [cx + offset, cy - pHalf - run1], [cx + fan, cy - pHalf - run1 - Math.abs(fan - offset) * 0.6], [cx + fan, cy - pHalf - run2 - 22]]);
      vias += circ(cx + fan, cy - pHalf - run2 - 22, 3.2);
      // Bottom
      traces += line([[cx + offset, cy + pHalf], [cx + offset, cy + pHalf + run1], [cx + fan, cy + pHalf + run1 + Math.abs(fan - offset) * 0.6], [cx + fan, cy + pHalf + run2 + 22]]);
      vias += circ(cx + fan, cy + pHalf + run2 + 22, 3.2);
      // Left
      traces += line([[cx - pHalf, cy + offset], [cx - pHalf - run1, cy + offset], [cx - pHalf - run1 - Math.abs(fan - offset) * 0.6, cy + fan], [cx - pHalf - run2 - 26, cy + fan]]);
      vias += circ(cx - pHalf - run2 - 26, cy + fan, 3.2);
      // Right
      traces += line([[cx + pHalf, cy + offset], [cx + pHalf + run1, cy + offset], [cx + pHalf + run1 + Math.abs(fan - offset) * 0.6, cy + fan], [cx + pHalf + run2 + 26, cy + fan]]);
      vias += circ(cx + pHalf + run2 + 26, cy + fan, 3.2);
    });
    out += path(traces, '');
    out += path(vias, 'k f');

    // Outer QFP Package Frame with chamfered Pin-1 corner
    out += path(`M${cx - 80} ${cy - 92}H${cx + 92}V${cy + 92}H${cx - 92}V${cy - 80}Z`, 'k f');
    out += path(rect(cx - 78, cy - 78, 156, 156), '');
    // Pin-1 fiducial dot
    out += path(circ(cx - 72, cy - 72, 4), 'k f');

    // Package perimeter pins & gold wire bonds connecting package pads to silicon die
    let wires = '', pins = '';
    range(tracesPerSide).forEach((i) => {
      const o = -span / 2 + (span * i) / (tracesPerSide - 1);
      const di = o * 0.56;
      pins += rect(cx + o - 3, cy - 92, 6, 8) + rect(cx + o - 3, cy + 84, 6, 8);
      pins += rect(cx - 92, cy + o - 3, 8, 6) + rect(cx + 84, cy + o - 3, 8, 6);
      wires += seg([cx + o, cy - 82], [cx + di, cy - 48]) + seg([cx + o, cy + 82], [cx + di, cy + 48]);
      wires += seg([cx - 82, cy + o], [cx - 48, cy + di]) + seg([cx + 82, cy + o], [cx + 48, cy + di]);
    });
    out += path(pins, 'k');
    out += path(wires, 't');

    // Central Silicon Die + Multi-Core & L2 Cache SRAM Grids
    out += path(rect(cx - 48, cy - 48, 96, 96), 'k f');
    // 4 quadrant cores + cross bus
    [
      [cx - 40, cy - 40],
      [cx + 6, cy - 40],
      [cx - 40, cy + 6],
      [cx + 6, cy + 6],
    ].forEach(([qx, qy]) => {
      out += path(rect(qx, qy, 34, 34), '');
      out += path(range(5).map((r) => `M${qx + 4} ${qy + 6 + r * 5.5}h26M${qx + 6 + r * 5.5} ${qy + 4}v26`).join(''), 't');
    });
    // Corner PCB mounting holes & SMD decoupling capacitor blocks
    [[-196, -158], [196, -158], [196, 158], [-196, 158]].forEach(([dx, dy]) => {
      out += path(circ(cx + dx, cy + dy, 9) + circ(cx + dx, cy + dy, 4), 'k f');
    });
    return out;
  },

  'healthcare-pharma'() {
    // Triptych: Graduated Volumetric Flask & Pipette (left) + 3D DNA Double Helix (center) + Molecular Ring Lattice (right) + ECG Baseline
    let out = '';

    // 1. Calibrated ECG P-QRS-T Waveform along base
    out += path('M22 356H458', 't');
    const ecg = 'M22 356H122L130 349L138 356H150L155 366L164 316L173 372L180 356H194C202 343 214 343 222 356H282L290 349L298 356H310L315 366L324 316L333 372L340 356H354C362 343 374 343 382 356H458';
    out += path(ecg, 'k');

    // 2. Left: Laboratory Volumetric Erlenmeyer Flask & Clinical Pipette
    const fx = 92;
    out += path(`M${fx - 14} 118h28l-2 6v48l38 112c2 7 -3 14 -10 14h-80c-7 0 -12 -7 -10 -14l38 -112v-48z`, 'k f');
    // Liquid meniscus & hatching inside flask
    out += path(`M${fx - 34} 236c18 6 50 -6 68 0`, 'k');
    out += path(range(6).map((i) => `M${fx - 34 + i * 2} ${246 + i * 8}h${68 - i * 4}`).join(''), 't');
    // Graduation scale ticks (50-200 ml)
    out += path(range(6).map((i) => `M${fx - 10} ${188 + i * 16}h${i % 2 === 0 ? 14 : 8}`).join(''), 't');
    // Pipette dropper poised above flask neck
    out += path(`M${fx - 5} 46c0 -10 10 -10 10 0v22l-3 36h-4l-3 -36z`, 'k f');
    out += path(`M${fx} 104v12`, 't');

    // 3. Center: Vertical 3D DNA Double Helix with Hydrogen-Bond Rungs & Nucleotide Nodes
    const hx = 236;
    const at = (y: number, ph: number, o = 0): P => {
      const u = (y - 60) * 0.032 + ph;
      return [hx + 52 * Math.sin(u) + o, y];
    };
    // Base-pair rungs
    const rungs = range(22).map((i) => {
      const y = 64 + i * 10.6;
      const a = at(y, 0), b = at(y, Math.PI);
      const midX = (a[0] + b[0]) / 2;
      if (Math.abs(a[0] - b[0]) < 16) return '';
      return seg([a[0] + Math.sign(b[0] - a[0]) * 6, y], [midX - 2 * Math.sign(b[0] - a[0]), y])
        + seg([midX + 2 * Math.sign(b[0] - a[0]), y], [b[0] - Math.sign(b[0] - a[0]) * 6, y]);
    }).join('');
    out += path(rungs, '');
    // Two multi-ribbon DNA backbone strands
    [0, Math.PI].forEach((ph) => {
      out += range(5).map((o) =>
        path(curve(range(26).map((i) => at(54 + i * 9.6, ph, (o - 2) * 2.8))), o === 0 || o === 4 ? 'k' : 't')
      ).join('');
    });

    // 4. Right: Pharmaceutical Fused Benzene & Heterocyclic Molecular Ring Lattice
    const polyPts = (cx: number, cy: number, R: number, sides: number, rot = 0): P[] =>
      range(sides).map((i) => [cx + R * Math.cos((i / sides) * T + rot), cy + R * Math.sin((i / sides) * T + rot)]);
    const ring1 = polyPts(378, 138, 36, 6, Math.PI / 6);
    const ring2 = polyPts(378 + 36 * Math.sqrt(3), 138, 36, 6, Math.PI / 6);
    const ring3 = polyPts(378 + 18 * Math.sqrt(3), 192, 36, 6, Math.PI / 6);
    out += path(line(ring1, true) + line(ring2, true) + line(ring3, true), 'k');
    // Double-bond aromatic inner bars
    [
      [ring1[0], ring1[1]], [ring1[2], ring1[3]], [ring1[4], ring1[5]],
      [ring2[1], ring2[2]], [ring2[3], ring2[4]],
      [ring3[0], ring3[1]], [ring3[3], ring3[4]],
    ].forEach(([a, b]) => {
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const dx = (b[0] - a[0]) * 0.34, dy = (b[1] - a[1]) * 0.34;
      const nx = -(b[1] - a[1]) * 0.14, ny = (b[0] - a[0]) * 0.14;
      out += path(seg([mx - dx + nx, my - dy + ny], [mx + dx + nx, my + dy + ny]), 't');
    });
    // Functional group branches & atom nodes
    out += path(seg(ring1[3], [ring1[3][0], ring1[3][1] - 30]) + seg(ring2[0], [ring2[0][0] + 24, ring2[0][1] + 14]) + seg(ring3[2], [ring3[2][0], ring3[2][1] + 30]), 'k');
    out += path([ring1[3], ring2[0], ring3[2], [ring1[3][0], ring1[3][1] - 30], [ring3[2][0], ring3[2][1] + 30]].map(([x, y]) => circ(x, y, 4.5)).join(''), 'k f');
    return out;
  },

  education() {
    // Open Engraved Folio Volume (with column text rules) + Classical University Library Dome & Astrolabe Arc
    let out = '';
    const cx = 240;

    // Upper-back: Celestial armillary / compass degree arc framing a classical university dome
    out += path('M94 214A146 146 0 0 1 386 214', 't');
    out += path(range(25).map((i) => {
      const a = Math.PI + (i / 24) * Math.PI;
      const r1 = 146, r2 = i % 4 === 0 ? 136 : 141;
      return seg([cx + r1 * Math.cos(a), 214 + r1 * Math.sin(a)], [cx + r2 * Math.cos(a), 214 + r2 * Math.sin(a)]);
    }).join(''), 't');
    // University library dome & portico pediment behind the open book
    out += path('M178 134C178 92 204 74 240 74C276 74 302 92 302 134Z', 'k f');
    out += path('M230 76V64h20v12M240 64V52', 'k');
    out += path(range(5).map((i) => {
      const dx = (i - 2) * 18;
      return `M${cx + dx * 0.16} 75C${cx + dx * 0.7} 86 ${cx + dx} 106 ${cx + dx} 134`;
    }).join(''), 't');
    out += path('M144 134h192v14H144ZM134 148h212M152 148v54M186 148v54M294 148v54M328 148v54', 'k');

    // Open Fanned Folio Book (foreground, occluding lower portico)
    const bookOffsetY = 26;
    const leaf = (d: 1 | -1, i: number) => {
      const t = i / 18, ex = cx + d * (198 - t * 14 - t * t * 84), ey = 276 + bookOffsetY - t * 18 - t * t * 138;
      return `M${cx} ${n(314 + bookOffsetY - t * 5)}C${n(cx + d * (26 + t * 10))} ${n(248 + bookOffsetY - t * 82)} ${n(cx + d * (116 - t * 34))} ${n(238 + bookOffsetY - t * 92)} ${n(ex)} ${n(ey)}`;
    };
    const pageRules = (d: 1 | -1) => range(11).map((r) => {
      const y = r * 5.2;
      return `M${cx + d * 32} ${n(286 + bookOffsetY + y * 1.05 - 16)}C${cx + d * 68} ${n(260 + bookOffsetY + y - 12)} ${cx + d * 124} ${n(252 + bookOffsetY + y - 6)} ${n(cx + d * (r % 4 === 3 ? 148 : 182))} ${n(278 + bookOffsetY + y - (r % 4 === 3 ? 8 : 0))}`;
    }).join('');
    // Solid occluding cover boards under fanned leaves
    out += path(`M42 ${276 + bookOffsetY}V${338 + bookOffsetY}C114 ${306 + bookOffsetY} 190 ${320 + bookOffsetY} ${cx} ${372 + bookOffsetY}C290 ${320 + bookOffsetY} 366 ${306 + bookOffsetY} 438 ${338 + bookOffsetY}V${276 + bookOffsetY}C366 ${252 + bookOffsetY} 290 ${260 + bookOffsetY} ${cx} ${314 + bookOffsetY}C190 ${260 + bookOffsetY} 114 ${252 + bookOffsetY} 42 ${276 + bookOffsetY}Z`, 'k f');
    out += range(19).map((i) => path(leaf(1, i), i % 9 ? '' : 'k') + path(leaf(-1, i), i % 9 ? '' : 'k')).join('');
    out += path(pageRules(1) + pageRules(-1), 't');
    out += path(`M${cx} ${314 + bookOffsetY}V${372 + bookOffsetY}`, 'k');
    out += range(5).map((i) => path(`M42 ${286 + bookOffsetY + i * 10.5}C114 ${256 + bookOffsetY + i * 10.5} 190 ${268 + bookOffsetY + i * 10.5} ${cx} ${324 + bookOffsetY + i * 10.5}C290 ${268 + bookOffsetY + i * 10.5} 366 ${256 + bookOffsetY + i * 10.5} 438 ${286 + bookOffsetY + i * 10.5}`, 't')).join('');
    return out;
  },
};
export const plate = (slug: string) => { k = 0; return plates[slug](); };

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
