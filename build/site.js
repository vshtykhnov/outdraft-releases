// What every page of outdraft.org shares: the release it describes, URLs, the look, the header and footer, and the
// analytics. The home page (generate.js), the how-to pages (how-to.js) and the patch page (patch.js) build on it.
const { COMMUNITY_URL, COMMUNITY_SVG } = require('./community');

const DOMAIN = 'https://outdraft.org';
const LANGS = ['en', 'ru', 'uk'];
const LOCALE = { en: 'en_US', ru: 'ru_RU', uk: 'uk_UA' };
// The release the site shows: change these with each release that changes what the site says.
const VERSION = '0.10.0';
const RELEASED = '2026-12-04';
const PATCH = '7.42';
const RELEASES = 'https://github.com/vshtykhnov/outdraft-releases/releases';
const WINDOWS_DOWNLOAD = `${RELEASES}/latest/download/Outdraft-windows-x86_64.exe`;
const LINUX_DOWNLOAD = `${RELEASES}/latest/download/Outdraft-linux-x86_64.AppImage`;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
// English lives at "/", the others under /<lang>/.
const url = (lang, slug) => (!slug && lang === 'en') ? `${DOMAIN}/` : `${DOMAIN}/${lang}/${slug ? slug + '/' : ''}`;
const homeHref = lang => lang === 'en' ? '/' : `/${lang}/`;
const localDate = (lang, iso) => lang === 'en'
  ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
  : iso.split('-').reverse().join('.');

// The app's own mark: Radiant and Dire halves of one ring.
const LOGO = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#141a19"/><g fill="none" stroke-width="7"><circle cx="32" cy="32" r="17" stroke="#5DCAA5" stroke-dasharray="48 59" transform="rotate(-90 32 32)"/><circle cx="32" cy="32" r="17" stroke="#E24B4A" stroke-dasharray="48 59" transform="rotate(90 32 32)"/></g></svg>';
// Koma, the app's coach: a black cat's ears and eyes (client/ui/src/components/CoachIcon.tsx).
const KOMA = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11 3.5 4 9 8M20 11l.5-7L15 8"/><circle cx="9" cy="14.5" r="1.5" fill="currentColor" stroke="none"/><circle cx="15" cy="14.5" r="1.5" fill="currentColor" stroke="none"/></svg>';

const UI = {
  en: { home: 'Home', howTo: 'How to use', patch: `Patch ${PATCH}`, faq: 'FAQ', foot: '© 2026 Outdraft · Not affiliated with Valve',
        releases: 'Release notes', download: 'Download for Windows', langNote: 'This page is also in', updated: 'Updated' },
  ru: { home: 'Главная', howTo: 'Инструкция', patch: `Патч ${PATCH}`, faq: 'Вопросы', foot: '© 2026 Outdraft · Не связан с Valve',
        releases: 'Что нового', download: 'Скачать для Windows', langNote: 'Эта страница есть на', updated: 'Обновлено' },
  uk: { home: 'Головна', howTo: 'Інструкція', patch: `Патч ${PATCH}`, faq: 'Питання', foot: '© 2026 Outdraft · Не пов’язаний із Valve',
        releases: 'Що нового', download: 'Завантажити для Windows', langNote: 'Ця сторінка є', updated: 'Оновлено' },
};
// The language offer at the top, in the visitor's own language.
const OFFER = { ru: ['Есть версия на русском', 'Открыть'], uk: ['Є версія українською', 'Відкрити'], en: ['This page is in English', 'Open'] };

// Colours from the app's control window (client/ui/src/components/ControlCenter.module.css): its dark green panels and
// lime accent; the ring's Radiant teal and Dire red for win chance.
const CSS = `
    @font-face { font-family: 'Inter'; src: url('/fonts/inter-var.woff2') format('woff2'); font-weight: 100 900; font-style: normal; font-display: swap; }
    :root { --bg: #0b0f0e; --panel: #121817; --card: #161d1c; --line: #243030; --text: #e7ece8; --muted: #a3aea7; --faint: #7d8a83;
            --accent: #b4e59a; --on-accent: #16210f; --r: #5DCAA5; --d: #E24B4A; --warn: #e2bf82; }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { margin: 0; background: var(--bg); color: var(--text); font: 16px/1.6 Inter, system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
    a { color: inherit; }
    img { max-width: 100%; }
    .wrap { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
    .top { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 18px 0; }
    .brand { display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 18px; text-decoration: none; letter-spacing: -.2px; }
    .brand svg { width: 30px; height: 30px; }
    .right { display: flex; align-items: center; gap: 20px; }
    .links { display: flex; gap: 20px; font-size: 14px; color: var(--muted); }
    .links a { text-decoration: none; } .links a:hover, .links a[aria-current] { color: var(--text); }
    .lang { display: flex; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
    .lang a { color: var(--muted); font: 600 13px Inter, sans-serif; padding: 6px 10px; text-decoration: none; }
    .lang a:hover { color: var(--text); } .lang a[aria-current="page"] { background: #1d2726; color: var(--text); }
    .community-top { display: inline-flex; align-items: center; color: var(--muted); } .community-top:hover { color: #8c96ff; }
    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; padding: 14px 24px; border-radius: 10px; border: 0;
           background: var(--accent); color: var(--on-accent); font: 700 16px Inter, sans-serif; text-decoration: none; cursor: pointer;
           box-shadow: 0 6px 24px -8px rgba(180,229,154,.55); transition: filter .15s, transform .15s; }
    .btn:hover { filter: brightness(1.06); transform: translateY(-1px); }
    .btn svg { width: 18px; height: 18px; }
    .btn.ghost { background: none; box-shadow: none; color: var(--text); border: 1px solid var(--line); font-weight: 600; }
    .btn.ghost:hover { border-color: var(--accent); color: var(--accent); filter: none; }
    .tag { display: inline-block; font-size: 13px; color: var(--accent); border: 1px solid #34452c; background: #141d12; padding: 4px 11px; border-radius: 999px; }
    .crumbs { font-size: 13px; color: var(--muted); margin: 8px 0 24px; } .crumbs a { text-decoration: none; } .crumbs a:hover { color: var(--text); }
    .crumbs span { margin: 0 8px; opacity: .5; }
    .ahead { padding: 20px 0 40px; border-bottom: 1px solid #172020; background: radial-gradient(60% 120% at 0% 0%, #142318 0%, transparent 60%); }
    .ahead h1 { font-size: 44px; line-height: 1.08; margin: 16px 0 16px; letter-spacing: -1.3px; font-weight: 800; max-width: 18em; }
    .ahead h1 .r { color: var(--accent); }
    .ahead .lead { color: #c9d2cc; font-size: 19px; margin: 0 0 20px; max-width: 40em; }
    .meta { font-size: 13px; color: var(--muted); display: flex; gap: 18px; flex-wrap: wrap; }
    section.blk { padding: 44px 0; border-top: 1px solid #172020; }
    section.blk h2 { font-size: 26px; margin: 0 0 20px; letter-spacing: -.5px; }
    details { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 16px 20px; margin-bottom: 10px; }
    summary { cursor: pointer; font-weight: 700; list-style: none; } summary::-webkit-details-marker { display: none; }
    summary::after { content: "+"; float: right; color: var(--muted); font-weight: 400; font-size: 20px; line-height: 1.2; } details[open] summary::after { content: "–"; }
    details p { color: var(--muted); margin: 10px 0 0; } details a { color: var(--accent); }
    .offer { display: none; align-items: center; justify-content: center; gap: 12px; padding: 8px 16px; font-size: 14px; background: #141d12;
             border-bottom: 1px solid #34452c; color: var(--text); }
    .offer.is-on { display: flex; } .offer a { color: var(--accent); font-weight: 700; text-decoration: none; }
    .offer button { background: none; border: 0; color: var(--muted); font-size: 18px; cursor: pointer; padding: 0 4px; }
    footer { padding: 32px 0 48px; border-top: 1px solid #172020; color: var(--muted); font-size: 14px; display: flex; justify-content: space-between;
             flex-wrap: wrap; gap: 12px; }
    footer .links { display: flex; flex-wrap: wrap; row-gap: 8px; }
    @media (max-width: 820px) {
      .wrap { padding: 0 16px; } .ahead h1 { font-size: 31px; letter-spacing: -.8px; } .ahead .lead { font-size: 17px; }
      .top .links { display: none; } footer { flex-direction: column; } .btn { width: 100%; }
      section.blk { padding: 34px 0; }
    }`;

const POSTHOG_INIT = `  <script>
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister identify alias set_config reset opt_in_capturing opt_out_capturing has_opted_out_capturing get_distinct_id get_property".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
    posthog.init("phc_tXqHeZPMF6h8Ls2ETXPWwyt8392FjHPi3TkW8wiMrmcf", {api_host: "https://eu.i.posthog.com", persistence: "localStorage", person_profiles: "never"});
  </script>`;

function head(lang, { title, description, slug, ogType = 'website', jsonld = [], css = '' }) {
  const alts = LANGS.map(l => `  <link rel="alternate" hreflang="${l}" href="${url(l, slug)}">`).join('\n');
  const altLoc = LANGS.filter(l => l !== lang).map(l => `  <meta property="og:locale:alternate" content="${LOCALE[l]}">`).join('\n');
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b0f0e">
  <title>${esc(title)}</title>
  <link rel="canonical" href="${url(lang, slug)}">
  <meta name="description" content="${esc(description)}">
${alts}
  <link rel="alternate" hreflang="x-default" href="${url('en', slug)}">
  <link rel="icon" type="image/x-icon" href="/favicon.ico">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="Outdraft">
  <meta property="og:url" content="${url(lang, slug)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${DOMAIN}/media/og-image.png?v=3">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:locale" content="${LOCALE[lang]}">
${altLoc}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${DOMAIN}/media/og-image.png?v=3">
${jsonld.map(j => `  <script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
  <link rel="preload" href="/fonts/inter-var.woff2" as="font" type="font/woff2" crossorigin>
  <style>${CSS}${css}
  </style>
${POSTHOG_INIT}
</head>
<body>`;
}

// `current`: which header link is this page ("how-to", "patch"); the home page passes none.
function header(lang, slug, current) {
  const u = UI[lang];
  const sw = LANGS.map(l => `<a href="${l === 'en' && !slug ? '/' : `/${l}/${slug ? slug + '/' : ''}`}" hreflang="${l}"${l === lang ? ' aria-current="page"' : ''}>${l === 'uk' ? 'UA' : l.toUpperCase()}</a>`).join('');
  const mark = name => current === name ? ' aria-current="page"' : '';
  const offers = LANGS.filter(l => l !== lang).map(l => `<a href="${l === 'en' && !slug ? '/' : `/${l}/${slug ? slug + '/' : ''}`}" data-offer="${l}" hidden>${OFFER[l][1]} →</a>`).join('');
  return `<div class="offer" data-page-lang="${lang}"><span data-offer-text></span>${offers}<button type="button" aria-label="Close">×</button></div>
<div class="wrap">
  <header class="top">
    <a class="brand" href="${homeHref(lang)}">${LOGO}Outdraft</a>
    <div class="right">
      <nav class="links"><a href="/${lang}/how-to-use/windows/"${mark('how-to')}>${u.howTo}</a><a href="/${lang}/patch-7-42/"${mark('patch')}>${u.patch}</a><a href="${homeHref(lang)}#faq">${u.faq}</a></nav>
      <a class="community-top" href="${COMMUNITY_URL}" target="_blank" rel="noopener" aria-label="Discord" title="Discord" data-track="discord-header">${COMMUNITY_SVG}</a>
      <nav class="lang" role="group" aria-label="Language">${sw}</nav>
    </div>
  </header>
</div>`;
}

// Events: download_clicked {platform, place, lang}, section_viewed {section, lang}, faq_opened {question, lang},
// community_clicked {place, lang}, mobile_cta {action, lang}, lang_offer {action, to}. Pages mark what they want counted
// with data-section, data-place, data-question and data-track.
const TRACKING = `<script>
(() => {
  const lang = document.documentElement.lang;
  const send = (event, props) => { try { posthog.capture(event, Object.assign({ lang }, props)); } catch (e) {} };
  document.querySelectorAll('.download-btn').forEach(a => a.addEventListener('click', () =>
    send('download_clicked', { platform: a.dataset.platform, place: a.dataset.place || 'page' })));
  document.querySelectorAll('[data-track]').forEach(a => a.addEventListener('click', () =>
    send('community_clicked', { place: a.dataset.track })));
  document.querySelectorAll('details[data-question]').forEach(d => d.addEventListener('toggle', () => {
    if (d.open) send('faq_opened', { question: d.dataset.question });
  }));
  const seen = new Set();
  if ('IntersectionObserver' in window) {
    const watch = new IntersectionObserver(entries => entries.forEach(e => {
      const name = e.target.dataset.section;
      if (e.isIntersecting && !seen.has(name)) { seen.add(name); send('section_viewed', { section: name }); watch.unobserve(e.target); }
    }), { threshold: .4 });
    document.querySelectorAll('[data-section]').forEach(s => watch.observe(s));
  }
  // The page in the visitor's own language, offered once, if there is one.
  const bar = document.querySelector('.offer');
  const want = (navigator.language || '').toLowerCase().slice(0, 2);
  const to = { ru: 'ru', uk: 'uk', be: 'ru', kk: 'ru' }[want] || (lang !== 'en' && !['ru', 'uk'].includes(want) ? 'en' : null);
  let dismissed = false;
  try { dismissed = localStorage.getItem('od-lang-offer') === '1'; } catch (e) {}
  const link = bar && to && to !== lang && bar.querySelector('[data-offer="' + to + '"]');
  if (link && !dismissed) {
    bar.querySelector('[data-offer-text]').textContent = ${JSON.stringify(Object.fromEntries(Object.entries(OFFER).map(([l, v]) => [l, v[0]])))}[to];
    link.hidden = false;
    bar.classList.add('is-on');
    send('lang_offer', { action: 'shown', to });
    link.addEventListener('click', () => send('lang_offer', { action: 'accepted', to }));
    bar.querySelector('button').addEventListener('click', () => {
      bar.classList.remove('is-on');
      try { localStorage.setItem('od-lang-offer', '1'); } catch (e) {}
      send('lang_offer', { action: 'dismissed', to });
    });
  }
})();
</script>`;

function footer(lang, extraScript = '') {
  const u = UI[lang];
  return `<div class="wrap">
  <footer><span>${u.foot}</span>
    <nav class="links"><a href="/${lang}/how-to-use/windows/">${u.howTo}</a><a href="/${lang}/patch-7-42/">${u.patch}</a><a href="${COMMUNITY_URL}" target="_blank" rel="noopener" data-track="discord-footer">Discord</a><a href="${RELEASES}">${u.releases}</a></nav>
  </footer>
</div>
${TRACKING}${extraScript}
</body>
</html>`;
}

function breadcrumbList(crumbs) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item })) };
}

// One <url> of the sitemap, with every language version beside it.
function sitemapEntry(lang, slug, lastmod) {
  return `  <url>\n    <loc>${url(lang, slug)}</loc>\n    <lastmod>${lastmod}</lastmod>\n` +
    LANGS.map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(l, slug)}"/>\n`).join('') +
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${url('en', slug)}"/>\n  </url>`;
}

module.exports = { DOMAIN, LANGS, LOCALE, VERSION, RELEASED, PATCH, RELEASES, WINDOWS_DOWNLOAD, LINUX_DOWNLOAD, COMMUNITY_URL, COMMUNITY_SVG,
  LOGO, KOMA, UI, esc, strip, url, homeHref, localDate, head, header, footer, breadcrumbList, sitemapEntry };
