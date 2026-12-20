import Lenis from 'lenis';

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | undefined;

// Disclaimer gate. Everything behind it is inert until the visitor agrees.
const gate = $('#gate');
const behind = $$('.skip, .top, #main, .foot');
if (gate && root.classList.contains('gated')) {
  behind.forEach((e) => (e.inert = true));
  const ask = $('[data-ask]', gate)!, refused = $('[data-refused]', gate)!;
  const show = (a: HTMLElement, b: HTMLElement) => { b.hidden = true; a.hidden = false; $('h2', a)!.focus(); };
  $('h2', ask)!.focus({ preventScroll: true });
  $('[data-decline]', gate)!.onclick = () => show(refused, ask);
  $('[data-again]', gate)!.onclick = () => show(ask, refused);
  $('[data-agree]', gate)!.onclick = () => {
    try { localStorage.setItem('aalc-notice', '2026-12'); } catch { /* private mode: ask again next time */ }
    behind.forEach((e) => (e.inert = false));
    root.classList.add('leaving');
    $('#main')!.focus({ preventScroll: true });
    setTimeout(() => { root.classList.remove('gated'); startWheel(); startSmoothScroll(); initParallax(); }, calm ? 0 : 900);
    setTimeout(() => root.classList.remove('leaving'), 1600);
  };
} else { startWheel(); startSmoothScroll(); initParallax(); }

// Dialogs
const dlg = (id: string) => $<HTMLDialogElement>(`#${id}`)!;
$$('[data-open]').forEach((b) => (b.onclick = () => open(b.dataset.open!)));
$$('[data-close]').forEach((b) => (b.onclick = () => b.closest('dialog')!.close()));
$$<HTMLDialogElement>('dialog').forEach((d) => {
  d.addEventListener('click', (e) => e.target === d && d.close());
  d.addEventListener('close', () => lenis?.start());
});
addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !root.classList.contains('gated')) { e.preventDefault(); open('find'); } });
function open(id: string) { const d = dlg(id); if (d.open) return; lenis?.stop(); d.showModal(); if (id === 'find') find(); }

// Quick find
type Item = { t: string; k: string; h: string; q: string };
let items: Item[] | undefined, at = 0;
const input = $<HTMLInputElement>('.find input')!, list = $('#find-list')!, none = $('.find p')!;
async function find() {
  items ??= await fetch('/find.json').then((r) => r.json());
  input.select();
  draw();
}
function draw() {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
  const score = (i: Item) => (words.every((w) => (i.t + ' ' + i.q).toLowerCase().includes(w)) ? (words.some((w) => i.t.toLowerCase().includes(w)) ? 2 : 1) : 0);
  const hits = items!.map((i) => [score(i), i] as const).filter(([s]) => s).sort((a, b) => b[0] - a[0]).slice(0, words.length ? 12 : 7).map(([, i]) => i);
  list.replaceChildren(...hits.map((i, n) => {
    const li = document.createElement('li'), a = document.createElement('a'), s = document.createElement('span');
    li.role = 'option'; li.id = `hit-${n}`; a.href = i.h; a.tabIndex = -1; a.textContent = i.t; s.textContent = i.k; a.append(s); li.append(a);
    return li;
  }));
  none.hidden = hits.length > 0;
  mark(0);
}
function mark(n: number) {
  const li = $$('li', list); if (!li.length) return input.removeAttribute('aria-activedescendant');
  at = (n + li.length) % li.length;
  li.forEach((l, i) => l.setAttribute('aria-selected', String(i === at)));
  li[at].scrollIntoView({ block: 'nearest' });
  input.setAttribute('aria-activedescendant', li[at].id);
}
input.oninput = () => items && draw();
input.onkeydown = (e) => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); mark(at + (e.key === 'ArrowDown' ? 1 : -1)); }
  if (e.key === 'Enter') $<HTMLAnchorElement>('[aria-selected=true] a', list)?.click();
};

// Engraved plates draw themselves once, when first seen
const trace = (p: Element | null) => { if (!p || calm) return; p.classList.remove('draw'); (p as SVGElement).getBoundingClientRect(); p.classList.add('draw'); };
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { trace(e.target); io.unobserve(e.target); } }), { threshold: 0.25 });
$$<SVGElement>('.plate').forEach((p) => { if (!p.closest('.mast')) io.observe(p); });

const stage = $('.stage');
if (stage && matchMedia('(min-width: 900px)').matches) {
  const li = $$('li', stage);
  const pick = (l: HTMLElement) => { if (l.classList.contains('on')) return; li.forEach((x) => x.classList.toggle('on', x === l)); trace($('.plate', l)); };
  li.forEach((l) => { l.addEventListener('pointerenter', () => pick(l)); l.addEventListener('focusin', () => pick(l)); });
}

// The wheel turns only on capable desktops, and only while it is on screen
async function startWheel() {
  const box = $('[data-live]'), canvas = box && $<HTMLCanvasElement>('canvas', box);
  const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
  if (!canvas || calm || saver || !matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)').matches) return;
  await new Promise((r) => ('requestIdleCallback' in window ? requestIdleCallback(r, { timeout: 1500 }) : setTimeout(r, 300)));
  try {
    const { createWheel } = await import('./wheel');
    const w = createWheel(canvas);
    let seen = true, raf = 0, t = 0, last = 0;
    const tick = (now: number) => { t += Math.min(50, now - (last || now)) / 1000; last = now; w.render(t); raf = requestAnimationFrame(tick); };
    const run = () => { cancelAnimationFrame(raf); last = 0; if (seen && !document.hidden) raf = requestAnimationFrame(tick); };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(canvas);
    new ResizeObserver(() => w.resize()).observe(canvas);
    document.addEventListener('visibilitychange', run);
    addEventListener('pointermove', (e) => w.point((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1), { passive: true });
    canvas.addEventListener('webglcontextlost', () => box!.classList.remove('live'));
    w.render(0);
    box!.classList.add('live');
  } catch { /* no WebGL: the still image stays */ }
}

// Contact form: sends through /enquiry.php and only says "sent" once the mail server has accepted it
const form = $<HTMLFormElement>('#enquiry');
if (form) {
  const button = $<HTMLButtonElement>('button', form)!, unsent = $('#unsent')!, sent = $('#sent')!;
  const why: Record<string, string> = {
    limit: 'Several messages have already come from your connection, so this one was not sent.',
    invalid: 'Some of the details could not be read, so your message was not sent.',
    unsure: 'We could not confirm that your message was sent.',
    preview: 'This is a preview, so nothing was sent. Messages are sent only from the live website.',
  };
  form.noValidate = true;
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (button.disabled) return;
    if (!form.checkValidity()) { form.querySelector<HTMLElement>(':invalid')!.focus(); return; }
    unsent.hidden = true; button.disabled = true; button.textContent = 'Sending';
    let error = 'unsure';
    try {
      if (import.meta.env.DEV) error = 'preview';
      else {
        const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(45000) });
        error = r.headers.get('content-type')?.includes('json') ? (await r.json()).error : 'server';
      }
    } catch { /* no connection, or no answer in time */ }
    button.disabled = false; button.textContent = 'Send message';
    if (error) { $('[data-why]', unsent)!.textContent = why[error] ?? 'Your message was not sent.'; unsent.hidden = false; return; }
    form.reset(); form.hidden = true; sent.hidden = false; sent.focus();
  };
}

// Time limits filter
const filter = $<HTMLInputElement>('#filter');
if (filter) filter.oninput = () => {
  const q = filter.value.toLowerCase().trim(); let total = 0;
  $$('[data-group]').forEach((g) => { let c = 0; $$('[data-q]', g).forEach((r) => { const ok = r.dataset.q!.includes(q); r.hidden = !ok; if (ok) c++; }); g.hidden = !c; total += c; });
  $('#count')!.textContent = total ? `${total} time limit${total === 1 ? '' : 's'} shown` : 'Nothing matches. Try a statute or a kind of order.';
};

// Lenis butter-smooth inertia scrolling synchronized with parallax
function startSmoothScroll() {
  if (calm || lenis) return;
  lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    anchors: true,
    autoRaf: true,
    prevent: (node) => Boolean(node.closest('[data-slot="select-content"], [role="listbox"], dialog')),
  });
}

// Pure vertical GPU parallax across hero sections and sticky reveal footer (locked to Lenis)
function initParallax() {
  if (calm) return;
  const main = $<HTMLElement>('#main');
  const foot = $<HTMLElement>('.foot');
  const footStage = foot ? $<HTMLElement>('.foot-stage', foot) : null;
  const hero = $<HTMLElement>('.hero, .mast');
  const heroWheel = hero ? $<HTMLElement>('.wheel', hero) : null;
  const heroCopy = hero ? $<HTMLElement>('.hero-copy, .mast-copy', hero) : null;
  const heroArt = hero ? $<HTMLElement>('.art', hero) : null;

  const mqSticky = matchMedia('(min-width: 760px) and (min-height: 580px)');
  const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);

  let heroTop = 0;
  let heroHeight = 1;
  let footHeight = 0;
  let docHeight = 0;
  let stickyOn = false;

  const syncAt = (sy: number) => {
    if (hero) {
      const p = clamp((sy - heroTop) / heroHeight, 0, 1);
      const y = p * heroHeight;
      const rest = p <= 0.0004;
      if (heroWheel) {
        heroWheel.style.transform = rest
          ? ''
          : `translate3d(0, ${(y * 0.28).toFixed(2)}px, 0) rotate(${(p * 5).toFixed(3)}deg)`;
      }
      if (heroArt) {
        heroArt.style.transform = rest
          ? ''
          : `translate3d(0, ${(y * 0.16).toFixed(2)}px, 0)`;
        heroArt.style.opacity = rest ? '' : String(clamp(1 - Math.max(0, p - 0.18) * 0.65, 0.25, 1));
      }
      if (heroCopy) {
        heroCopy.style.transform = rest ? '' : `translate3d(0, ${(y * 0.1).toFixed(2)}px, 0)`;
        heroCopy.style.opacity = rest ? '' : String(clamp(1 - Math.max(0, p - 0.12) * 0.8, 0.2, 1));
      }
    }

    if (foot && footStage) {
      if (!stickyOn) {
        footStage.style.transform = '';
        footStage.style.opacity = '';
        foot.style.removeProperty('--foot-veil');
      } else {
        const maxScroll = Math.max(0, docHeight - window.innerHeight);
        const r = maxScroll <= 0 ? 1 : clamp(1 - (maxScroll - sy) / footHeight, 0, 1);
        const settled = r >= 0.9994;
        footStage.style.transform = settled
          ? ''
          : `translate3d(0, ${((1 - r) * 44).toFixed(2)}px, 0)`;
        footStage.style.opacity = settled ? '' : (0.65 + r * 0.35).toFixed(3);
        foot.style.setProperty('--foot-veil', settled ? '0' : ((1 - r) * 0.9).toFixed(3));
      }
    }
  };

  const measure = () => {
    const sy = lenis ? lenis.scroll : window.scrollY;
    if (hero) {
      const r = hero.getBoundingClientRect();
      heroTop = r.top + sy;
      heroHeight = Math.max(1, r.height);
    }
    docHeight = document.documentElement.scrollHeight;
    if (foot) {
      footHeight = foot.offsetHeight;
      const fits = footHeight > 0 && footHeight <= window.innerHeight - 48;
      root.classList.toggle('no-sticky-foot', !fits);
      stickyOn = mqSticky.matches && fits;
    } else {
      stickyOn = false;
    }
    syncAt(sy);
  };

  measure();

  lenis?.on('scroll', (l) => syncAt(l.scroll));
  addEventListener('scroll', () => {
    if (!lenis?.isScrolling) syncAt(window.scrollY);
  }, { passive: true });
  addEventListener('resize', measure, { passive: true });

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(measure);
    if (main) ro.observe(main);
    if (foot) ro.observe(foot);
  }

  // Ensure keyboard tab navigation into sticky footer scrolls cleanly via Lenis to uncover focused links
  foot?.addEventListener('focusin', (e) => {
    if (!stickyOn || !main) return;
    const target = e.target as HTMLElement | null;
    if (!target) return;
    if (target.getBoundingClientRect().top < main.getBoundingClientRect().bottom + 8) {
      const bottom = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (lenis) lenis.scrollTo(bottom);
      else window.scrollTo({ top: bottom, behavior: 'smooth' });
    }
  });
}
