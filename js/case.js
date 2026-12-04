// Tabs, screenshot switch and mail-sorting demo of the case study. Progressive enhancement only.
(function () {
  var tour = document.querySelector('.tour');
  if (!tour) return;
  tour.classList.add('js');
  var bar = tour.querySelector('.tabs');
  var tabs = [].slice.call(bar.children);
  var steps = [].slice.call(tour.querySelectorAll('.step'));
  bar.hidden = false;
  bar.setAttribute('role', 'tablist');
  function show(i, focus) {
    tabs.forEach(function (t, n) {
      t.setAttribute('aria-selected', n === i);
      t.tabIndex = n === i ? 0 : -1;
      steps[n].hidden = n !== i;
    });
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.setAttribute('role', 'tab');
    steps[i].setAttribute('role', 'tabpanel');
    steps[i].setAttribute('aria-labelledby', t.id);
    t.addEventListener('click', function () { show(i); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); show((i + d + tabs.length) % tabs.length, true); }
    });
  });
  tour.querySelectorAll('.next').forEach(function (b, i) {
    b.hidden = false;
    b.addEventListener('click', function () { show(i + 1, true); });
  });

  // several screenshots in one step: switch between them
  tour.querySelectorAll('.shots').forEach(function (box) {
    var figs = [].slice.call(box.querySelectorAll('figure'));
    if (figs.length < 2) return;
    var nav = document.createElement('div');
    nav.className = 'switch';
    figs.forEach(function (f, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = f.querySelector('figcaption').textContent;
      b.addEventListener('click', function () { pick(i); });
      nav.appendChild(b);
    });
    function pick(i) {
      figs.forEach(function (f, n) { f.hidden = n !== i; nav.children[n].setAttribute('aria-pressed', n === i); });
    }
    box.insertBefore(nav, box.firstChild);
    pick(0);
  });

  var out = tour.querySelector('.triage-out');
  var mails = tour.querySelectorAll('.mails button');
  mails.forEach(function (b) {
    b.addEventListener('click', function () {
      mails.forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
      var v = b.nextElementSibling;
      out.className = 'triage-out ' + (b.dataset.tg === '1' ? 'tg' : 'stay');
      out.innerHTML = v.innerHTML;
      out.hidden = false;
    });
  });
  if (mails[0]) mails[0].click();
  show(0);
})();
