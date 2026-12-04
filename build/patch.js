// /<lang>/patch-7-42/: what patch 7.42 changed for drafts and item builds. Copy in patch/content-<lang>.js.
const S = require('./site');

const SLUG = 'patch-7-42';
const PUBLISHED = '2026-11-18';
const MODIFIED = '2026-11-20';

const CONTENT = {
  en: require('./patch/content-en'),
  ru: require('./patch/content-ru'),
  uk: require('./patch/content-uk'),
};

const SOURCES = [
  ['Valve — Dota 2 Gameplay Update 7.42, official patch notes (18 Nov 2026)', 'https://www.dota2.com/patches/7.42'],
  ['AllPatchNotes — Dota 2 patch notes 7.42 (full mirror of the official notes)', 'https://allpatchnotes.com/g/dota-2/dota-patch-notes-7-42'],
  ['Metaratings — Valve released patch 7.42 for Dota 2: Khanda, Javelin and Swiftslash removed (18 Nov 2026, in Russian)', 'https://cybersport.metaratings.ru/news/valve-vypustila-patch-742-v-dota-2-iz-igry-udalili-khanda-javelin-i-swiftslash/'],
];
const READ = { en: 'min read', ru: 'мин чтения', uk: 'хв читання' };
const TOC = { en: 'On this page', ru: 'Содержание', uk: 'Зміст' };
const FAQ = { en: 'Questions', ru: 'Частые вопросы', uk: 'Часті питання' };
const SRC = { en: 'Sources', ru: 'Источники', uk: 'Джерела' };

const CSS = `
    .layout { display: grid; grid-template-columns: minmax(0, 1fr) 250px; gap: 56px; padding: 44px 0 24px; }
    .toc { position: sticky; top: 24px; align-self: start; font-size: 14px; border-left: 1px solid var(--line); padding-left: 18px; }
    .toc b { display: block; font-size: 12px; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); margin-bottom: 10px; }
    .toc a:not(.btn) { display: block; color: var(--muted); text-decoration: none; padding: 5px 0; line-height: 1.35; } .toc a:hover { color: var(--text); }
    .toc .btn { margin-top: 18px; padding: 10px 14px; font-size: 14px; }
    article { max-width: 720px; min-width: 0; font-size: 17px; line-height: 1.7; }
    article h2 { font-size: 28px; line-height: 1.2; margin: 48px 0 14px; letter-spacing: -.5px; scroll-margin-top: 16px; }
    article h2:first-child { margin-top: 0; }
    article p { margin: 0 0 16px; color: #d3dad5; }
    article ul { padding-left: 22px; margin: 0 0 18px; color: #d3dad5; } article li { margin-bottom: 6px; }
    article a { color: var(--accent); } article b { color: var(--text); }
    sup a { text-decoration: none; font-size: 12px; color: var(--muted) !important; padding-left: 1px; }
    .tbl { overflow-x: auto; margin: 8px 0 22px; border: 1px solid var(--line); border-radius: 12px; }
    table { width: 100%; border-collapse: collapse; font-size: 15px; background: var(--card); }
    th, td { text-align: left; padding: 11px 14px; border-bottom: 1px solid var(--line); vertical-align: top; }
    th { font-size: 12px; text-transform: uppercase; letter-spacing: .06em; color: var(--muted); background: var(--panel); font-weight: 600; }
    tr:last-child td { border-bottom: 0; } td.num { font-variant-numeric: tabular-nums; white-space: nowrap; font-weight: 700; }
    .callout { border: 1px solid #34452c; background: #121a10; border-radius: 12px; padding: 16px 20px; margin: 8px 0 22px; }
    .callout p:last-child { margin-bottom: 0; }
    .callout .k { display: block; font-size: 12px; text-transform: uppercase; letter-spacing: .08em; color: var(--accent); font-weight: 700; margin-bottom: 6px; }
    .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 8px 0 24px; }
    .stat { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 16px; }
    .stat b { display: block; font-size: 30px; line-height: 1.1; letter-spacing: -1px; color: var(--r); }
    .stat.d b { color: var(--d); } .stat span { display: block; font-size: 13px; color: var(--muted); margin-top: 6px; line-height: 1.4; }
    .get { display: grid; grid-template-columns: 1fr auto; gap: 24px; align-items: center; padding: 26px; border-radius: 16px; border: 1px solid var(--line);
           background: radial-gradient(120% 140% at 0% 0%, #142318 0%, transparent 60%), var(--panel); }
    .get h2 { margin: 0 0 6px !important; } .get p { margin: 0; color: var(--muted); max-width: 36em; }
    ol.src { font-size: 14px; color: var(--muted); padding-left: 22px; margin: 0; } ol.src li { margin-bottom: 6px; word-break: break-word; }
    ol.src a { color: #b9c3bd; }
    .note { font-size: 13px; color: var(--muted); margin-top: 14px; }
    @media (max-width: 920px) { .layout { grid-template-columns: 1fr; gap: 0; } .toc { display: none; } }
    @media (max-width: 820px) { article { font-size: 16px; } article h2 { font-size: 23px; margin-top: 38px; } .stats { grid-template-columns: 1fr; }
      .get { grid-template-columns: 1fr; } th, td { padding: 9px 10px; font-size: 14px; } }`;

function build(lang) {
  const c = CONTENT[lang];
  const u = S.UI[lang];
  let n = 0; const toc = [];
  const body = c.body.replace(/<h2( class="[^"]*")?>(.*?)<\/h2>/g, (_, cls, t) => { n++; toc.push([`s${n}`, S.strip(t)]); return `<h2 id="s${n}"${cls || ''}>${t}</h2>`; })
    .replace(/\[(\d+)\]/g, (_, k) => `<sup><a href="#src${k}">[${k}]</a></sup>`);
  const words = S.strip(c.lead + body).split(' ').filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  const mins = Math.max(3, Math.round(words / 200));
  const download = place => `<a class="btn download-btn" data-platform="windows" data-place="${place}" href="${S.WINDOWS_DOWNLOAD}">${u.download}</a>`;

  const jsonld = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: S.strip(c.h1), description: c.description, inLanguage: lang,
      datePublished: PUBLISHED, dateModified: MODIFIED, mainEntityOfPage: S.url(lang, SLUG), image: `${S.DOMAIN}/media/og-image.png?v=3`,
      about: { '@type': 'VideoGame', name: 'Dota 2' },
      author: { '@type': 'Organization', name: 'Outdraft', url: S.DOMAIN },
      publisher: { '@type': 'Organization', name: 'Outdraft', logo: { '@type': 'ImageObject', url: `${S.DOMAIN}/apple-touch-icon.png` } },
      citation: SOURCES.map(s => s[1]) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: S.strip(a) } })) },
    S.breadcrumbList([{ name: u.home, item: S.url(lang) }, { name: c.crumb, item: S.url(lang, SLUG) }]),
  ];

  return `${S.head(lang, { title: c.metaTitle, description: c.description, slug: SLUG, ogType: 'article', jsonld, css: CSS })}
${S.header(lang, SLUG, 'patch')}

<div class="ahead"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="${S.homeHref(lang)}">${u.home}</a><span>/</span>${c.crumb}</nav>
  <span class="tag">${c.tag}</span>
  <h1>${c.h1}</h1>
  <p class="lead">${c.lead}</p>
  <div class="meta"><span>${u.updated}: ${S.localDate(lang, MODIFIED)}</span><span>${mins} ${READ[lang]}</span><span>${c.data}</span></div>
</div></div>

<div class="wrap"><div class="layout">
  <article data-section="patch">
${body}
  </article>
  <aside class="toc"><b>${TOC[lang]}</b>${toc.map(([h, t]) => `<a href="#${h}">${t}</a>`).join('')}${download('patch-toc')}</aside>
</div></div>

<section class="blk" id="faq"><div class="wrap">
  <h2>${FAQ[lang]}</h2>
  ${c.faq.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('\n  ')}
</div></section>

<section class="blk" data-section="patch-cta"><div class="wrap">
  <div class="get"><div><h2>${c.ctaTitle}</h2><p>${c.ctaText}</p></div>${download('patch-bottom')}</div>
</div></section>

<section class="blk" id="sources"><div class="wrap">
  <h2>${SRC[lang]}</h2>
  <ol class="src">${SOURCES.map((s, i) => `<li id="src${i + 1}">${s[0]}. <a href="${s[1]}" target="_blank" rel="noopener nofollow">${s[1].replace(/^https?:\/\//, '')}</a></li>`).join('')}</ol>
  <p class="note">${c.note}</p>
</div></section>

${S.footer(lang)}`;
}

module.exports = { build, SLUG, MODIFIED };
