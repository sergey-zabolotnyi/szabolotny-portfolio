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
          message: 'Kurz-Check\nWebsite: ' + f.website.value + '\n\n' + f.message.value,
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
