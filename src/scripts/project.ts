// Project page: plays the project's own opening each time the page is opened, and the gallery lightbox.
import { run, EXIT, type Intro, type Kind } from './intros';

const html = document.documentElement;
const po = document.getElementById('po');
const stage = document.getElementById('po-stage');
const tpl = document.getElementById('po-tpl') as HTMLTemplateElement | null;
const EVENTS = ['keydown', 'wheel', 'touchmove'] as const;

let current: Intro | null = null;
let armed: number | undefined;
let leaving = false;

function endIntro() {
  if (!po || leaving || po.classList.contains('done')) return;
  leaving = true;
  current?.stop();
  clearTimeout(armed);
  EVENTS.forEach((e) => removeEventListener(e, endIntro));
  po.removeEventListener('pointerdown', endIntro);
  const kind = po.dataset.kind as Kind;
  html.classList.add('po-end');
  const finish = () => { po.classList.add('done'); po.getAnimations().forEach((a) => a.cancel()); stage?.getAnimations({ subtree: true }).forEach((a) => a.cancel()); };
  if (EXIT[kind] === 'curtain') {
    const ease = 'cubic-bezier(.65, 0, .35, 1)';
    const ms = kind === 'mohsen' ? 1100 : 900;
    stage?.firstElementChild?.animate([{ transform: 'translateY(0) scale(1)', opacity: 1 }, { transform: 'translateY(-16vh) scale(.84)', opacity: 0 }], { duration: ms * 0.8, easing: ease, fill: 'forwards' });
    po.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: ms, easing: ease, fill: 'forwards' }).onfinish = finish;
  } else {
    po.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, easing: 'ease', fill: 'forwards' }).onfinish = finish;
  }
}

function start() {
  if (!po || !stage || !tpl) return;
  leaving = false;
  po.getAnimations().forEach((a) => a.cancel());
  po.classList.remove('done');
  html.classList.remove('po-end');
  stage.className = 'po__stage';
  stage.replaceChildren(tpl.content.cloneNode(true));
  current = run(po.dataset.kind as Kind, po, endIntro);
  // a tap, key or scroll skips it (after a beat, so the first touch of a scroll doesn't)
  armed = window.setTimeout(() => EVENTS.forEach((e) => addEventListener(e, endIntro, { passive: true })), 400);
  po.addEventListener('pointerdown', endIntro);
}

if (po && stage && tpl && html.classList.contains('po-on')) {
  start();
  document.getElementById('replay')?.addEventListener('click', () => { scrollTo(0, 0); start(); });
} else {
  html.classList.remove('po-on');
  document.getElementById('replay')?.addEventListener('click', () => {
    if (!po || !stage || !tpl) return;
    html.classList.add('po-on'); scrollTo(0, 0); start();
  });
}

// ---------- gallery lightbox ----------
const shots: { src: string; cap: string }[] = (window as any).__shots ?? [];
const lb = document.getElementById('lb') as HTMLDialogElement | null;
if (lb && shots.length) {
  const img = document.getElementById('lb-img') as HTMLImageElement;
  const cap = document.getElementById('lb-cap')!;
  let i = 0;
  const show = (n: number) => {
    i = (n + shots.length) % shots.length;
    img.src = shots[i].src; img.alt = shots[i].cap; cap.textContent = shots[i].cap;
  };
  document.querySelectorAll<HTMLElement>('.shot[data-i]').forEach((el) =>
    el.addEventListener('click', () => { show(+el.dataset.i!); lb.showModal(); }));
  document.getElementById('lb-x')!.addEventListener('click', () => lb.close());
  document.getElementById('lb-n')!.addEventListener('click', () => show(i + 1));
  document.getElementById('lb-p')!.addEventListener('click', () => show(i - 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', (e) => {
    const fwd = document.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    if (e.key === fwd) show(i + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') show(i - 1);
  });
}
