(function () {
  var root = document.documentElement;
  var langBtn = document.getElementById('lang');
  var themeBtn = document.getElementById('theme');
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function applyLang(l) {
    root.lang = l;
    langBtn.textContent = l === 'ko' ? 'English' : '한국어';
  }
  var params = new URLSearchParams(location.search);
  applyLang(params.get('lang') || get('lang') || 'en');
  langBtn.addEventListener('click', function () {
    var next = root.lang === 'ko' ? 'en' : 'ko';
    applyLang(next); set('lang', next);
  });

  var savedTheme = get('theme');
  if (savedTheme) root.dataset.theme = savedTheme;
  themeBtn.addEventListener('click', function () {
    var dark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    set('theme', root.dataset.theme);
  });
})();
