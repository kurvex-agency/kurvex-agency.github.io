// Motion and interaction for every page. Runs on first load and after each client-side navigation
// (astro:page-load); everything it attaches is torn down before the next swap.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Aurora } from './aurora';

gsap.registerPlugin(ScrollTrigger);

const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;

let lenis: Lenis | null = null;
let navigated = false;
let cleanups: Array<() => void> = [];

type Target = Window | Document | HTMLElement;
function on<E extends Event>(el: Target, ev: string, fn: (e: E) => void, opts?: AddEventListenerOptions) {
  el.addEventListener(ev, fn as EventListener, opts);
  cleanups.push(() => el.removeEventListener(ev, fn as EventListener, opts));
}
const qs = <T extends HTMLElement = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const qsa = <T extends HTMLElement = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));

/* Smooth scroll */
function setupLenis() {
  if (reduced) return;
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  cleanups.push(() => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  });
}

function scrollTo(target: number | HTMLElement) {
  if (lenis) lenis.scrollTo(target, { offset: typeof target === 'number' ? 0 : -16 });
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' });
  else target.scrollIntoView({ behavior: 'smooth' });
}

/* Opening sequence: the mark draws itself, the curtain lifts, the page is ready */
function opening() {
  const pre = qs('[data-preloader]');
  const ready = () => {
    pre?.classList.add('is-done');
    document.body.classList.add('is-ready');
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };
  let seen = false;
  try {
    seen = sessionStorage.getItem('kx-seen') === '1';
    sessionStorage.setItem('kx-seen', '1');
  } catch { /* private mode */ }
  if (!pre || navigated || seen || reduced) {
    if (pre) pre.classList.add('is-done');
    setTimeout(ready, 60);
    return;
  }
  lenis?.stop();
  const tl = gsap.timeline({
    onComplete: () => {
      ready();
      lenis?.start();
    },
  });
  tl.to(pre.querySelectorAll('.draw'), { strokeDashoffset: 0, duration: 1.05, ease: 'power2.inOut', stagger: 0.12 })
    .to(pre.querySelector('.k'), { opacity: 1, duration: 0.4 }, '-=0.45')
    .to(pre.querySelector('.pre-word span'), { y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.35')
    .to(pre, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '+=0.3');
}

/* Navigation bar and menu */
function setupNav() {
  const nav = qs('[data-nav]');
  if (!nav) return;
  let last = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 24);
    if (!nav.classList.contains('is-open')) nav.classList.toggle('is-hidden', y > last && y > 200);
    last = y;
  };
  on(window, 'scroll', onScroll, { passive: true });
  onScroll();

  const btn = qs<HTMLButtonElement>('[data-menu-toggle]', nav);
  const menu = qs('[data-menu]', nav);
  const setOpen = (open: boolean) => {
    nav.classList.toggle('is-open', open);
    nav.classList.remove('is-hidden');
    btn?.setAttribute('aria-expanded', String(open));
    html.classList.toggle('menu-open', open);
    if (open) lenis?.stop();
    else lenis?.start();
  };
  if (btn) on(btn, 'click', () => setOpen(!nav.classList.contains('is-open')));
  if (menu) qsa('a', menu).forEach((a) => on(a, 'click', () => setOpen(false)));
  on<KeyboardEvent>(document, 'keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  cleanups.push(() => html.classList.remove('menu-open'));

  qsa('[data-top]').forEach((a) => on<MouseEvent>(a, 'click', (e) => { e.preventDefault(); scrollTo(0); }));
  qsa<HTMLAnchorElement>('[data-scroll-to]').forEach((a) =>
    on<MouseEvent>(a, 'click', (e) => {
      const id = a.getAttribute('href') || '';
      const el = id.startsWith('#') ? qs(id) : null;
      if (el) { e.preventDefault(); scrollTo(el); }
    }),
  );
}

/* Buttons that lean toward the pointer */
function setupMagnetic() {
  if (!finePointer || reduced) return;
  qsa('[data-magnetic]').forEach((el) => {
    on<MouseEvent>(el, 'mousemove', (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - (r.left + r.width / 2)) * 0.32, y: (e.clientY - (r.top + r.height / 2)) * 0.32, duration: 0.6, ease: 'power3.out' });
    });
    on(el, 'mouseleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)' }));
  });
}

/* Hero: aurora, the tilting mark, and its drift on scroll */
function setupHero() {
  const hero = qs('[data-hero]');
  if (!hero) return;
  const canvas = qs<HTMLCanvasElement>('[data-aurora]', hero);
  if (canvas) {
    const focus = (): [number, number] => (innerWidth < 1024 ? [0.5, 0.62] : html.dir === 'rtl' ? [0.3, 0.5] : [0.7, 0.5]);
    const aurora = new Aurora(canvas, { still: reduced, focus: focus() });
    aurora.start();
    on(window, 'resize', () => aurora.setFocus(focus()));
    cleanups.push(() => aurora.stop());
  }
  const orb = qs('[data-orb]', hero);
  if (!orb || reduced) return;
  const layers = qsa('[data-depth]', orb);
  if (finePointer) {
    on<MouseEvent>(hero, 'mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      gsap.to(orb, { rotateY: nx * 9, rotateX: -ny * 9, duration: 1.4, ease: 'power3.out' });
      layers.forEach((l) => {
        const d = parseFloat(l.dataset.depth || '1');
        gsap.to(l, { x: nx * 16 * d, y: ny * 16 * d, duration: 1.4, ease: 'power3.out' });
      });
    });
    on(hero, 'mouseleave', () => {
      gsap.to(orb, { rotateY: 0, rotateX: 0, duration: 1.6, ease: 'power3.out' });
      layers.forEach((l) => gsap.to(l, { x: 0, y: 0, duration: 1.6, ease: 'power3.out' }));
    });
  }
  gsap.to(orb, { yPercent: -16, opacity: 0.3, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
}

/* The brand statement lights up word by word as it scrolls into view */
function setupStatement() {
  const st = qs('[data-statement]');
  if (!st) return;
  const words = qsa('.sw', st);
  if (reduced) { words.forEach((w) => (w.style.opacity = '1')); return; }
  gsap.to(words, { opacity: 1, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: st, start: 'top 82%', end: 'bottom 45%', scrub: 0.5 } });
}

/* Services index: hovering a row swaps the floating preview */
function setupServices() {
  const sec = qs('[data-services]');
  if (!sec) return;
  const rows = qsa('[data-service]', sec);
  const shots = qsa('[data-shot]', sec);
  const preview = qs('[data-preview]', sec);
  const activate = (i: number) => {
    rows.forEach((r, n) => r.classList.toggle('is-active', n === i));
    shots.forEach((s, n) => s.classList.toggle('is-active', n === i));
  };
  rows.forEach((r, i) => {
    on(r, 'mouseenter', () => { sec.classList.add('has-hover'); activate(i); });
    on(r, 'focusin', () => activate(i));
  });
  on(sec, 'mouseleave', () => sec.classList.remove('has-hover'));
  if (preview && finePointer && !reduced) {
    on<MouseEvent>(sec, 'mousemove', (e) => {
      const r = sec.getBoundingClientRect();
      const ny = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(preview, { y: ny * 36, rotateZ: ny * 1.2, duration: 1, ease: 'power3.out' });
    });
  }
}

/* Gentle parallax for framed shots and the footer wordmark */
function setupParallax() {
  if (reduced) return;
  qsa('[data-parallax]').forEach((el) => {
    // Whole elements drift; nothing is scaled, so a framed mock never spills over the copy below it.
    const f = parseFloat(el.dataset.parallax || '0.1');
    gsap.fromTo(
      el,
      { yPercent: -f * 60 },
      { yPercent: f * 60, ease: 'none', scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });
}

/* Work cards tilt toward the pointer */
function setupTilt() {
  if (!finePointer || reduced) return;
  qsa('[data-tilt]').forEach((card) => {
    const shot = card.querySelector<HTMLElement>('.shot') || card;
    on<MouseEvent>(card, 'mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(shot, { rotateY: nx * 7, rotateX: -ny * 7, scale: 1.015, transformPerspective: 1400, duration: 0.8, ease: 'power3.out' });
    });
    on(card, 'mouseleave', () => gsap.to(shot, { rotateY: 0, rotateX: 0, scale: 1, duration: 1.1, ease: 'power3.out' }));
  });
}

/* Process: pinned horizontal scroll on large screens, a filling line on small ones */
function setupProcess() {
  const sec = qs('[data-process]');
  if (!sec) return;
  const pin = qs('[data-process-pin]', sec);
  const track = qs('[data-process-track]', sec);
  const bar = qs('[data-process-bar]', sec);
  if (!pin || !track) return;
  const mm = gsap.matchMedia();
  cleanups.push(() => mm.revert());
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const rtl = html.dir === 'rtl';
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, {
      x: () => (rtl ? dist() : -dist()),
      ease: 'none',
      scrollTrigger: {
        trigger: pin,
        start: 'top 14%',
        end: () => `+=${dist()}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (st) => { if (bar) bar.style.width = `${st.progress * 100}%`; },
      },
    });
  });
  mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
    ScrollTrigger.create({ trigger: track, start: 'top 75%', end: 'bottom 60%', onUpdate: (st) => { if (bar) bar.style.width = `${st.progress * 100}%`; } });
  });
}

/* Vertical process line on the About page */
function setupVline() {
  const tl = qs('[data-vline]');
  const bar = qs('[data-vline-bar]');
  if (!tl || !bar) return;
  if (reduced) { bar.style.height = '100%'; return; }
  ScrollTrigger.create({ trigger: tl, start: 'top 60%', end: 'bottom 60%', onUpdate: (st) => { bar.style.height = `${st.progress * 100}%`; } });
}

/* FAQ accordion */
function setupAccordion() {
  qsa<HTMLButtonElement>('[data-acc]').forEach((btn) =>
    on(btn, 'click', () => {
      const item = btn.closest('.q');
      if (!item) return;
      const open = !item.classList.contains('is-open');
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    }),
  );
}

/* Contact brief: builds a WhatsApp message in the page's language */
function setupBrief() {
  const form = qs<HTMLFormElement>('[data-brief]');
  if (!form) return;
  on<SubmitEvent>(form, 'submit', (e) => {
    e.preventDefault();
    let tpl: Record<string, string> = {};
    try { tpl = JSON.parse(form.dataset.tpl || '{}'); } catch { /* defaults below */ }
    const fill = (s = '', v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? '');
    const d = new FormData(form);
    const name = String(d.get('name') ?? '').trim();
    const business = String(d.get('business') ?? '').trim();
    const needs = d.getAll('need').map(String);
    const message = String(d.get('message') ?? '').trim();
    const lines = [tpl.greeting || 'Hello Kurvex,', fill(tpl.iam || 'My name is {name}', { name }) + (business ? ' ' + fill(tpl.from || 'from {business}', { business }) : '') + '.'];
    const sep = /^(ar|ckb|ku)/i.test(html.lang) ? '، ' : ', ';
    if (needs.length) lines.push(fill(tpl.interested || 'I am interested in: {needs}.', { needs: needs.join(sep) }));
    if (message) lines.push(message);
    window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });
}

function init() {
  // The inline no-js/js swap in <head> only runs on the first load; after a client-side
  // navigation the new document's <html class="no-js"> is copied over, so restore it here.
  html.classList.remove('no-js');
  html.classList.add('js');
  setupLenis();
  if (navigated) lenis?.scrollTo(0, { immediate: true });
  setupNav();
  setupMagnetic();
  setupHero();
  setupStatement();
  setupServices();
  setupParallax();
  setupTilt();
  setupProcess();
  setupVline();
  setupAccordion();
  setupBrief();
  opening();
}

function teardown() {
  cleanups.forEach((fn) => fn());
  cleanups = [];
  ScrollTrigger.getAll().forEach((t) => t.kill());
  gsap.globalTimeline.clear();
}

document.addEventListener('astro:page-load', init);
document.addEventListener('astro:before-swap', () => {
  navigated = true;
  teardown();
});
window.addEventListener('load', () => ScrollTrigger.refresh());
