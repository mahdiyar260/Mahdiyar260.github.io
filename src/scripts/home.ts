// Home page behaviour: the opening, the theme switch, the header line and reveal-on-scroll.
const root = document.documentElement;
root.classList.add('js');

// Opening: the name is written, then the curtain lifts. Any tap, key or wheel skips it.
const intro = document.getElementById('intro');
if (intro && root.dataset.intro === 'full') {
  let done = false;
  const end = () => {
    if (done) return;
    done = true;
    intro.classList.add('lift');
    root.dataset.intro = 'lifting';
    setTimeout(() => { intro.remove(); root.dataset.intro = 'none'; reveal(); }, 1000);
  };
  const start = () => { intro.classList.add('go'); setTimeout(end, 2900); };
  (document.fonts?.ready ?? Promise.resolve()).then(start);
  ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach((e) => addEventListener(e, end, { once: true, passive: true }));
} else {
  intro?.remove();
}

// Theme: light / dark, remembered.
document.querySelectorAll('.theme').forEach((b) => b.addEventListener('click', () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
}));

const nav = document.getElementById('nav');
const onScroll = () => nav?.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal on scroll; the terminal starts typing when it comes into view.
function reveal() {
  if (root.dataset.intro === 'full' || root.dataset.intro === 'lifting') return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));
}
reveal();

// Step-scroll between the main sections, like the Fava site: one wheel turn or swipe jumps to the next
// section. Inside a tall section scrolling stays free until its end is reached. Off for reduced motion.
const sections = [...document.querySelectorAll<HTMLElement>('.snap')];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let busy = false;
const lock = () => { busy = true; setTimeout(() => { busy = false; }, 900); };
const current = () => {
  const mid = innerHeight / 2;
  const i = sections.findIndex((el) => { const r = el.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; });
  return i < 0 ? 0 : i;
};
function target(dir: 1 | -1): number | null {
  if (calm.matches || root.dataset.intro === 'full' || root.dataset.intro === 'lifting') return null;
  const i = current(), el = sections[i], r = el.getBoundingClientRect();
  if (dir === 1) {
    if (r.bottom > innerHeight + 6) return null;           // still content below: free scroll
    const n = sections[i + 1];
    return n ? n.getBoundingClientRect().top + scrollY : null;
  }
  if (r.top < -6) return null;                              // still content above: free scroll
  const n = sections[i - 1];
  if (!n) return null;
  const nr = n.getBoundingClientRect();
  return nr.height > innerHeight * 1.05 ? nr.bottom + scrollY - innerHeight : nr.top + scrollY;
}
function go(dir: 1 | -1): boolean {
  if (busy) return true;
  const y = target(dir);
  if (y == null) return false;
  lock();
  scrollTo({ top: y, behavior: 'smooth' });
  return true;
}
addEventListener('wheel', (e) => {
  if (Math.abs(e.deltaY) < 8 || e.ctrlKey) return;
  if (go(e.deltaY > 0 ? 1 : -1)) e.preventDefault();
}, { passive: false });
let y0 = 0, handled = false;
addEventListener('touchstart', (e) => { y0 = e.touches[0].clientY; handled = false; }, { passive: true });
addEventListener('touchmove', (e) => {
  if (handled) { e.preventDefault(); return; }
  const dy = y0 - e.touches[0].clientY;
  if (Math.abs(dy) < 14) return;
  if (go(dy > 0 ? 1 : -1)) { handled = true; e.preventDefault(); }
}, { passive: false });
