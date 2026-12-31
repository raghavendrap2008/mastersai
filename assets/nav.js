// Inside another site's frame nothing here can be clicked (clickjacking).
if (window.top !== window.self) document.body.inert = true;
// Tapping the word "Services" opens its list (on a phone, the same as the arrow); it never jumps away.
document.querySelectorAll('.nav__item').forEach(item => {
  const link = item.querySelector(':scope > .nav__link');
  if (!link || !item.querySelector('.nav__menu')) return;
  link.addEventListener('click', e => {
    e.preventDefault(); e.stopPropagation();
    const btn = item.querySelector('.nav__expand');
    if (btn && getComputedStyle(btn).display !== 'none') btn.click(); else link.focus();
  });
});

// craft motions (magnetic buttons, glides, menus, place search...)
import('./craft.js?v=3');

// home banner: slides every 4.5 s, pauses on hover or focus, swipes on touch; dots jump to a slide
(() => {
  const b = document.querySelector('.banner'); if (!b) return;
  const track = b.querySelector('.banner__track'), slides = [...b.querySelectorAll('.banner__slide')], dots = [...b.querySelectorAll('.banner__dot')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, t;
  const go = n => {
    i = (n + slides.length) % slides.length;
    track.style.transform = `translateX(${-100 * i}%)`;
    slides.forEach((s, k) => { const on = k === i; s.classList.toggle('is-active', on); s.toggleAttribute('aria-hidden', !on); on ? s.removeAttribute('tabindex') : s.setAttribute('tabindex', '-1'); });
    dots.forEach((d, k) => d.setAttribute('aria-current', k === i ? 'true' : 'false'));
  };
  const play = () => { clearInterval(t); if (!still) t = setInterval(() => go(i + 1), 4500); };
  dots.forEach((d, k) => d.addEventListener('click', () => { go(k); play(); }));
  b.addEventListener('mouseenter', () => clearInterval(t)); b.addEventListener('mouseleave', play);
  b.addEventListener('focusin', () => clearInterval(t)); b.addEventListener('focusout', play);
  let x0 = null, y0 = 0;
  b.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; clearInterval(t); }, { passive: true });
  b.addEventListener('touchend', e => { if (x0 !== null) { const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(i + (dx < 0 ? 1 : -1)); x0 = null; } play(); });
  go(0); play();
})();
