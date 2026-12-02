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
document.getElementById('theme')?.addEventListener('click', () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});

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
  const term = document.getElementById('term');
  if (term) {
    const to = new IntersectionObserver(([e]) => { if (e.isIntersecting) { term.classList.add('run'); to.disconnect(); } }, { threshold: .4 });
    to.observe(term);
  }
}
reveal();
