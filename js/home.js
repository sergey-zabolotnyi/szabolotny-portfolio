// Language choice, quick-check form and e-mail link on the home page.
(function () {
  // Remember an explicit choice, so the stored-language redirect on "/" does not override it.
  document.querySelectorAll('.lang a').forEach(function (a) {
    a.addEventListener('click', function () {
      try { localStorage.setItem('lang', a.textContent.trim().toLowerCase()); } catch (e) {}
    });
  });
  var link = document.getElementById('mail');
  if (link) {
    var a = ['kontakt', 'zabolotny.de'].join('@');
    link.href = 'mailto:' + a;
    link.textContent = a;
  }
  var form = document.getElementById('checkForm');
  if (!form) return;
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var btn = form.querySelector('button');
    var status = document.getElementById('formStatus');
    var f = form.elements;
    btn.disabled = true;
    status.textContent = form.dataset.sending;
    try {
      var res = await fetch('https://api.zabolotny.de/kontakt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: f.name.value,
          email: f.email.value,
          message: (form.dataset.kind || 'Kurz-Check') + '\nWebsite: ' + f.website.value + '\n\n' + f.message.value,
          lang: form.dataset.lang
        })
      });
      var data = await res.json();
      if (!data.ok) throw new Error(data.detail || res.status);
      form.reset();
      status.textContent = form.dataset.ok;
    } catch (err) {
      console.error(err);
      status.textContent = form.dataset.fail;
    }
    btn.disabled = false;
  });
})();

// Mobiler Kurz-Check-Knopf: erst zeigen, wenn die Knöpfe im Hero aus dem Bild sind, und ausblenden, solange das Formular sichtbar ist.
(function () {
  var b = document.querySelector('.mcta'), f = document.getElementById('check'), h = document.querySelector('.hero .btns');
  if (!b || !f || !('IntersectionObserver' in window)) return;
  var seen = {};
  b.hidden = true;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { seen[e.target === f ? 'f' : 'h'] = e.isIntersecting; });
    b.hidden = !!(seen.f || seen.h);
  });
  io.observe(f); if (h) io.observe(h);
})();

// Röntgenblick: Lupe folgt der Maus, Tippen setzt sie, Knöpfe springen zu einem Bereich.
(function () {
  var box = document.querySelector('[data-xray]');
  if (!box) return;
  var zones = [].map.call(box.querySelectorAll('.z'), function (el) {
    var s = el.style, x = parseFloat(s.left), y = parseFloat(s.top), w = parseFloat(s.width), h = parseFloat(s.height);
    return { id: el.dataset.z, x: x, y: y, w: w, h: h, cx: x + w / 2, cy: y + h / 2 };
  });
  var chips = document.querySelectorAll('[data-go]'), infos = document.querySelectorAll('[data-info]');
  var current = 'preise', touched = false;
  function show(id) {
    if (id === current) return;
    current = id;
    chips.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.go === id)); });
    infos.forEach(function (d) { d.classList.toggle('off', d.dataset.info !== id); });
  }
  function move(x, y) { box.style.setProperty('--x', x + '%'); box.style.setProperty('--y', y + '%'); }
  function go(id) { var z = zones.filter(function (z) { return z.id === id; })[0]; if (z) { move(z.cx, z.cy); show(id); } }
  function at(x, y) {
    var best = null, d = Infinity;
    zones.forEach(function (z) {
      var dx = Math.max(z.x - x, 0, x - z.x - z.w), dy = Math.max(z.y - y, 0, y - z.y - z.h), dist = dx * dx + dy * dy * 0.285;
      if (dist < d || (dist === d && best && z.w * z.h < best.w * best.h)) { d = dist; best = z; }
    });
    return best;
  }
  function pct(e) { var r = box.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; }
  box.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    touched = true; box.classList.add('live');
    var p = pct(e); move(p[0], p[1]); show(at(p[0], p[1]).id);
  });
  box.addEventListener('pointerleave', function () { box.classList.remove('live'); go(current); });
  box.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'touch') return;
    touched = true; var p = pct(e); move(p[0], p[1]); show(at(p[0], p[1]).id);
  });
  chips.forEach(function (b) { b.addEventListener('click', function () { touched = true; box.classList.remove('live'); go(b.dataset.go); }); });
  // Einmaliger Rundgang beim ersten Sichtkontakt (nicht bei reduzierter Bewegung, nicht nach eigener Bedienung).
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var io = new IntersectionObserver(function (es) {
    if (!es[0].isIntersecting) return;
    io.disconnect();
    ['firma', 'leistungen', 'preise'].forEach(function (id, i) {
      setTimeout(function () { if (!touched) go(id); }, 350 + i * 1100);
    });
  }, { threshold: 0.6 });
  io.observe(box);
})();
