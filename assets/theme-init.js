(() => {
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  function preference() {
    try {
      const saved = localStorage.getItem('aderion-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (_) {}
    return media.matches ? 'dark' : 'light';
  }
  function apply() {
    const theme = preference();
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    document.dispatchEvent(new CustomEvent('aderion-theme-change', { detail: theme }));
  }
  apply();
  media.addEventListener('change', apply);
  window.addEventListener('storage', (event) => {
    if (event.key === 'aderion-theme' || event.key === null) apply();
  });
})();
