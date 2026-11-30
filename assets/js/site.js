/* Wright Pérez Abogados — comportamiento del sitio (sin dependencias). */
(function () {
  'use strict';

  var EMAIL = 'info@wrightperez.com';
  var root = document.documentElement;

  /* ── Idioma ───────────────────────────────────────────────
     El español está en el HTML (lo que indexan los buscadores).
     El inglés viaja en atributos data-en* y se aplica al cambiar. */
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } }
  };
  var lang = store.get('wp-lang') === 'en' ? 'en' : 'es';

  function swap(el, attrEn, getter, setter) {
    var key = '__es_' + attrEn;
    if (el[key] === undefined) el[key] = getter(el);
    var next = lang === 'en' ? el.getAttribute(attrEn) : el[key];
    if (next != null && getter(el) !== next) setter(el, next);
  }

  function applyLang() {
    document.querySelectorAll('[data-en]').forEach(function (el) {
      swap(el, 'data-en', function (e) { return e.textContent; }, function (e, v) { e.textContent = v; });
    });
    document.querySelectorAll('[data-en-ph]').forEach(function (el) {
      swap(el, 'data-en-ph', function (e) { return e.getAttribute('placeholder'); }, function (e, v) { e.setAttribute('placeholder', v); });
    });
    document.querySelectorAll('[data-en-label]').forEach(function (el) {
      swap(el, 'data-en-label', function (e) { return e.getAttribute('aria-label'); }, function (e, v) { e.setAttribute('aria-label', v); });
    });
    document.querySelectorAll('[data-en-alt]').forEach(function (el) {
      swap(el, 'data-en-alt', function (e) { return e.getAttribute('alt'); }, function (e, v) { e.setAttribute('alt', v); });
    });
    var t = root.getAttribute('data-title-en');
    if (t) {
      if (root.__esTitle === undefined) root.__esTitle = document.title;
      document.title = lang === 'en' ? t : root.__esTitle;
    }
    root.lang = lang === 'en' ? 'en' : 'es-EC';
    document.querySelectorAll('[data-lang-toggle]').forEach(function (b) {
      b.textContent = lang === 'en' ? 'ES' : 'EN';
      b.setAttribute('aria-label', lang === 'en' ? 'Ver en español' : 'View in English');
      b.setAttribute('lang', lang === 'en' ? 'es' : 'en');
    });
    updateVerdict();
  }

  document.querySelectorAll('[data-lang-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      lang = lang === 'en' ? 'es' : 'en';
      store.set('wp-lang', lang);
      applyLang();
    });
  });

  /* ── Menú móvil ─────────────────────────────────────────── */
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    var setOpen = function (open) {
      menu.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    toggle.addEventListener('click', function () { setOpen(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { setOpen(false); toggle.focus(); }
    });
  }

  /* ── Auditoría de cláusula (página de Arbitraje) ─────────── */
  var checks = Array.prototype.slice.call(document.querySelectorAll('.chk[aria-pressed]'));
  var verdict = document.getElementById('veredicto');
  function updateVerdict() {
    if (!verdict || !checks.length) return;
    var total = checks.length;
    var done = checks.filter(function (c) { return c.getAttribute('aria-pressed') === 'true'; }).length;
    var open = total - done;
    var en = lang === 'en';
    var msg;
    if (done === 0) {
      msg = en
        ? 'Six points open. Every one of them is an argument available to the other side before the merits.'
        : 'Seis puntos abiertos. Cada uno es un argumento disponible para la contraparte antes del fondo.';
    } else if (open === 0) {
      msg = en
        ? 'The six points are settled. Nothing here is left for the jurisdiction hearing to decide.'
        : 'Los seis puntos están resueltos. Nada de esto queda para la audiencia de competencia.';
    } else if (open === 1) {
      msg = en
        ? 'One of the six points is still open — that is where the jurisdiction hearing will go.'
        : 'Queda un punto abierto de los seis: hacia ahí irá la audiencia de competencia.';
    } else {
      msg = en
        ? open + ' of the six points are still open — that is where the jurisdiction hearing will go.'
        : 'Quedan ' + open + ' de los seis puntos abiertos: hacia ahí irá la audiencia de competencia.';
    }
    verdict.textContent = msg;
  }
  checks.forEach(function (c) {
    c.addEventListener('click', function () {
      c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      updateVerdict();
    });
  });

  /* ── Formulario de contacto ─────────────────────────────────
     Sin servidor: arma un correo en el programa del visitante.
     Para recibirlo sin abrir el correo, ver LEEME (Formspree u otro). */
  var form = document.getElementById('form-contacto');
  if (form && !form.hasAttribute('data-endpoint')) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.querySelector('.form-status');
      var invalid = null;
      form.querySelectorAll('[required]').forEach(function (f) {
        var ok = f.type === 'checkbox' ? f.checked : f.checkValidity();
        f.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !invalid) invalid = f;
      });
      if (invalid) {
        status.textContent = lang === 'en'
          ? 'Please complete the required fields.'
          : 'Por favor complete los campos obligatorios.';
        invalid.focus();
        return;
      }
      var v = function (n) { var f = form.elements[n]; return f ? f.value.trim() : ''; };
      var subject = 'Consulta web — ' + (v('materia') || 'General') + ' — ' + v('nombre');
      var body = [
        'Nombre: ' + v('nombre'),
        'Correo: ' + v('correo'),
        v('telefono') ? 'Teléfono: ' + v('telefono') : '',
        'Materia: ' + (v('materia') || '—'),
        '',
        v('mensaje')
      ].filter(function (x, i) { return x !== '' || i === 4; }).join('\n');
      window.location.href = 'mailto:' + EMAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      status.textContent = lang === 'en'
        ? 'Your email app should open with the message ready. If it does not, write to ' + EMAIL + '.'
        : 'Se abrirá su programa de correo con el mensaje listo. Si no se abre, escríbanos a ' + EMAIL + '.';
    });
  }

  /* ── Año del pie ───────────────────────────────────────── */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  applyLang();
})();
