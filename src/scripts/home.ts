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
  const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
  const $ = (id: string) => document.getElementById(id)!;
  const E = 'cubic-bezier(.7, 0, .2, 1)';
  const play = async () => {
    const cli = $('cli'), a1 = $('i-a1'), a2 = $('i-a2'), cur = $('i-cur'), bar = $('i-bar');
    const t1 = $('i-t1'), o = $('i-o'), l3 = $('i-l3'), t3 = $('i-t3'), c3 = $('i-c3');
    o.style.opacity = '0'; l3.style.opacity = '0'; cur.style.opacity = '1';
    const F = parseFloat(getComputedStyle(cli).fontSize);
    const S = Math.min(5, (innerWidth * 0.72) / (F * 0.6 * 3));
    const D = 0.6 * F * S;
    const cx = innerWidth / 2, cy = innerHeight / 2;
    const at = (el: HTMLElement) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
    const tf = (el: HTMLElement, x: number, flip: number) => { const [ex, ey] = at(el); return `translate(${x - ex}px, ${cy - ey}px) scale(${S}) scaleX(${flip})`; };
    const rest = 'translate(0px, 0px) scale(1)';
    const [A1, A2, C] = [a1, a2, cur].map((e) => e as HTMLElement);
    const big = { a1c: tf(A1, cx, 1), a1o: tf(A1, cx - D, 1), a2c: tf(A2, cx, 1), a2o: tf(A2, cx + D, 1), c: tf(C, cx, 1).replace(' scaleX(1)', '') };
    cur.style.transform = big.c; a1.style.opacity = '0'; a2.style.opacity = '0';
    a1.style.transform = big.a1c; a2.style.transform = big.a2c;
    bar.style.cssText = 'width:.09em;height:1.1em;transform:translate(-50%,-50%) rotate(20deg);clip-path:inset(100% 0 0 0)';
    cli.classList.add('ready');
    const run = (el: HTMLElement | Element, kf: Keyframe[], ms: number, delay = 0) => el.animate(kf, { duration: ms, delay, easing: E, fill: 'both' }).finished;

    // 1. the slash is drawn
    await run(bar, [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }], 650);
    if (done) return;
    // 2. < and > come out of its sides: </>
    await Promise.all([
      run(a1, [{ opacity: 0, transform: big.a1c }, { opacity: 1, transform: big.a1o }], 520),
      run(a2, [{ opacity: 0, transform: big.a2c }, { opacity: 1, transform: big.a2o }], 520),
    ]);
    await sleep(380);
    if (done) return;
    // 3. in one move they shrink to the left and become  >>_
    const flat = 'translate(-50%, 0.42em) rotate(0deg)';
    await Promise.all([
      run(a1, [{ transform: big.a1o }, { transform: `${rest} scaleX(-1)` }], 820),
      run(a2, [{ transform: big.a2o }, { transform: rest }], 820),
      run(cur, [{ transform: big.c }, { transform: rest }], 820),
      run(bar, [{ width: '.09em', height: '1.1em', transform: 'translate(-50%, -50%) rotate(20deg)' }, { width: '.6em', height: '.09em', transform: flat }], 820),
    ]);
    bar.style.cssText = '';
    for (const x of [a1, a2, cur]) { x.getAnimations().forEach((an) => an.cancel()); x.style.transform = ''; }
    bar.getAnimations().forEach((an) => an.cancel());
    a1.style.opacity = a2.style.opacity = '1';
    // 4. typed letter by letter
    const type = async (el: HTMLElement, text: string) => { for (const ch of text) { if (done) return; el.textContent += ch; await sleep(55 + Math.random() * 45); } };
    await sleep(250);
    t1.textContent = ' ';
    await type(t1, 'whoami');
    if (done) return;
    await sleep(320);
    cur.style.opacity = '0';
    o.style.opacity = '1'; o.animate([{ opacity: 0 }, { opacity: 1 }], 160);
    await sleep(520);
    l3.style.opacity = '1';
    t3.textContent = ' ';
    await type(t3, 'mahdiyar --help');
    await sleep(520);
  };
  const start = async () => { try { await play(); } catch (e) {} end(); };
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

