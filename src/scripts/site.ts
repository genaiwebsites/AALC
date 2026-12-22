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
  const show = (a: HTMLElement, b: HTMLElement) => {
    if (calm) {
      b.hidden = true;
      a.hidden = false;
      $('h2', a)!.focus();
      return;
    }
    const out = b.animate([{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-6px)' }], { duration: 160, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    out.onfinish = () => {
      b.hidden = true;
      a.hidden = false;
      a.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 260, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
      $('h2', a)!.focus();
    };
  };
  $('h2', ask)!.focus({ preventScroll: true });
  $('[data-decline]', gate)!.onclick = () => show(refused, ask);
  $('[data-again]', gate)!.onclick = () => show(ask, refused);
  $('[data-agree]', gate)!.onclick = () => {
    try { localStorage.setItem('aalc-notice', '2026-12'); } catch { /* private mode: ask again next time */ }
    behind.forEach((e) => (e.inert = false));
    root.classList.add('leaving');
    $('#main')!.focus({ preventScroll: true });
    setTimeout(() => { root.classList.remove('gated'); startWheel(); startHeroReveal(); startSmoothScroll(); initParallax(); }, calm ? 0 : 460);
    setTimeout(() => root.classList.remove('leaving'), 1100);
  };
} else { startWheel(); startHeroReveal(); startSmoothScroll(); initParallax(); }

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
type Item = { t: string; k: string; d: string; h: string; q: string; f?: 1; _t?: string; _k?: string; _d?: string; _all?: string };
let items: Item[] | undefined, at = 0;
const input = $<HTMLInputElement>('.find input')!, list = $('#find-list')!, none = $('.find-empty')!, scope = $('#find-scope');
async function find() {
  if (!items) {
    const raw: Item[] = await fetch('/find.json').then((r) => r.json());
    items = raw.map((i) => ({
      ...i,
      _t: i.t.toLowerCase(),
      _k: i.k.toLowerCase(),
      _d: i.d.toLowerCase(),
      _all: `${i.t} ${i.k} ${i.d} ${i.q}`.toLowerCase(),
    }));
  }
  input.select();
  draw();
}
function draw() {
  const raw = input.value.trim().toLowerCase();
  const words = raw.split(/\s+/).filter(Boolean);
  let hits: Item[];
  let totalMatches = 0;

  if (!words.length) {
    hits = items!.filter((i) => i.f);
    totalMatches = items!.length;
  } else {
    const ranked = items!
      .map((i) => {
        if (!words.every((w) => i._all!.includes(w))) return [0, i] as const;
        let s = 1;
        if (i._t === raw || i._t!.startsWith(raw)) s += 14;
        else if (i._t!.includes(raw)) s += 8;
        for (const w of words) {
          if (i._t!.includes(w)) s += 5;
          if (i._k!.includes(w)) s += 3;
          if (i._d!.includes(w)) s += 2;
        }
        if (i._all!.includes(raw)) s += 3;
        if (i.k === 'Page' || i.k === 'Office') s += 0.6;
        if (i.f) s += 0.3;
        return [s, i] as const;
      })
      .filter(([s]) => s > 0)
      .sort((a, b) => b[0] - a[0]);
    totalMatches = ranked.length;
    hits = ranked.slice(0, 20).map(([, i]) => i);
  }

  list.replaceChildren(...hits.map((i, n) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    const main = document.createElement('span');
    const title = document.createElement('strong');
    const sub = document.createElement('small');
    const kind = document.createElement('span');
    li.role = 'option'; li.id = `hit-${n}`;
    a.href = i.h; a.tabIndex = -1;
    main.className = 'find-main';
    title.textContent = i.t;
    sub.textContent = i.d;
    main.append(title, sub);
    kind.className = 'find-kind';
    kind.textContent = i.k;
    a.append(main, kind);
    li.append(a);
    return li;
  }));
  const empty = hits.length === 0;
  list.hidden = empty;
  none.hidden = !empty;
  if (scope) {
    scope.textContent = !words.length
      ? `Across the website · ${items!.length} indexed items`
      : empty
        ? '0 matches'
        : totalMatches > hits.length
          ? `${totalMatches} matches — showing top ${hits.length}`
          : `${totalMatches} match${totalMatches === 1 ? '' : 'es'} across the website`;
  }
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
function trace(p: Element | null) {
  if (!p || calm) return;
  p.classList.remove('draw');
  (p as SVGElement).getBoundingClientRect();
  p.classList.add('draw');
}
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { trace(e.target); io.unobserve(e.target); } }), { threshold: 0.15 });
$$<SVGElement>('.plate').forEach((p) => { if (!p.closest('.mast, .hero, .sector-track')) io.observe(p); });

// Horizontal sector exhibition on home page
const sectorViewport = $<HTMLElement>('.sector-viewport');
const sectorTrack = $<HTMLElement>('.sector-track');
if (sectorViewport && sectorTrack) {
  const items = $$('li', sectorTrack);
  const tabs = $$<HTMLButtonElement>('.sector-tab');
  const dots = $$<HTMLButtonElement>('.sector-dot');
  const prevBtn = $<HTMLButtonElement>('.sector-prev');
  const nextBtn = $<HTMLButtonElement>('.sector-next');
  const moreBtn = $<HTMLButtonElement>('.sector-more');
  const countEl = $('.sector-count');
  const visCount = () => Math.max(1, parseInt(getComputedStyle(sectorViewport).getPropertyValue('--vis') || '1', 10));
  const groupPrompts = [
    'Next: Finance, Land & State (5–8) →',
    'Next: Enterprise & Institutions (9–12) →',
    'Back to Industry & Energy (1–4) →',
  ];
  const drawnSet = new Set<number>();
  let cur = 0;
  let inView = false;

  const traceVisible = () => {
    if (!inView) return;
    const vis = visCount();
    for (let i = cur; i < Math.min(items.length, cur + vis); i++) {
      if (!drawnSet.has(i)) {
        drawnSet.add(i);
        trace($('.plate', items[i]));
      }
    }
  };

  const applySlide = (targetIdx: number) => {
    const vis = visCount();
    const maxStart = Math.max(0, items.length - vis);
    cur = Math.max(0, Math.min(maxStart, targetIdx));
    const x = cur === 0 ? 0 : items[cur].offsetLeft;
    sectorTrack.style.transform = `translate3d(${-x}px, 0, 0)`;
    const end = Math.min(items.length, cur + vis);
    if (countEl) countEl.textContent = vis === 1 ? `${cur + 1} of ${items.length}` : `${cur + 1}–${end} of ${items.length}`;
    const groupIdx = cur >= 8 ? 2 : cur >= 4 ? 1 : 0;
    tabs.forEach((t, idx) => t.classList.toggle('on', idx === groupIdx));
    dots.forEach((d, idx) => d.classList.toggle('on', idx === groupIdx));
    if (moreBtn) {
      if (vis === 4) {
        moreBtn.textContent = groupPrompts[groupIdx];
      } else {
        const nextStart = cur + vis >= items.length ? 0 : Math.min(items.length - vis, cur + vis);
        const nextEnd = Math.min(items.length, nextStart + vis);
        moreBtn.textContent = nextStart === 0
          ? `Back to start (1–${nextEnd}) →`
          : `Next sectors (${nextStart + 1}–${nextEnd}) →`;
      }
    }
    traceVisible();
  };

  const vio = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (e.isIntersecting) {
        inView = true;
        traceVisible();
        vio.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  vio.observe(sectorViewport);

  [...tabs, ...dots].forEach((b) => (b.onclick = () => applySlide(Number(b.dataset.sectorGo || 0))));
  const goPrev = () => {
    const vis = visCount();
    applySlide(cur <= 0 ? items.length - vis : cur - vis);
  };
  const goNext = () => {
    const vis = visCount();
    applySlide(cur + vis >= items.length ? 0 : cur + vis);
  };
  prevBtn?.addEventListener('click', goPrev);
  nextBtn?.addEventListener('click', goNext);
  moreBtn?.addEventListener('click', goNext);

  // Touch swipe support on mobile/tablet
  let touchX = 0;
  sectorViewport.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  sectorViewport.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) < 42) return;
    if (dx < 0) goNext(); else goPrev();
  }, { passive: true });

  addEventListener('resize', () => applySlide(cur));
  applySlide(0);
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

// Trigger fine copperplate self-engraving on hero plates + subtle desktop depth parallax
function startHeroReveal() {
  if (calm) return;
  $$('.hero .plate, .mast .plate').forEach((p) => trace(p));
  const scene = $<HTMLElement>('.hero-monument, .mast .art');
  const back = scene ? $<SVGGElement>('.ha-back, .hp-back', scene) : null;
  const mid = scene ? $<SVGGElement>('.ha-mid, .hp-mid', scene) : null;
  const fore = scene ? $<SVGGElement>('.ha-fore, .hp-fore', scene) : null;
  if (!scene || !back || !mid || !fore || !matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)').matches) return;

  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  const step = () => {
    cx += (tx - cx) * 0.08;
    cy += (ty - cy) * 0.08;
    back.style.transform = `translate3d(${(cx * -2.5).toFixed(2)}px, ${(cy * -1.8).toFixed(2)}px, 0)`;
    mid.style.transform = `translate3d(${(cx * 5).toFixed(2)}px, ${(cy * 3.5).toFixed(2)}px, 0)`;
    fore.style.transform = `translate3d(${(cx * 10).toFixed(2)}px, ${(cy * 6).toFixed(2)}px, 0)`;
    if (Math.abs(tx - cx) < 0.002 && Math.abs(ty - cy) < 0.002) {
      raf = 0;
    } else {
      raf = requestAnimationFrame(step);
    }
  };
  addEventListener('pointermove', (e) => {
    tx = (e.clientX / innerWidth) * 2 - 1;
    ty = (e.clientY / innerHeight) * 2 - 1;
    if (!raf) raf = requestAnimationFrame(step);
  }, { passive: true });
}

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
  const heroMonument = hero ? $<HTMLElement>('.hero-monument', hero) : null;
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
      if (heroMonument) {
        heroMonument.style.transform = rest
          ? ''
          : `translate3d(0, ${(y * 0.22).toFixed(2)}px, 0)`;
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
