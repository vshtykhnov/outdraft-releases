#!/usr/bin/env node
/**
 * Builds outdraft.org: the home page in each language (/, /ru/, /uk/, and /en/ the same as /), the how-to pages, the
 * patch page, the sitemap, robots.txt and the 404 page.
 * Usage: node build/generate.js [outDir]
 */
const fs = require('fs');
const path = require('path');
const S = require('./site');
const { EN, RU, UK } = require('./translations');
const howTo = require('./how-to');
const patch = require('./patch');

const DICTS = { en: EN, ru: RU, uk: UK };

const WINDOWS_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 5.1 10.4 4v7.1H3zm0 13.8 7.4 1.1v-7H3zm8.3 1.2L21 21.5v-8.5h-9.7zm0-16.2V11H21V2.5z"/></svg>';
const SHIELD = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4.5 6v6c0 4.4 3.2 7.7 7.5 9 4.3-1.3 7.5-4.6 7.5-9V6z"/><path d="m8.8 12.2 2.3 2.3 4.3-4.6"/></svg>';
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l10.5-6.5z"/></svg>';

// A frame still to be shot: same size as the picture that replaces it, with what to capture written on it.
function placeholder(label, { hero = false } = {}) {
  return `<div class="ph${hero ? ' ph-hero' : ''}" role="img" aria-label="${S.esc(label)}">
        ${hero ? `<span class="ph-play">${PLAY}</span>` : ''}<span class="ph-label">${S.esc(label)}</span>
      </div>`;
}

const HOME_CSS = `
    .hero { display: grid; grid-template-columns: .92fr 1.08fr; gap: 48px; align-items: center; padding: 48px 0 72px; }
    .hero h1 { font-size: 14px; line-height: 1.4; margin: 0 0 14px; font-weight: 700; color: var(--accent); letter-spacing: .02em; }
    .headline { font-size: 52px; line-height: 1.04; margin: 0 0 18px; letter-spacing: -1.7px; font-weight: 800; }
    .headline span { color: var(--accent); }
    .hero .lead { color: #c9d2cc; font-size: 19px; margin: 0 0 30px; max-width: 24em; }
    .cta { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
    .cta .btn { font-size: 17px; padding: 16px 28px; }
    .alt { font-size: 14px; color: var(--muted); }
    .sub { margin: 0; font-size: 14px; color: var(--muted); } .sub a { color: var(--text); }
    .trust { display: flex; gap: 8px; align-items: center; margin: 26px 0 0; font-size: 14px; color: var(--muted); }
    .trust svg { flex: none; width: 18px; height: 18px; color: var(--r); }
    .mac { display: none; font-size: 14px; color: var(--warn); }
    .mobile { display: none; padding: 18px; border: 1px solid var(--line); border-radius: 14px; background: var(--panel); }
    .mobile b { display: block; font-size: 17px; margin-bottom: 4px; } .mobile p { margin: 0 0 14px; color: var(--muted); font-size: 15px; }
    .mobile .row { display: flex; flex-direction: column; gap: 10px; }
    .mobile .shared { width: 100%; padding: 10px 12px; border: 1px solid var(--line); border-radius: 8px; background: var(--card); color: var(--text); font: 14px Inter, sans-serif; }
    body.is-mobile .cta { display: none; } body.is-mobile .mobile { display: block; }
    body.is-mac .mac { display: block; }
    .ph { position: relative; display: grid; place-items: center; aspect-ratio: 16 / 9; border-radius: 16px; overflow: hidden; padding: 24px;
          border: 1px dashed #3a4a48; text-align: center;
          background: radial-gradient(90% 90% at 15% 10%, rgba(93,202,165,.16), transparent 60%),
                      radial-gradient(80% 90% at 90% 100%, rgba(226,75,74,.13), transparent 60%),
                      repeating-linear-gradient(135deg, #121817 0 18px, #141b1a 18px 36px); }
    .ph-hero { aspect-ratio: 16 / 10; box-shadow: 0 30px 80px -30px rgba(0,0,0,.8); }
    .ph-label { max-width: 26em; font-size: 14px; color: var(--muted); }
    .ph-play { position: absolute; top: 18px; left: 18px; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%;
               background: rgba(180,229,154,.15); color: var(--accent); } .ph-play svg { width: 20px; height: 20px; }
    .sec { padding: 72px 0; border-top: 1px solid #172020; }
    .sec h2 { font-size: 36px; line-height: 1.15; letter-spacing: -1px; margin: 0 0 40px; text-align: center; }
    .shots { display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px; }
    .shot h3 { font-size: 21px; letter-spacing: -.3px; margin: 16px 0 6px; }
    .shot p { margin: 0; color: var(--muted); font-size: 16px; }
    .steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; counter-reset: s; }
    .step { padding: 22px; border: 1px solid var(--line); border-radius: 14px; background: var(--card); }
    .step b { display: flex; align-items: center; gap: 10px; font-size: 18px; margin-bottom: 6px; }
    .step b::before { counter-increment: s; content: counter(s); display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 50%;
                      background: #1d2a1a; color: var(--accent); font-size: 14px; }
    .step span { color: var(--muted); }
    .guide { text-align: center; margin: 22px 0 0; color: var(--muted); font-size: 15px; } .guide a { color: var(--text); }
    .faq { max-width: 760px; margin: 0 auto; }
    .community { display: grid; grid-template-columns: auto 1fr auto; gap: 24px; align-items: center; padding: 28px; border-radius: 18px;
                 border: 1px solid rgba(88,101,242,.35); background: radial-gradient(120% 140% at 0% 0%, rgba(88,101,242,.18), transparent 60%), var(--panel); }
    .community .koma { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 18px; background: #0e1312; color: var(--text); }
    .community .koma svg { width: 38px; height: 38px; }
    .community h2 { font-size: 24px; margin: 0 0 4px; text-align: left; letter-spacing: -.4px; }
    .community p { margin: 0; color: var(--muted); }
    .community .btn { background: #5865F2; color: #fff; box-shadow: 0 6px 24px -8px rgba(88,101,242,.7); }
    .final { text-align: center; }
    .final h2 { margin-bottom: 16px; }
    .final .ver { margin: 16px 0 0; color: var(--faint); font-size: 14px; }
    @media (max-width: 900px) {
      .hero { grid-template-columns: 1fr; gap: 32px; padding: 12px 0 44px; }
      .headline { font-size: 38px; letter-spacing: -1.2px; }
      .cta { align-items: stretch; } .sec { padding: 48px 0; } .sec h2 { font-size: 28px; margin-bottom: 28px; }
      .shots { grid-template-columns: 1fr; gap: 32px; } .headline { font-size: 40px; }
      .steps { grid-template-columns: 1fr; }
      .community { grid-template-columns: 1fr; text-align: center; justify-items: center; } .community h2 { text-align: center; }
    }`;

// The home page's own behaviour: the visitor's OS picks the button; a phone gets "send me the link" instead.
const HOME_SCRIPT = (dict) => `
<script>
(() => {
  const ua = navigator.userAgent;
  const lang = document.documentElement.lang;
  const send = (event, props) => { try { posthog.capture(event, Object.assign({ lang }, props)); } catch (e) {} };
  const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua));
  if (mobile) document.body.classList.add('is-mobile');
  else if (/Macintosh|Mac OS X/.test(ua)) document.body.classList.add('is-mac');
  else if (/Linux|X11/.test(ua)) document.querySelectorAll('[data-swap]').forEach(a => {
    a.href = ${JSON.stringify(S.LINUX_DOWNLOAD)}; a.dataset.platform = 'linux';
    a.querySelector('[data-label]').textContent = a.dataset.swap;
    const other = a.closest('.cta') && a.closest('.cta').querySelector('[data-other]');
    if (other) { other.href = ${JSON.stringify(S.WINDOWS_DOWNLOAD)}; other.dataset.platform = 'windows'; other.textContent = other.dataset.other; }
  });
  // The phone's share menu; where it is missing (or the page is not https), copy the link; where that fails too, show it.
  const copied = ${JSON.stringify(dict.mobileCopied)};
  const copyOld = text => {
    const area = document.createElement('textarea');
    area.value = text; area.setAttribute('readonly', ''); area.style.position = 'fixed'; area.style.opacity = '0';
    document.body.appendChild(area); area.select(); area.setSelectionRange(0, text.length);
    let done = false;
    try { done = document.execCommand('copy'); } catch (e) {}
    area.remove();
    return done;
  };
  document.querySelectorAll('[data-share]').forEach(b => b.addEventListener('click', async () => {
    const link = 'https://outdraft.org' + location.pathname;
    if (navigator.share) {
      try { await navigator.share({ title: 'Outdraft', text: ${JSON.stringify(dict.mobileText)}, url: link }); send('mobile_cta', { action: 'share' }); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    let done = false;
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(link); done = true; } } catch (e) {}
    if (!done) done = copyOld(link);
    const shown = b.parentElement.querySelector('.shared') || Object.assign(document.createElement('input'), { className: 'shared', readOnly: true });
    shown.value = link;
    b.parentElement.appendChild(shown);
    if (done) b.textContent = copied; else { shown.focus(); shown.select(); }
    send('mobile_cta', { action: done ? 'copy' : 'shown' });
  }));
})();
</script>`;

function buildHome(lang) {
  const dict = DICTS[lang];
  const u = S.UI[lang];
  const linuxLabel = { en: 'Download for Linux', ru: 'Скачать для Linux', uk: 'Завантажити для Linux' }[lang];
  const windowsAlt = { en: 'or for Windows', ru: 'или для Windows', uk: 'або для Windows' }[lang];
  const version = dict.versionLine.replace('{version}', S.VERSION).replace('{date}', S.localDate(lang, S.RELEASED)).replace('{patch}', S.PATCH);
  const howToWin = `/${lang}/how-to-use/windows/`;
  const downloadButton = place => `<a class="btn download-btn" data-platform="windows" data-place="${place}" data-swap="${S.esc(linuxLabel)}" href="${S.WINDOWS_DOWNLOAD}">${WINDOWS_ICON}<span data-label>${dict.download}</span></a>`;

  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Outdraft', applicationCategory: 'GameApplication',
      operatingSystem: 'Windows 10, Windows 11, Linux', softwareVersion: S.VERSION, dateModified: S.RELEASED, inLanguage: lang,
      description: dict.description, downloadUrl: S.WINDOWS_DOWNLOAD, url: S.url(lang), image: `${S.DOMAIN}/media/og-image.png?v=3`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, author: { '@type': 'Organization', name: 'Outdraft', url: S.DOMAIN } },
    { '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: dict.faq.map(([, q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: S.strip(a) } })) },
  ];

  return `${S.head(lang, { title: dict.metaTitle, description: dict.description, jsonld, css: HOME_CSS })}
${S.header(lang, '', null)}

<div class="wrap">
  <div class="hero" data-section="hero">
    <div>
      <h1>${dict.h1}</h1>
      <p class="headline">${dict.headline}</p>
      <p class="lead">${dict.lead}</p>
      <div class="cta">
        ${downloadButton('hero')}
        <p class="sub">${dict.sub} <a class="download-btn" data-platform="linux" data-place="hero-alt" data-other="${S.esc(windowsAlt)}" href="${S.LINUX_DOWNLOAD}">${dict.linux}</a></p>
        <p class="mac">${dict.mac}</p>
      </div>
      <div class="mobile"><b>${dict.mobileTitle}</b><p>${dict.mobileText}</p>
        <div class="row"><button class="btn" type="button" data-share>${dict.mobileShare}</button>
          <a class="btn ghost" href="${S.COMMUNITY_URL}" target="_blank" rel="noopener" data-track="discord-mobile">Discord</a></div></div>
      <p class="trust">${SHIELD}<span>${dict.trust}</span></p>
    </div>
    ${placeholder({ en: 'Video, 10–20 s, no sound: a pick in the draft, then the panels appearing over Dota in the match',
                    ru: 'Видео 10–20 с без звука: пик на драфте, затем панели появляются поверх Доты в матче',
                    uk: 'Відео 10–20 с без звуку: пік на драфті, потім панелі з’являються поверх Доти в матчі' }[lang], { hero: true })}
  </div>
</div>

<section class="sec" data-section="shots"><div class="wrap">
  <h2>${dict.shotsTitle}</h2>
  <div class="shots">
${dict.shots.map(([id, title, text, frame]) => `    <div class="shot" id="${id}">
      ${placeholder(frame)}
      <h3>${title}</h3><p>${text}</p>
    </div>`).join('\n')}
  </div>
</div></section>

<section class="sec" id="start" data-section="steps"><div class="wrap">
  <h2>${dict.stepsTitle}</h2>
  <div class="steps">${dict.steps.map(([t, d]) => `<div class="step"><b>${t}</b><span>${d}</span></div>`).join('')}</div>
  <p class="guide">${dict.guide} <a href="${howToWin}">Windows</a> · <a href="/${lang}/how-to-use/linux/">Linux</a></p>
</div></section>

<section class="sec" id="faq" data-section="faq"><div class="wrap">
  <h2>${dict.faqTitle}</h2>
  <div class="faq">
${dict.faq.map(([id, q, a], i) => `    <details data-question="${id}"${i === 0 ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('\n')}
  </div>
</div></section>

<section class="sec" data-section="community"><div class="wrap">
  <div class="community"><span class="koma">${S.KOMA}</span>
    <div><h2>${dict.communityTitle}</h2><p>${dict.communityText}</p></div>
    <a class="btn" href="${S.COMMUNITY_URL}" target="_blank" rel="noopener" data-track="discord-home">${S.COMMUNITY_SVG}${dict.communityCta}</a></div>
</div></section>

<section class="sec final" data-section="final"><div class="wrap">
  <h2>${dict.headline.replace('<br>', ' ')}</h2>
  <div class="cta" style="align-items:center">${downloadButton('bottom')}
    <a class="alt download-btn" data-platform="linux" data-place="bottom-alt" data-other="${S.esc(windowsAlt)}" href="${S.LINUX_DOWNLOAD}">${dict.linux}</a></div>
  <div class="mobile" style="max-width:420px;margin:0 auto"><b>${dict.mobileTitle}</b><p>${dict.mobileText}</p>
    <div class="row"><button class="btn" type="button" data-share>${dict.mobileShare}</button></div></div>
  <p class="ver">${version} · <a href="${S.RELEASES}">${u.releases}</a></p>
</div></section>

${S.footer(lang, HOME_SCRIPT(dict))}`;
}

function build404() {
  const links = S.LANGS.map(l => `<a href="${S.homeHref(l)}">${{ en: 'Home', ru: 'На главную', uk: 'На головну' }[l]}</a>`).join(' · ');
  return `${S.head('en', { title: 'Page not found | Outdraft', description: 'This page is gone. Outdraft is a free Dota 2 overlay for the draft and the match.', slug: '' })
    .replace('<link rel="canonical"', '<meta name="robots" content="noindex">\n  <link rel="canonical"')}
${S.header('en', '', null)}
<div class="ahead"><div class="wrap"><span class="tag">404</span><h1>This page is gone</h1>
  <p class="lead">The tour and the old guides were retired with the new app. ${links}</p></div></div>
${S.footer('en')}`;
}

// Pages that are gone keep their address: each sends its visitor, and search engines, to what replaced it. GitHub Pages
// has no server redirects, so this is an instant meta refresh with the new address as canonical, which Google and Yandex
// treat as a move. Retired with 0.10.0: the tour and the guide articles. The app's Spanish how-to links (its GUIDE_URL
// builds /es/how-to-use/<os>/, and the site has no Spanish) go to the English guide.
const RETIRED = ['tour', 'guides', 'why-i-keep-losing', 'can-you-win-in-draft', 'last-pick-counter-math', 'cant-kill-this-hero'];
function redirects() {
  const found = [];
  for (const lang of S.LANGS) for (const slug of RETIRED) found.push([`${lang}/${slug}/index.html`, S.url(lang), lang]);
  for (const slug of howTo.SLUGS) found.push([`es/${slug}/index.html`, S.url('en', slug), 'en']);
  found.push(['es/index.html', S.url('en'), 'en']);
  return found;
}

function buildRedirect(to, lang) {
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <title>Outdraft</title>
  <link rel="canonical" href="${to}">
  <meta http-equiv="refresh" content="0; url=${to}">
  <script>location.replace(${JSON.stringify(to)} + location.hash);</script>
</head>
<body><a href="${to}">${to}</a></body>
</html>
`;
}

function buildSitemap() {
  const today = new Date().toISOString().split('T')[0];
  const urls = [
    ...S.LANGS.map(l => S.sitemapEntry(l, '', today)),
    ...howTo.SLUGS.flatMap(slug => S.LANGS.map(l => S.sitemapEntry(l, slug, howTo.UPDATED))),
    ...S.LANGS.map(l => S.sitemapEntry(l, patch.SLUG, patch.MODIFIED)),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

function write(outDir, rel, html) {
  const file = path.join(outDir, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log(`  ${rel}`);
}

function main() {
  const outDir = process.argv[2] || path.join(__dirname, '..');
  console.log(`Building outdraft.org into ${outDir}`);
  for (const lang of S.LANGS) write(outDir, `${lang}/index.html`, buildHome(lang));
  // "/" is the English page; /en/ stays for old links and names "/" as canonical.
  // Old links used /?lang=ru: the root page sends them to the language's own page.
  write(outDir, 'index.html', buildHome('en').replace('</body>', `<script>(() => { const l = new URLSearchParams(location.search).get('lang');
  if (['ru', 'uk'].includes(l)) location.replace('/' + l + '/'); })();</script>
</body>`));
  for (const lang of S.LANGS) for (const slug of howTo.SLUGS) write(outDir, `${lang}/${slug}/index.html`, howTo.build(lang, slug));
  for (const lang of S.LANGS) write(outDir, `${lang}/${patch.SLUG}/index.html`, patch.build(lang));
  for (const [rel, to, lang] of redirects()) write(outDir, rel, buildRedirect(to, lang));
  write(outDir, '404.html', build404());
  write(outDir, 'sitemap.xml', buildSitemap());
  write(outDir, 'robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${S.DOMAIN}/sitemap.xml\n`);
}

main();
