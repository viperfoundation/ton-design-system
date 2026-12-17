/* Showcase i18n: ?lang=en|ru|uk|es|pt-br. Keys are the English text; a missing key falls back to English.
   Each app adds its own strings with I18N.add({ru:{...}, uk:{...}, es:{...}, 'pt-br':{...}}).
   I18N.tr(root) translates text nodes and placeholder/title/aria-label/alt that match a key exactly. */
(() => {
  'use strict';
  const q = (new URLSearchParams(location.search).get('lang') || 'en').toLowerCase();
  const lang = q.startsWith('pt') ? 'pt-br' : ['ru', 'uk', 'es'].includes(q.slice(0, 2)) ? q.slice(0, 2) : 'en';
  const D = {};
  const t = s => D[s] || s;
  const tr = root => {
    if (lang === 'en') return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      const k = n.nodeValue.trim();
      if (D[k]) n.nodeValue = n.nodeValue.replace(k, D[k]);
    }
    root.querySelectorAll('[placeholder],[title],[aria-label],[alt]').forEach(e =>
      ['placeholder', 'title', 'aria-label', 'alt'].forEach(a => { const v = e.getAttribute(a); if (v && D[v]) e.setAttribute(a, D[v]); }));
    if (D[document.title]) document.title = D[document.title];
  };
  document.documentElement.lang = lang;
  window.I18N = {
    lang,
    locale: {en: 'en-US', ru: 'ru-RU', uk: 'uk-UA', es: 'es-MX', 'pt-br': 'pt-BR'}[lang], // es-MX, pt-BR: as the site's /es/ and /pt-br/
    q: lang === 'en' ? '' : '&lang=' + lang, // to append to a child frame's URL that already has a ?query
    add: dicts => Object.assign(D, dicts[lang] || {}),
    t, tr,
    // plural: forms = {one, few, many, other} with {n}; falls back to other
    p: (forms, n) => (forms[new Intl.PluralRules(I18N.locale).select(n)] || forms.other).replace('{n}', n)
  };
})();
