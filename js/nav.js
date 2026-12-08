// Hamburger toggle + close language dropdown on outside click / Escape.
(() => {
  const head = document.querySelector('header');
  const btn = head && head.querySelector('.burger');
  if (btn) {
    btn.addEventListener('click', () => {
      const open = head.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    head.querySelectorAll('#sitenav a').forEach((a) => a.addEventListener('click', () => {
      head.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }));
  }
  const dd = document.querySelector('.langdd');
  // Remember an explicit language choice, so the stored-language redirect on "/" follows it (German included).
  document.querySelectorAll('.langmenu a[data-lang]').forEach((a) => a.addEventListener('click', () => {
    try { localStorage.setItem('lang', a.dataset.lang); } catch (e) {}
  }));
  if (dd) {
    document.addEventListener('click', (e) => { if (dd.open && !dd.contains(e.target)) dd.open = false; });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (dd.open) { dd.open = false; dd.querySelector('summary').focus(); }
      if (head && head.classList.contains('open')) { head.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
    });
  }
})();
