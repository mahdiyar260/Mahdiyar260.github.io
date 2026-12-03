// Project page: plays the project's own opening once each time the page is opened, and the gallery lightbox.
const html = document.documentElement;
const po = document.getElementById('po');
const video = document.getElementById('po-v') as HTMLVideoElement | null;

function endIntro() {
  if (!po || po.classList.contains('done')) return;
  po.classList.add('done');
  video?.pause();
  ['keydown', 'wheel', 'touchmove'].forEach((e) => removeEventListener(e, endIntro));
}

function playIntro() {
  if (!po || !video) return;
  po.classList.remove('done');
  video.currentTime = 0;
  video.play().catch(endIntro);
  setTimeout(() => ['keydown', 'wheel', 'touchmove'].forEach((e) => addEventListener(e, endIntro, { passive: true })), 400);
}

if (po && video) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { po.classList.add('done'); }
  else {
    video.addEventListener('ended', endIntro);
    video.addEventListener('error', endIntro);
    po.addEventListener('click', endIntro);
    // if autoplay is blocked, don't hold the page hostage
    video.play().catch(endIntro);
    setTimeout(() => ['keydown', 'wheel', 'touchmove'].forEach((e) => addEventListener(e, endIntro, { passive: true })), 400);
  }
  document.getElementById('replay')?.addEventListener('click', () => { scrollTo(0, 0); playIntro(); });
} else {
  html.classList.add('no-po');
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
