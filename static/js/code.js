// Code blocks: a language label (via data-lang on <pre>, drawn by CSS) and a Copy button.
// Zola 0.22 puts the language in data-lang on <code>; older versions use a language-* class.
(function () {
  'use strict';

  var icons = {
    copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>'
  };
  var plain = { plain: 1, text: 1, txt: 1 };
  var shell = { sh: 1, bash: 1, zsh: 1, shellscript: 1, shellsession: 1, console: 1 };

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(function () { return true; }, fallback);
    return Promise.resolve(fallback());
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.cssText = 'position:fixed;left:-9999px';
      document.body.appendChild(ta); ta.select();
      try { return document.execCommand('copy'); } catch (e) { return false; } finally { document.body.removeChild(ta); }
    }
  }

  function init() {
    document.querySelectorAll('pre > code').forEach(function (code) {
      var pre = code.parentElement;
      if (pre.querySelector('.copy-button')) return;

      var cls = Array.prototype.find.call(code.classList, function (c) { return c.indexOf('language-') === 0; });
      var lang = (cls ? cls.slice(9) : code.dataset.lang || pre.dataset.lang || '').toLowerCase();
      if (shell[lang]) lang = 'shell';
      if (lang && !plain[lang]) pre.setAttribute('data-lang', lang); else pre.removeAttribute('data-lang');

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-button';
      btn.setAttribute('aria-label', 'Copy code');
      btn.innerHTML = icons.copy + '<span>Copy</span>';
      pre.appendChild(btn);

      btn.addEventListener('click', function () {
        copy(code.textContent).then(function (ok) {
          if (!ok) return;
          btn.classList.add('copied');
          btn.innerHTML = icons.check + '<span>Copied</span>';
          setTimeout(function () { btn.classList.remove('copied'); btn.innerHTML = icons.copy + '<span>Copy</span>'; }, 2000);
        });
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
