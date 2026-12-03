// Plays a project's own opening inside the #po overlay. Each runner returns { stop } and calls done() when it ends by itself.
import { PEN_DONE } from '../intros/mohsen-pen';

export type Intro = { stop: () => void };
export type Kind = 'fava' | 'mohsen' | 'aimprime' | 'kalano';
/** How the overlay leaves: a curtain rising (the sites' own), or a fade. */
export const EXIT: Record<Kind, 'curtain' | 'fade'> = { mohsen: 'curtain', aimprime: 'curtain', kalano: 'fade', fava: 'fade' };

const timer = (ms: number, fn: () => void): Intro => { const t = setTimeout(fn, ms); return { stop: () => clearTimeout(t) }; };

export function run(kind: Kind, root: HTMLElement, done: () => void): Intro {
  if (kind === 'mohsen') return timer((PEN_DONE + 0.8) * 1000, done);
  if (kind === 'aimprime') return timer((0.15 + 1.55 - 0.05 + 0.42 + 0.75) * 1000, done);
  if (kind === 'kalano') return timer(1500, done);
  return fava(root, done);
}

// ---------------------------------------------------------------- FAVA (ported from the site's own intro.ts)
type Tween = { start: number; dur: number; fn: (p: number) => void; ease: (t: number) => number; done: boolean };
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const E = {
  lin: (t: number) => t,
  inC: (t: number) => t * t * t,
  outC: (t: number) => 1 - Math.pow(1 - t, 3),
  io: (t: number) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  outExpo: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  outBack: (t: number) => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2),
  bounce: (t: number) => {
    const n = 7.5625, d = 2.75;
    if (t < 1 / d) return n * t * t;
    if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75;
    if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375;
    return n * (t -= 2.625 / d) * t + .984375;
  },
};
const svgEl = (tag: string, attrs: Record<string, string | number>, parent?: Element) => {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  parent?.appendChild(e);
  return e;
};

function fava(po: HTMLElement, onDone: () => void): Intro {
  const $ = <T extends Element = HTMLElement>(s: string) => po.querySelector<T>(s)!;
  const $$ = <T extends Element = HTMLElement>(s: string) => [...po.querySelectorAll<T>(s)];
  const stageBox = $('.po__stage');
  const lens = $('#lens'), eye = $('#eye'), iris = $('#iris'), ticks = $('#ticks'), ringText = $('#ringText');
  const flash = $('#flash'), sensor = $('#sensor'), barWrap = $('#barWrap'), bar = $('#bar'), waves = $('#waves');
  const rings = $$<SVGPathElement>('#logo .ring'), arcs = $$<SVGPathElement>('#logo .arc');
  const hud = $('#hud'), reticle = $('#reticle'), retLabel = $('#retLabel'), status = $('#status'), clock = $('#clock');
  const letters = $$('#wordmark .wm-fava span'), sub = $('#wordmark .wm-sub');
  let vw = po.clientWidth, vh = po.clientHeight;

  const setWordmark = () => {
    vw = po.clientWidth; vh = po.clientHeight;
    const k = Math.min(vw, vh) / 840;
    po.style.setProperty('--wm', `${vh / 2 + 210 * k + 14}px`);
  };
  setWordmark();
  addEventListener('resize', setWordmark);

  for (let i = 0; i < 120; i++) {
    const a = i * 3 * Math.PI / 180, long = i % 5 === 0, r1 = long ? 280 : 286, r2 = 296;
    svgEl('line', { x1: Math.sin(a) * r1, y1: -Math.cos(a) * r1, x2: Math.sin(a) * r2, y2: -Math.cos(a) * r2,
      stroke: long ? 'rgba(242,132,92,.8)' : 'rgba(255,255,255,.3)', 'stroke-width': long ? 2.5 : 1.2 }, ticks);
  }
  const blades = Array.from({ length: 6 }, () => {
    const g = svgEl('g', {}, iris);
    svgEl('path', { d: 'M -420 0 H 420 V 420 H -420 Z', fill: 'url(#gBlade)' }, g);
    svgEl('path', { d: 'M -420 0 H 420', stroke: 'rgba(255,255,255,.18)', 'stroke-width': 1.5 }, g);
    return g;
  });
  const setIris = (d: number, tw: number) => blades.forEach((b, i) => b.setAttribute('transform', `rotate(${i * 60 + tw}) translate(${d * .35} ${d})`));
  setIris(0, 0);

  const L = rings[0].getTotalLength();
  rings.forEach(r => { r.style.strokeDasharray = `${L} ${L}`; r.style.strokeDashoffset = String(L); });
  const AL = arcs.map(a => a.getTotalLength());
  arcs.forEach((a, i) => { a.style.strokeDasharray = `${AL[i]} ${AL[i]}`; a.style.strokeDashoffset = String(AL[i]); });

  const T: Tween[] = [];
  const tw = (start: number, dur: number, fn: (p: number) => void, ease = E.io) => T.push({ start, dur, fn, ease, done: false });
  const at = (time: number, fn: () => void) => tw(time, .001, p => { if (p >= 1) fn(); }, E.lin);
  const END = 8.2;

  tw(.1, .6, p => { hud.style.opacity = String(p); });
  tw(.5, 1, p => { lens.style.opacity = String(p); lens.setAttribute('transform', `scale(${lerp(.15, 1, p)}) rotate(${lerp(-90, 0, p)})`); }, E.outExpo);
  tw(1.1, .9, p => setIris(lerp(0, 150, p), lerp(40, 0, p)), E.outC);
  tw(4.05, .45, p => setIris(lerp(140, -6, p), lerp(0, 55, p)), E.inC);
  tw(4.45, .4, p => { flash.style.opacity = String(p < .25 ? p * 3.2 : (1 - p) * 1.07); }, E.lin);
  tw(4.5, .7, p => { lens.setAttribute('transform', `scale(${lerp(1, .52, p)}) rotate(${lerp(0, 50, p)})`); lens.style.opacity = String(1 - p); });
  tw(4.6, .8, p => { hud.style.opacity = String(1 - p); });
  tw(4.75, 1.05, p => rings.forEach(r => { r.style.opacity = '1'; r.style.strokeDashoffset = String(L * (1 - p)); }));
  tw(5.75, .85, p => { barWrap.style.opacity = '1'; barWrap.setAttribute('transform', `translate(0 ${lerp(-640, 0, p)})`); }, E.bounce);
  const impact = 5.75 + .85 * .363;
  tw(impact, .34, p => {
    const s = Math.sin(p * Math.PI);
    bar.setAttribute('transform', `translate(0 60) scale(${1 + .16 * s} ${1 - .2 * s}) translate(0 -60)`);
    rings.forEach(r => (r.style.filter = s > .05 ? `drop-shadow(0 0 ${Math.round(24 * s)}px rgba(242,132,92,${(.9 * s).toFixed(2)}))` : ''));
  }, E.lin);
  at(impact, () => shock(waves));
  arcs.forEach((a, i) => tw(6.55 + i * .33, .45, p => {
    a.style.opacity = '1'; a.style.strokeDashoffset = String(AL[i] * (1 - p));
    a.setAttribute('transform', `translate(0 -60) scale(${lerp(.6, 1, p)}) translate(0 60)`);
  }, E.outBack));
  letters.forEach((s, i) => tw(7.1 + i * .09, .7, p => { s.style.opacity = String(p); s.style.transform = `translateY(${lerp(30, 0, p)}px)`; }, E.outC));
  tw(7.45, .75, p => { sub.style.opacity = String(p); sub.style.letterSpacing = `${lerp(1.2, .55, p)}em`; }, E.outC);

  [[0, 'INITIALIZING…', 'BOOT'], [1.1, 'LENS ONLINE · f/1.4', 'FOCUS'], [1.9, 'SCANNING PERIMETER', 'SCANNING'],
   [2.9, 'MOTION DETECTED', 'TRACKING'], [3.5, 'SUBJECT IDENTIFIED', 'LOCKED'], [4.05, 'AREA SECURE ✓', 'SECURE']]
    .forEach(([t, s, r]) => at(t as number, () => { status.textContent = s as string; retLabel.textContent = r as string; }));

  const look = [[1.2, .5, .5], [2, .5, .5], [2.6, .24, .32], [3.1, .76, .38], [3.5, .62, .66], [3.9, .5, .5], [4.6, .5, .5]];
  const lookAt = (t: number) => {
    let i = 0;
    while (i < look.length - 2 && t > look[i + 1][0]) i++;
    const [t0, x0, y0] = look[i], [t1, x1, y1] = look[i + 1], p = E.io(range(t, t0, t1));
    return [lerp(x0, x1, p), lerp(y0, y1, p)];
  };

  let t0 = performance.now(), finished = false, raf = 0, hold = 0;
  const finish = () => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(raf);
    for (const x of T) if (!x.done) { x.fn(x.ease(1)); x.done = true; }
    lens.style.display = 'none'; hud.style.display = 'none'; flash.style.opacity = '0';
    rings.forEach(r => { r.style.strokeDasharray = ''; r.style.strokeDashoffset = ''; r.style.filter = ''; });
    arcs.forEach(a => { a.style.strokeDasharray = ''; a.style.strokeDashoffset = ''; a.style.opacity = ''; a.removeAttribute('transform'); });
    stageBox.classList.add('ready');
    // the logo holds for a moment (breathing), then the page appears
    hold = window.setTimeout(onDone, 900);
  };
  const frame = (now: number) => {
    const t = (now - t0) / 1000;
    for (const x of T) {
      if (x.done || t < x.start) continue;
      const p = clamp((t - x.start) / x.dur);
      x.fn(x.ease(p));
      if (p >= 1) x.done = true;
    }
    ticks.setAttribute('transform', `rotate(${t * 8})`);
    ringText.setAttribute('transform', `rotate(${-t * 14})`);
    if (t > 2 && t < 4.05) setIris(150 + Math.sin(t * 5) * 8 - (t > 2.9 && t < 3.9 ? 45 * Math.sin(range(t, 2.9, 3.9) * Math.PI) : 0), Math.sin(t * 2) * 6);
    const [nx, ny] = lookAt(t);
    reticle.style.transform = `translate(${nx * vw}px, ${ny * vh}px)`;
    reticle.style.opacity = t > 1.2 && t < 4.6 ? '1' : '0';
    const dx = (nx - .5) * 110, dy = (ny - .5) * 110;
    eye.setAttribute('transform', `translate(${dx} ${dy}) scale(${1 - Math.hypot(dx, dy) / 900})`);
    sensor.setAttribute('opacity', String(.65 + .35 * Math.sin(t * 6)));
    clock.textContent = new Date().toLocaleTimeString('en-GB');
    if (t >= END) return finish();
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return { stop: () => { finished = true; cancelAnimationFrame(raf); clearTimeout(hold); removeEventListener('resize', setWordmark); } };
}

function shock(parent: Element) {
  const c = svgEl('circle', { r: 150, 'stroke-width': 6 }, parent);
  c.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(2.7)', opacity: 0 }], { duration: 900, easing: 'ease-out' }).onfinish = () => c.remove();
}
