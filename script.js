(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem('blog-theme') || 'auto';

  function applyTheme(mode) {
    root.setAttribute('data-theme', mode);
    localStorage.setItem('blog-theme', mode);
    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.setTheme === mode);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.setTheme));
    });
    applyTheme(saved);
  });

  applyTheme(saved);
})();
