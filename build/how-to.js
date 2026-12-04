// /<lang>/how-to-use/<windows|linux>/: the setup guide. The desktop app links to these exact paths, so keep the slugs.
// Copy lives in how-to-content.js.
const S = require('./site');
const CONTENT = require('./how-to-content');

const OSES = ['windows', 'linux'];
const OS_NAMES = { windows: 'Windows', linux: 'Linux' };
const UPDATED = S.RELEASED;
const SLUGS = OSES.map(os => `how-to-use/${os}`);

const CSS = `
    .os { display: inline-flex; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; margin-top: 4px; }
    .os a { padding: 7px 14px; font-size: 14px; font-weight: 600; color: var(--muted); text-decoration: none; }
    .os a:hover { color: var(--text); } .os a[aria-current="page"] { background: #1d2726; color: var(--text); }
    .howto { max-width: 740px; padding: 40px 0 56px; counter-reset: step; font-size: 17px; }
    .howto h2 { display: flex; align-items: center; gap: 12px; font-size: 24px; margin: 40px 0 12px; scroll-margin-top: 16px; }
    .howto h2:first-child { margin-top: 0; }
    .howto h2::before { counter-increment: step; content: counter(step); display: inline-grid; place-items: center; flex: none;
                        width: 30px; height: 30px; border-radius: 50%; background: #1d2a1a; color: var(--accent); font-size: 15px; }
    .howto p, .howto li { color: #d3dad5; } .howto b { color: var(--text); }
    .howto a:not(.btn) { color: var(--accent); }
    .howto code { font: 14px ui-monospace, SFMono-Regular, Menlo, monospace; background: #1d2726; padding: 2px 6px; border-radius: 5px; }
    .howto pre { background: var(--card); border: 1px solid var(--line); border-radius: 10px; padding: 14px 16px; overflow-x: auto; margin: 0 0 16px; }
    .howto pre code { background: none; padding: 0; }
    .howto .get { margin: 28px 0 0; }`;

function build(lang, slug) {
  const os = slug.split('/')[1];
  const c = CONTENT[lang];
  const page = c[os];
  const u = S.UI[lang];
  const steps = c.steps.filter(([, , , only]) => !only || only === os);
  const body = steps.map(([id, h, html]) => `<h2 id="${id}">${h}</h2>\n${html}`).join('\n\n');
  const osSwitch = OSES.map(o => `<a href="/${lang}/how-to-use/${o}/"${o === os ? ' aria-current="page"' : ''}>${OS_NAMES[o]}</a>`).join('');
  const download = os === 'windows'
    ? `<a class="btn download-btn" data-platform="windows" data-place="how-to" href="${S.WINDOWS_DOWNLOAD}">${u.download}</a>`
    : `<a class="btn download-btn" data-platform="linux" data-place="how-to" href="${S.LINUX_DOWNLOAD}">AppImage</a>`;

  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'HowTo', name: page.title, description: page.description, inLanguage: lang,
      url: S.url(lang, slug), dateModified: UPDATED,
      step: steps.map(([id, h, html], i) => ({ '@type': 'HowToStep', position: i + 1, name: S.strip(h), text: S.strip(html), url: `${S.url(lang, slug)}#${id}` })) },
    S.breadcrumbList([{ name: u.home, item: S.url(lang) }, { name: c.crumb, item: S.url(lang, slug) }]),
  ];

  return `${S.head(lang, { title: page.metaTitle, description: page.description, slug, ogType: 'article', jsonld, css: CSS })}
${S.header(lang, slug, 'how-to')}

<div class="ahead"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="${S.homeHref(lang)}">${u.home}</a><span>/</span>${c.crumb}<span>/</span>${OS_NAMES[os]}</nav>
  <span class="tag">${c.tag}</span>
  <h1>${S.esc(page.title)}</h1>
  <p class="lead">${page.lead}</p>
  <nav class="os" aria-label="${S.esc(c.other)}">${osSwitch}</nav>
</div></div>

<div class="wrap"><article class="howto" data-section="how-to-${os}">
${body}
<p class="get">${download}</p>
</article></div>

${S.footer(lang)}`;
}

module.exports = { build, SLUGS, UPDATED };
