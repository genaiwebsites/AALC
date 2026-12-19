/**
 * The filigree wheel. One 15-degree segment is modelled as gold wire and
 * instanced 24 times, so the whole object costs a handful of draw calls.
 * Sources: the concentric rings of the firm's seal, Cuttack tarakasi
 * (silver filigree) and the 24-spoke dharma chakra.
 */
import {
  ACESFilmicToneMapping, BackSide, BufferGeometry, CatmullRomCurve3, Color, DirectionalLight, Group,
  InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, PerspectiveCamera, PlaneGeometry,
  PMREMGenerator, Scene, SphereGeometry, TubeGeometry, Vector3, WebGLRenderer,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const N = 24;
const STEP = (Math.PI * 2) / N;
const dome = (r: number) => 0.1 * (1 - r * r);
const at = (r: number, a: number, z = 0) => new Vector3(Math.cos(a) * r, Math.sin(a) * r, dome(r) + z);

type Pt = Vector3;
const tube = (pts: Pt[], radius: number, seg = pts.length * 6, closed = false) =>
  new TubeGeometry(new CatmullRomCurve3(pts, closed, 'centripetal'), seg, radius, 6, closed);
const bead = (p: Pt, r: number) => new SphereGeometry(r, 12, 8).translate(p.x, p.y, p.z);

function arc(r: number, w: number, z = 0) {
  const pts = Array.from({ length: 5 }, (_, i) => at(r, -STEP / 2 + (STEP * i) / 4, z));
  return tube(pts, w, 8);
}
/** Two wires wound round each other, whole turns per segment so it joins. */
function rope(r: number, w: number, turns: number) {
  return [0, Math.PI].map((phase) => {
    const n = turns * 8;
    const pts = Array.from({ length: n + 1 }, (_, i) => {
      const t = i / n;
      const k = t * turns * Math.PI * 2 + phase;
      return at(r + Math.cos(k) * w, -STEP / 2 + STEP * t, Math.sin(k) * w);
    });
    return tube(pts, w * 0.92, n * 2);
  });
}
/** Filigree C-scroll: a wire that curls in on itself. */
function scroll(cr: number, ca: number, size: number, start: number, turns: number, dir: number, w: number) {
  const n = Math.ceil(turns * 14);
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const rad = size * (1 - 0.86 * t);
    const k = start + dir * t * turns * Math.PI * 2;
    return at(cr + Math.cos(k) * rad, ca + (Math.sin(k) * rad) / cr);
  });
  return [tube(pts, w, n * 2), bead(pts[n], w * 1.9)];
}
const mirror = (f: (s: number) => BufferGeometry[]) => [...f(1), ...f(-1)];

function segment() {
  const g: BufferGeometry[] = [];
  const mid = STEP / 2;
  // rim
  g.push(arc(0.79, 0.0085), arc(0.872, 0.0055), arc(0.945, 0.0055), arc(0.995, 0.0135));
  g.push(...rope(0.83, 0.0075, 5), ...rope(1.032, 0.0065, 7));
  for (const k of [-0.25, 0.25]) g.push(bead(at(0.908, STEP * k), 0.0155));
  g.push(...mirror((s) => [tube([at(0.872, s * 0.004), at(0.895, s * 0.034), at(0.93, s * 0.034), at(0.945, s * 0.004)], 0.0032)]));
  // outer crest
  for (let i = 0; i < 4; i++) {
    const c = STEP * ((i + 0.5) / 4 - 0.5);
    const h = STEP / 8;
    const loop = Array.from({ length: 11 }, (_, k) => {
      const t = (k / 10) * Math.PI;
      return at(1.04 + Math.sin(t) * 0.034, c - Math.cos(t) * h);
    });
    g.push(tube(loop, 0.0036, 22), bead(at(1.052, c), 0.0062));
  }
  // spoke: a leaf of wire round a solid core
  g.push(tube([at(0.262, 0, 0.004), at(0.5, 0, 0.012), at(0.782, 0, 0.004)], 0.0066, 16));
  g.push(...mirror((s) => [tube([at(0.275, 0), at(0.4, s * 0.034), at(0.56, s * 0.034), at(0.7, s * 0.014), at(0.782, 0)], 0.004, 28)]));
  g.push(bead(at(0.765, 0, 0.006), 0.0135), bead(at(0.285, 0, 0.004), 0.0105));
  // filigree between spokes
  g.push(...mirror((s) => [
    ...scroll(0.722, s * mid * 0.5, 0.037, s > 0 ? 0.4 : -0.4, 1.9, s, 0.0034),
    ...scroll(0.628, s * mid * 0.53, 0.03, Math.PI - s * 0.5, 1.8, -s, 0.0032),
    ...scroll(0.548, s * mid * 0.5, 0.022, s * 0.3, 1.6, s, 0.003),
  ]));
  g.push(...mirror((s) => [tube([at(0.785, s * (mid - 0.004)), at(0.7, s * (mid - 0.014)), at(0.6, s * (mid - 0.006)), at(0.49, s * (mid - 0.002))], 0.0042, 18)]));
  // lotus arches carrying the spokes
  g.push(tube([at(0.275, -mid), at(0.36, -mid * 0.94), at(0.44, -mid * 0.52), at(0.49, 0)].map((p) => p.clone()), 0.0045, 18));
  g.push(tube([at(0.275, mid), at(0.36, mid * 0.94), at(0.44, mid * 0.52), at(0.49, 0)], 0.0045, 18));
  // hub
  g.push(arc(0.255, 0.0085), ...rope(0.23, 0.0065, 2), arc(0.206, 0.006));
  g.push(tube([at(0.09, 0), at(0.135, -mid * 0.86), at(0.175, -mid * 0.6), at(0.2, 0), at(0.175, mid * 0.6), at(0.135, mid * 0.86), at(0.09, 0)], 0.0034, 26));
  g.push(bead(at(0.168, 0), 0.0062), arc(0.088, 0.0062), bead(at(0.07, 0, 0.004), 0.0068));
  return mergeGeometries(g.map((x) => x.toNonIndexed()))!;
}

function studio(renderer: WebGLRenderer) {
  const s = new Scene();
  s.add(new Mesh(new SphereGeometry(20, 24, 16), new MeshBasicMaterial({ color: new Color(0.012, 0.022, 0.042), side: BackSide })));
  const panel = (w: number, h: number, c: [number, number, number], p: [number, number, number]) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(...c) }));
    m.position.set(...p); m.lookAt(0, 0, 0); s.add(m);
  };
  panel(7, 2.2, [9, 7.6, 5.6], [-5, 7, 6]);
  panel(1.6, 9, [5, 4.4, 3.4], [8, 2, 4]);
  panel(9, 1.2, [0.7, 1.4, 2.8], [0, -8, 4]);
  panel(3, 3, [0.6, 1.1, 2.1], [-9, -2, 3]);
  panel(1, 5, [3, 2.5, 1.9], [2, 3, 10]);
  const pm = new PMREMGenerator(renderer);
  const tex = pm.fromScene(s, 0.02).texture;
  pm.dispose();
  return tex;
}

export interface Wheel { render(time: number): void; resize(): void; point(x: number, y: number): void; dispose(): void; group: Group }

export function createWheel(canvas: HTMLCanvasElement, opts: { dpr?: number; preserve?: boolean } = {}): Wheel {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: opts.preserve });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  const scene = new Scene();
  scene.environment = studio(renderer);
  const camera = new PerspectiveCamera(26, 1, 0.1, 30);
  camera.position.set(0, 0, 5.4);

  const gold = new MeshPhysicalMaterial({ color: 0xd2a35a, metalness: 1, roughness: 0.27, clearcoat: 0.35, clearcoatRoughness: 0.2 });
  const wheel = new InstancedMesh(segment(), gold, N);
  const m = new Matrix4();
  for (let i = 0; i < N; i++) wheel.setMatrixAt(i, m.makeRotationZ(i * STEP));
  const spin = new Group();
  const boss = new Mesh(new SphereGeometry(0.056, 40, 20).scale(1, 1, 0.5).translate(0, 0, 0.1), gold);
  spin.add(wheel, boss);
  const group = new Group();
  group.add(spin);
  group.rotation.set(-0.34, 0.46, 0.06);
  scene.add(group);

  const key = new DirectionalLight(0xffe7bf, 2.6);
  key.position.set(-2, 2.5, 3.5);
  const rim = new DirectionalLight(0x7fb2ff, 1.1);
  rim.position.set(3, -3, 1.5);
  scene.add(key, rim);

  const target = { x: 0, y: 0 }, now = { x: 0, y: 0 };
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setPixelRatio(opts.dpr ?? Math.min(devicePixelRatio, 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  return {
    group, resize,
    point(x, y) { target.x = x; target.y = y; },
    render(t) {
      now.x += (target.x - now.x) * 0.045;
      now.y += (target.y - now.y) * 0.045;
      spin.rotation.z = -t * 0.028;
      group.rotation.y = 0.46 + now.x * 0.09;
      group.rotation.x = -0.34 + now.y * 0.07;
      key.position.x = -2 + now.x * 3.4;
      key.position.y = 2.5 - now.y * 2.4;
      renderer.render(scene, camera);
    },
    dispose() { renderer.dispose(); wheel.geometry.dispose(); gold.dispose(); },
  };
}
