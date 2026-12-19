/* Pantalla de carga de Pick Up Coffee — se muestra una vez por visita.
   Para verla siempre: borra la línea marcada "UNA VEZ POR VISITA". Para probarla: agrega ?splash=1 a la URL. */
(function () {
  var force = /[?&]splash=1/.test(location.search);
  try { if (!force && sessionStorage.getItem('puc_splash')) return; sessionStorage.setItem('puc_splash', '1'); } catch (e) {} /* UNA VEZ POR VISITA */

  var FRASES = [
    'Moliendo tus ganas de un buen día…',
    'Tu momento favorito se está sirviendo…',
    'Despertando a los granos, un segundito…',
    'Un shot de paciencia, una taza de felicidad.',
    'Calentando la leche y el corazón…',
    'Tu café ya casi está listo para recoger.',
    'Hoy huele a que algo bueno viene…',
    'Preparando tu pausa perfecta…'
  ];
  var frase = FRASES[Math.floor(Math.random() * FRASES.length)];
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MIN = reduce ? 500 : 2600, MAX = 5000, t0 = Date.now();

  var css = '#puc-splash{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:#ACC37F;color:#F6F7F2;font-family:Poppins,system-ui,-apple-system,"Segoe UI",sans-serif;text-align:center;padding:24px;transition:opacity .6s ease,visibility .6s ease}' +
    '#puc-splash.out{opacity:0;visibility:hidden}' +
    '#puc-splash svg{width:132px;height:132px;overflow:visible}' +
    '#puc-splash .cup{fill:none;stroke:#F6F7F2;stroke-width:4.5;stroke-linecap:round;stroke-linejoin:round}' +
    '#puc-splash .brew{fill:#5B3A29;transform:translateY(48px);animation:puc-fill 1.9s cubic-bezier(.45,.05,.3,1) .25s forwards}' +
    '#puc-splash .steam{fill:none;stroke:#F6F7F2;stroke-width:4;stroke-linecap:round;opacity:0;animation:puc-steam 1.8s ease-in-out infinite}' +
    '#puc-splash .s2{animation-delay:.35s}#puc-splash .s3{animation-delay:.7s}' +
    '#puc-splash .brand{margin:14px 0 0;font-size:clamp(2rem,8vw,3rem);font-weight:700;letter-spacing:.28em;padding-left:.28em;line-height:1}' +
    '#puc-splash .brand span{display:inline-block;opacity:0;transform:translateY(10px);animation:puc-pop .5s ease forwards}' +
    '#puc-splash .phrase{margin:10px 0 0;font-size:clamp(.9rem,3.4vw,1.05rem);font-weight:400;opacity:0;animation:puc-pop .7s ease 1s forwards;max-width:340px;line-height:1.5}' +
    '@keyframes puc-fill{to{transform:translateY(0)}}' +
    '@keyframes puc-steam{0%{opacity:0;transform:translateY(8px)}40%{opacity:.9}100%{opacity:0;transform:translateY(-10px)}}' +
    '@keyframes puc-pop{to{opacity:1;transform:none}}' +
    '@media (prefers-reduced-motion:reduce){#puc-splash .brew{animation:none;transform:none}#puc-splash .steam{animation:none;opacity:.7}#puc-splash .brand span,#puc-splash .phrase{animation:none;opacity:1;transform:none}#puc-splash{transition-duration:.01s}}';

  var letras = 'PICK UP'.split('').map(function (c, i) {
    return c === ' ' ? '<span style="width:.45em"></span>' : '<span style="animation-delay:' + (0.15 + i * 0.08) + 's">' + c + '</span>';
  }).join('');

  var el = document.createElement('div');
  el.id = 'puc-splash'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); el.setAttribute('aria-label', 'Cargando Pick Up Coffee');
  el.innerHTML = '<style>' + css + '</style>' +
    '<svg viewBox="0 0 120 120" aria-hidden="true"><defs><clipPath id="puc-cupclip"><path d="M27 50h58v22a24 24 0 0 1-24 24H51a24 24 0 0 1-24-24z"/></clipPath></defs>' +
    '<path class="steam s1" d="M44 38c-5-5 5-9 0-15"/><path class="steam s2" d="M56 38c-5-5 5-9 0-15"/><path class="steam s3" d="M68 38c-5-5 5-9 0-15"/>' +
    '<g clip-path="url(#puc-cupclip)"><rect class="brew" x="20" y="52" width="72" height="50"/></g>' +
    '<path class="cup" d="M27 50h58v22a24 24 0 0 1-24 24H51a24 24 0 0 1-24-24z"/><path class="cup" d="M85 57h5a10 10 0 0 1 0 20h-7"/><path class="cup" d="M20 104h72"/></svg>' +
    '<div class="brand" aria-hidden="true">' + letras + '</div><p class="phrase">' + frase + '</p>';

  var root = document.documentElement;
  root.appendChild(el);
  var prevOverflow = root.style.overflow; root.style.overflow = 'hidden';

  var done = false;
  function hide() {
    if (done) return; done = true;
    el.classList.add('out'); root.style.overflow = prevOverflow;
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 800);
  }
  function ready() { setTimeout(hide, Math.max(0, MIN - (Date.now() - t0))); }
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
  setTimeout(hide, MAX); /* por si algo tarda de más */
})();
