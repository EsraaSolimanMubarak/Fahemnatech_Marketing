// Shared engine for 1-on-1 "chat → reveal" Reels. render(t) is a pure function of time.
// The piece defines window.REEL before loading this file:
//   { DUR, T: { chip, reveal, out, end, loop }, TYPING: [[in, out], ...],
//     chip(t, u) → shake px  (updates the status chip; u = 0→1 from T.chip to T.reveal), coverAt (s) }
// Chat items are .it elements inside #body with data-in / data-out (seconds, -1 = already there) and data-reveal.
(function () {
  const C = window.REEL;
  const $ = id => document.getElementById(id);
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const prog = (t, s, d) => clamp((t - s) / d);
  const eo = x => 1 - Math.pow(1 - x, 3);
  const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const back = x => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const win = (t, s, e, fi = .3, fo = .3) => Math.min(fi ? eo(prog(t, s, fi)) : (t >= s ? 1 : 0), 1 - prog(t, e - fo, fo));
  const set = (id, o, ty = 0, sc = 1) => { const e = $(id); if (!e) return; e.style.opacity = o; e.style.transform = `translateY(${ty}px) scale(${sc})`; };
  Object.assign(window, { prog, eo, eio, back, win });
  const T = C.T;

  let ITEMS = [], BODY_H = 0;
  function measure() {
    BODY_H = $('body').clientHeight;
    ITEMS = [...document.querySelectorAll('#body .it')].map(el => ({
      el, tin: +el.dataset.in, tout: el.dataset.out ? +el.dataset.out : null, reveal: !!el.dataset.reveal, h: el.offsetHeight + 18,
    }));
  }
  function chat(t) {
    let y = BODY_H - 22;
    for (let i = ITEMS.length - 1; i >= 0; i--) {
      const it = ITEMS[i];
      const pin = it.tin < 0 ? 1 : eo(prog(t, it.tin, it.reveal ? .4 : .28));
      const pout = it.tout != null ? eo(prog(t, it.tout, .2)) : 0;
      y -= it.h * pin * (1 - pout);
      const pop = it.tin < 0 ? 1 : back(prog(t, it.tin, it.reveal ? .55 : .38));
      const sc = (it.reveal ? .6 + .4 * pop : .82 + .18 * pop) * (1 - .3 * pout);
      it.el.style.opacity = (it.tin < 0 ? 1 : eo(prog(t, it.tin, .18))) * (1 - pout);
      it.el.style.transform = `translateY(${y}px) scale(${sc})`;
      it.el.querySelectorAll('.dots i').forEach((d, k) => d.style.opacity = .35 + .65 * Math.max(0, Math.sin(t * 9 - k * .9)));
      it.el.querySelectorAll('.blink').forEach((c, k) => c.style.opacity = .55 + .45 * Math.max(0, Math.sin(t * 6 - k * .7)));
    }
    $('status').textContent = C.TYPING.some(([a, b]) => t >= a && t < b) ? (C.typingLabel || 'بيكتب…') : 'متصل الآن';
  }

  function render(t) {
    $('glow').style.transform = `translate(${Math.sin(t * .35) * 60}px, ${Math.cos(t * .3) * 40}px)`;
    const looping = t >= T.loop;
    const loopIn = eo(prog(t, T.loop, .6));
    const tc = looping ? 0 : t;
    chat(tc);
    const shake = C.chip ? C.chip(tc, prog(tc, T.chip, T.reveal - T.chip)) || 0 : 0;

    set('cap1', looping ? loopIn : win(t, 0, T.chip + .05, 0, .3));
    const cc = $('chipStatus');
    cc.style.opacity = looping ? 0 : win(t, T.chip, T.reveal + .05, .3, .2);
    cc.style.transform = `translateX(${shake}px) scale(${.9 + .1 * back(prog(t, T.chip, .4))})`;
    const cf = $('chipFound');
    cf.style.opacity = looping ? 0 : win(t, T.reveal, T.out + .3, .25, .3);
    cf.style.transform = `scale(${.7 + .3 * back(prog(t, T.reveal, .45))})`;
    $('flash').style.opacity = looping || t < T.reveal ? 0 : Math.max(0, 1 - prog(t, T.reveal, .9));

    const out = eio(prog(t, T.out, .6));
    const ph = $('phone');
    ph.style.opacity = looping ? loopIn : 1 - out;
    ph.style.transform = looping ? `scale(${.94 + .06 * loopIn})` : `translateY(${out * 120}px) scale(${1 - .08 * out})`;
    ph.style.filter = out > 0 && !looping ? `blur(${out * 8}px)` : 'none';

    const endO = s => looping ? 1 - loopIn : win(t, s, C.DUR + 1, .4);
    set('mark', endO(T.end), 0, .7 + .3 * back(prog(t, T.end, .5)));
    set('name', endO(T.end + .6), (1 - eo(prog(t, T.end + .6, .45))) * 36, 1 + .04 * Math.sin(prog(t, T.end + .6, .4) * Math.PI));
    set('mean', endO(T.end + 1.2), (1 - eo(prog(t, T.end + 1.2, .4))) * 24);
    set('tease', endO(T.end + 2.4), (1 - eo(prog(t, T.end + 2.4, .45))) * 30, .9 + .1 * back(prog(t, T.end + 2.4, .45)));
    set('tease2', endO(T.end + 3.0));
  }
  function cover() {
    render(C.coverAt);
    ['cap1', 'chipStatus', 'chipFound'].forEach(id => $(id).style.opacity = 0);
    ['dim', 'cv1', 'cv2', 'cv3'].forEach(id => $(id).style.opacity = 1);
    $('phone').style.filter = 'blur(14px)';                    // keep the cover title readable
  }
  window.__ready = document.fonts.ready.then(() => { measure(); render(0); return true; });
  window.render = render; window.cover = cover; window.DUR = C.DUR;
})();
