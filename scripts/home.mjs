// Renders the home page and the project overview (used by build-pages.mjs).
import { contactPath } from '../content/contact.mjs';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';
import { HOME as H, PROJECTS_PAGE as P, SHOTS } from '../content/home.mjs';
import { SLOTS } from '../content/media.mjs';
import { icon } from '../content/icons.mjs';
import { NATIVE, WHATSAPP, CHANNELS } from '../content/home-native.mjs';
import { langDropdown, burger } from './header-parts.mjs';

export const homePath = (l) => (l === 'de' ? '/' : `/${l}/`);
export const projectsPath = (l) => (l === 'de' ? '/projekte/' : `/${l}/projects/`);
export const aboutPath = (l) => (l === 'de' ? '/ueber-mich/' : `/${l}/about/`);

export function createHome({ ROOT, SITE, BANNER, LANGS, LANG, SERVICES, CASES, NOTES, SERIES, casePath, seriesPath, indexPath, esc, escAttr, ld, altList }) {
  const src = readFileSync(`${ROOT}/js/i18n.js`, 'utf8');
  const start = src.indexOf('const translations');
  const ctx = {};
  vm.runInNewContext(src.slice(start, src.indexOf('\n};', start) + 3).replace('const translations', 'globalThis.tr'), ctx);

  const all = (fn) => Object.fromEntries(LANGS.map((l) => [l, fn(l)]));
  const caseOf = (slug) => CASES.find((c) => c.slug === slug);

  function shot(key, name, l, eager = false) {
    const s = SHOTS[key];
    const pic = s.img && existsSync(`${ROOT}/assets/thumbs/${s.img}.webp`)
      ? `<img src="/assets/thumbs/${s.img}.webp" width="800" height="500" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} alt="${escAttr(`${P.shotAlt[l]} ${name}`)}">`
      : `<span class="tile" aria-hidden="true">${esc(name)}</span>`;
    return `<span class="shot"><span class="bar" aria-hidden="true"><i></i><i></i><i></i><b>${esc(s.domain)}</b></span>${pic}</span>`;
  }

  function card({ key, href, name, text, l, external = false, status }) {
    const chip = status ? `<span class="chip${status[0] === 'status_live' ? ' live' : ''}">${esc(status[1])}</span>` : '';
    return `<a class="card" href="${href}"${external ? ' target="_blank" rel="noopener"' : ''}>${shot(key, name, l)}<span class="body"><h3>${esc(name)}</h3><span>${esc(text)}</span>${chip}</span></a>`;
  }

  function shell({ l, path, paths, title, description, graph, body, extraHead = '' }) {
    const x = (v) => esc(v[l]);
    const home = homePath(l);
    return `<!DOCTYPE html>
${BANNER}
<html lang="${LANG[l].html}" data-page-lang="${l}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${escAttr(description)}">
<meta name="author" content="Serge Zabolotny">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<meta name="google-site-verification" content="4xWp3i40V2OTIZ1Z2g99UXm8QYJjhQFD1uGuqKpPHIU" />
<link rel="canonical" href="${SITE + path}">
${altList(paths).map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${SITE + a.path}">`).join('\n')}
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt">
<link rel="preload" as="image" href="/assets/home/kernbohr-rechner.webp" fetchpriority="high">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE + path}">
<meta property="og:title" content="${escAttr(title)}">
<meta property="og:description" content="${escAttr(description)}">
<meta property="og:image" content="${SITE}/assets/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${escAttr(title)}">
<meta property="og:locale" content="${LANG[l].locale}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0f3a44">
${extraHead}<link rel="preload" href="/assets/fonts/onest-${l === 'ru' || l === 'ua' ? 'cyrillic' : 'latin'}-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/fonts.css">
<link rel="stylesheet" href="/css/home.css">
<link rel="alternate" type="application/rss+xml" title="Blog – Serge Zabolotny" href="${l === 'de' ? '/feed.xml' : `/${l}/feed.xml`}">
${ld({ '@context': 'https://schema.org', '@graph': graph })}
<script defer src="/_vercel/insights/script.js"></script>
<script defer src="/js/nav.js"></script>
</head>
<body>
<a class="skip" href="#main">${x(H.skip)}</a>
<header><div class="w"><a class="logo" href="${home}"><span class="mono" aria-hidden="true">SZ</span>${esc(LANG[l].name)}</a>
<nav id="sitenav" aria-label="Navigation"><a href="${home}#praxis">${x(H.nav.case)}</a><a href="${SERVICES.slugs[l]}">${x(H.nav.services)}</a><a href="${projectsPath(l)}">${x(H.nav.projects)}</a><a href="${indexPath(l)}">${x(H.nav.blog)}</a>${l === 'ru' ? '<a href="/ru/poleznoe/">Полезное</a>' : ''}<a href="${aboutPath(l)}">${x(H.nav.about)}</a><a class="nav-cta btn sun" href="${home}#check">${x(H.nav.check)}</a></nav>
${langDropdown(l, paths, LANGS, (o) => LANG[o].hreflang)}
<a class="btn sun" href="${home}#check">${x(H.nav.check)}</a>${burger(l)}</div></header>
<main id="main">
${body}
</main>
<a class="mcta btn sun" href="${home}#check">${x(H.ctaCheck)}</a>
<footer><div class="w"><a href="${aboutPath(l)}">${x(H.nav.about)}</a><a href="${contactPath(l)}">${x(H.nav.contact)}</a><a href="/impressum.html">Impressum</a><a href="/datenschutz.html">Datenschutz</a><a href="https://linkedin.com/in/szabolotnyi" target="_blank" rel="noopener me">LinkedIn</a><a href="https://github.com/sergey-zabolotnyi" target="_blank" rel="noopener me">GitHub</a><a href="${CHANNELS.yt}" target="_blank" rel="noopener me">YouTube</a>${l === 'ru' || l === 'ua' ? `<a href="${CHANNELS.tg}" target="_blank" rel="noopener me">Telegram</a>` : ''}<span>© 2026 ${esc(LANG[l].name)}, Dresden</span></div></footer>
</body>
</html>
`;
  }

  const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const howTo = (name, steps, id, inLanguage) => ({
    '@type': 'HowTo', '@id': id, name: strip(name), inLanguage,
    step: steps.map((s, i) => {
      const m = String(s).match(/^<strong>(.*?)<\/strong>\s*(.*)$/);
      return { '@type': 'HowToStep', position: i + 1, name: strip(m ? m[1] : s).replace(/:$/, ''), text: strip(m ? m[2] : s) };
    }),
  });
  function homePage(l) {
    const x = (v) => esc(v[l]);
    const path = homePath(l);
    const url = SITE + path;
    const F = H.form;
    const products = [['meistermeld', 'MeisterMeld'], ['pflegeoasis', 'PflegeOasis']]
      .map(([slug, name]) => card({ key: slug, href: casePath(slug, l), name, text: caseOf(slug).lead[l], l }))
      .concat(card({ key: 'https://scam-guard.de/', href: 'https://scam-guard.de/', name: 'ScamGuard', text: ctx.tr[l].proj_scamguard_desc, l, external: true }))
      .join('\n');
    const posts = H.blog.map((s, n) => `<a href="${seriesPath(s, l)}"><i>${icon(H.blogIcons[n])}</i><span>${esc([...NOTES, ...SERIES].find((x) => x.slug === s).h1[l])}</span></a>`).join('');
    const R = H.profile;
    const profile = `<section class="white who"><div class="w">
<div class="who-top"><div><h2>${x(H.profileH)}</h2><p class="who-lead">${x(R.lead)}</p>
</div>
<figure class="region"><div class="rings" aria-hidden="true"><span class="r3"><b>${x(R.regions[2])}</b><span class="r2"><b>${x(R.regions[1])}</b><span class="r1">${icon('pin')}<b>${x(R.regions[0])}</b></span></span></span></div><figcaption>${x(R.regionCaption)}</figcaption></figure></div>
<div class="who-cards">${R.cards.map(([i, h, p], n) => `<article><h3>${icon(i)}${x(h)}</h3><p>${x(p)}</p>${n === 0 ? `<a href="${casePath('kernbohr-expert', l)}">${x(H.full)}</a>` : ''}${n === 1 ? `<div class="minis">${['meistermeld', 'pflegeoasis'].map((k) => `<a href="${casePath(k, l)}"><img src="/assets/thumbs/${k}.webp" width="800" height="500" loading="lazy" alt="${escAttr(`${P.shotAlt[l]} ${caseOf(k).jsonld.name}`)}"><span>${esc(caseOf(k).jsonld.name)}</span></a>`).join('')}</div>` : ''}${n === 2 ? `<a href="${aboutPath(l)}">${x(H.aboutLink)}</a>` : ''}</article>`).join('\n')}</div></div></section>`;
    const services = H.services.map(([h, p, li], n) => {
      const [img, w, hgt, kind, alt, cap] = H.svcShots[n];
      return `<div class="svc"><figure class="vis ${kind}"><div><img src="/assets/${img}.webp" width="${w}" height="${hgt}" loading="lazy" alt="${escAttr(alt[l])}"></div><figcaption>${x(cap)}</figcaption></figure><div><h3>${x(h)}</h3><p>${x(p)}</p></div><ul>${li.map((i) => `<li>${icon('check')}${x(i)}</li>`).join('')}</ul></div>`;
    }).join('\n');
    const slots = SLOTS.filter((m) => existsSync(`${ROOT}/${m.file}`))
      .map((m) => `<figure><img src="/${m.file}" width="${m.width}" height="${m.height}" loading="lazy" alt="${escAttr(m.alt[l])}"><figcaption>${x(m.caption)}</figcaption></figure>`);
    const photos = slots.length ? `\n<div class="photos">${slots.join('')}</div>` : '';
    const flow = `<ol class="flow" aria-label="${escAttr(H.flow.label[l])}">${H.flow.steps.map(([i, h, p]) => `<li>${icon(i)}<div><h3>${x(h)}</h3><p>${x(p)}</p></div></li>`).join('')}</ol>`;
    const person = { '@id': `${SITE}/#person` };
    const graph = [
      { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Serge Zabolotny', inLanguage: ['de', 'en', 'ru', 'uk'], publisher: person },
      { '@type': 'Person', ...person, name: LANG[l].name, alternateName: ['Serge Zabolotny', 'Sergii Zabolotnyi', 'Sergey Zabolotnyi', 'Сергей Заболотный', 'Сергій Заболотний'].filter((n) => n !== LANG[l].name), url: SITE + aboutPath(l), sameAs: ['https://linkedin.com/in/szabolotnyi', 'https://github.com/sergey-zabolotnyi', CHANNELS.yt, CHANNELS.tg], address: { '@type': 'PostalAddress', addressLocality: 'Dresden', addressCountry: 'DE' }, knowsLanguage: ['de', 'en', 'ru', 'uk'], jobTitle: 'Fullstack- & KI-Entwickler', knowsAbout: ['Generative Engine Optimization', 'Local SEO', 'AI assistants', 'Process automation', 'Astro', 'Schema.org'] },
      { '@type': 'ProfessionalService', '@id': `${SITE}/#service`, name: LANG[l].name, url, description: H.description[l], email: 'kontakt@zabolotny.de', image: `${SITE}/assets/og-image.png`, founder: person, knowsAbout: ['Generative Engine Optimization', 'Local SEO', 'AI assistants', 'Website relaunch'], sameAs: ['https://linkedin.com/in/szabolotnyi', 'https://github.com/sergey-zabolotnyi', CHANNELS.yt, CHANNELS.tg], logo: `${SITE}/favicon.svg`, address: { '@type': 'PostalAddress', streetAddress: 'Flensburger Str. 42', postalCode: '01157', addressLocality: 'Dresden', addressRegion: 'Sachsen', addressCountry: 'DE' }, areaServed: [{ '@type': 'City', name: 'Dresden' }, { '@type': 'State', name: 'Sachsen' }, { '@type': 'Country', name: 'Deutschland' }, { '@type': 'Country', name: 'Österreich' }, { '@type': 'Country', name: 'Schweiz' }], availableLanguage: ['de', 'en', 'ru', 'uk'],
        hasOfferCatalog: { '@type': 'OfferCatalog', name: H.servicesH[l], itemListElement: H.services.map(([n, d]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n[l], description: d[l], provider: { '@id': `${SITE}/#service` } } })) } },
      { '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: LANG[l].ld, mainEntity: [...H.faq.map(([q, a]) => [q[l], a[l]]), ...((NATIVE[l] && NATIVE[l].faqExtra) || [])].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      howTo(SERVICES.processH[l], SERVICES.process.map((v) => v[l]), `${url}#process`, LANG[l].ld),
    ];
    const X = H.xray;
    const zstyle = (z) => `left:${z.box[0]}%;top:${z.box[1]}%;width:${z.box[2]}%;height:${z.box[3]}%`;
    const xray = `<section class="white xray-sec" id="roentgen"><div class="w">
<h2>${x(X.h)}</h2><p class="lead">${x(X.lead)}</p>
<div class="xray" data-xray>
<img src="/assets/home/kernbohr-xray.webp" width="1600" height="854" loading="lazy" decoding="async" alt="${escAttr(X.alt[l])}">
<div class="bp" aria-hidden="true">${X.zones.map((z) => `<div class="z" data-z="${z.id}" style="${zstyle(z)}"><b>${esc(z.key)}</b><span>${esc(z.val)}</span></div>`).join('')}</div>
<div class="ring" aria-hidden="true"></div>
</div>
<div class="xray-ui"><div class="chips" role="group" aria-label="${escAttr(X.group[l])}">${X.zones.map((z, i) => `<button type="button" data-go="${z.id}" aria-pressed="${i === 2}">${x(z.name)}</button>`).join('')}</div>
<div class="xray-info" aria-live="polite">${X.zones.map((z, i) => `<div data-info="${z.id}"${i === 2 ? '' : ' class="off"'}><p>${x(z.text)}</p><dl>${z.data.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>`).join('')}</div>
<p class="note">${x(X.note).replace('Schema.org', '<a href="https://schema.org/LocalBusiness" target="_blank" rel="noopener">Schema.org</a>')}</p></div></div></section>`;
    const body = `<section class="hero"><div class="w"><div class="copy">
<h1>${x(H.h1)}</h1>
<p>${x(H.lead)}</p>
<div class="btns"><a class="btn sun" href="#check">${x(H.ctaCheck)}</a><a class="btn" href="#praxis">${x(H.ctaCase)}</a></div>
<a class="proof" href="#praxis"><strong>7 → 427</strong><span>${x(H.proofText)}</span></a>
<small>${x(H.region)}</small></div>
<div class="stage"><svg viewBox="0 0 600 600" aria-hidden="true" fill="none"><circle cx="300" cy="300" r="270" stroke="#d8e1e3" stroke-width="2"/><circle cx="300" cy="300" r="222" stroke="#e3eef0" stroke-width="64"/><circle cx="300" cy="300" r="150" stroke="#f2b08a" stroke-width="2" stroke-dasharray="3 9"/></svg>
<div class="phone p1"><img fetchpriority="high" src="/assets/home/kernbohr-rechner.webp" width="780" height="1328" alt="${escAttr(H.altCalc[l])}"></div>
<div class="phone p2"><img src="/assets/home/kernbohr-kerni.webp" width="780" height="1328" alt="${escAttr(H.altChat[l])}"></div></div></div></section>
${xray}
<section class="case" id="praxis"><div class="w"><h2>${x(H.caseH)}</h2>
<p class="intro">${x(H.caseLead)}</p>
<ol class="path">${H.steps.map(([h, p]) => `<li><h3>${x(h)}</h3><p>${x(p)}</p></li>`).join('\n')}</ol>${photos}
<div class="foot"><a class="btn sun" href="https://kernbohr-expert.de/" target="_blank" rel="noopener">${x(H.live)}</a><a href="${casePath('kernbohr-expert', l)}">${x(H.full)}</a><p>${x(H.pilot)}</p></div></div></section>
<section class="white" id="verluste"><div class="w"><h2>${x(H.lossH)}</h2>
<div class="who-cards loss-cards">${H.loss.map(([i, hh, pp]) => `<article><h3>${icon(i)}${x(hh)}</h3><p>${x(pp)}</p></article>`).join('')}</div>
<div class="stats"><ul>${H.lossStats.map(([v, lab]) => `<li><strong>${esc(v)}</strong><span>${x(lab)}</span></li>`).join('')}</ul><p>${x(H.lossStatsSrc)}</p></div>
<p class="lead facts">${H.lossFacts[l]}</p></div></section>
<section id="leistungen"><div class="w"><h2>${x(H.servicesH)}</h2><p class="lead">${x(H.servicesLead)}</p>
${services}</div></section>
<section class="white" id="featured-cases"><div class="w"><h2>${x(H.productsH)}</h2><p class="lead">${x(H.productsLead)}</p>
<div class="work">${products}</div>
<p class="more"><a href="${projectsPath(l)}">${x(H.allProjects)}</a></p></div></section>
${profile}
<section><div class="w two"><div><picture class="portrait"><source srcset="/assets/avatar-petrol.webp" type="image/webp"><img src="/assets/avatar-petrol.png" width="500" height="500" loading="lazy" alt="${escAttr(H.portraitAlt[l])}"></picture><h2>${x(H.personH)}</h2><p class="lead">${x(H.person)}</p><a href="${aboutPath(l)}">${x(H.aboutLink)}</a></div>
<div class="notes"><h2>${x(H.blogH)}</h2>${posts}<p class="more"><a href="${indexPath(l)}">${x(H.allPosts)}</a></p></div></div></section>
<section id="process"><div class="w"><h2>${esc(SERVICES.processH[l])}</h2>
<ol class="ru-steps">${SERVICES.process.map((v) => { const m = v[l].match(/^<strong>(.*?):?<\/strong>\s*(.*)$/); return `<li><h3>${m ? m[1].replace(/:$/, '') : ''}</h3><p>${m ? m[2] : v[l]}</p></li>`; }).join('')}</ol>
<p class="more"><a href="${contactPath(l)}">${x(H.nav.contact)}</a></p></div></section>
<section class="white"><div class="w two faq"><div><h2>${x(H.faqH)}</h2>${flow}<a class="btn" href="#check">${x(H.flow.cta)}</a></div><div>
${H.faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${x(q)}</summary><p>${x(a)}</p></details>`).join('\n')}</div></div></section>
<section class="check" id="check"><span id="contact"></span><div class="w two"><div><h2>${x(H.checkH)}</h2><p>${x(H.checkText)}</p><p class="mail"><a class="btn sun" href="${WHATSAPP.href}" target="_blank" rel="noopener">${esc(WHATSAPP.label)}</a></p><p class="mail">${x(H.direct)} <a id="mail" href="/impressum.html">Impressum</a></p></div>
<form id="checkForm" data-lang="${l}" data-sending="${escAttr(F.sending[l])}" data-ok="${escAttr(F.ok[l])}" data-fail="${escAttr(F.fail[l])}"><label>${x(F.site)}<input name="website" inputmode="url" placeholder="www.…" required></label><label>${x(F.name)}<input name="name" autocomplete="name" required></label><label>${x(F.email)}<input name="email" type="email" autocomplete="email" required></label><label>${x(F.msg)}<textarea name="message" rows="3"></textarea></label><button class="btn" type="submit">${x(F.send)}</button><small id="formStatus" role="status"></small><small>${x(F.note)} <a href="/datenschutz.html">${x(F.privacy)}</a></small></form></div></section>
<script defer src="/js/home.js"></script>`;
    if (NATIVE[l]) {
      const RU = NATIVE[l];
      graph[2].description = RU.description;
      graph[2].hasOfferCatalog = { '@type': 'OfferCatalog', name: RU.formatsH, itemListElement: RU.formats.map(([, n, , d, note]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, description: note ? `${d} ${note}` : d, provider: { '@id': `${SITE}/#service` } } })) };
      graph[graph.length - 1] = howTo(RU.processH, RU.process.map(([hh, pp]) => `<strong>${hh}</strong> ${pp}`), `${url}#process`, LANG[l].ld);
      const e = esc;
      const li = (a) => a.map((i) => `<li>${icon('check')}${e(i)}</li>`).join('');
      const ruBody = `<section class="hero"><div class="w"><div class="copy">
<h1>${e(RU.h1)}</h1>
<p>${e(RU.lead)}</p>
<div class="btns"><a class="btn sun" href="#check">${e(RU.ctaWrite)}</a><a class="btn" href="#praxis">${e(RU.ctaCase)}</a></div>
<a class="proof" href="#praxis"><strong>7 → 427</strong><span>${x(H.proofText)}</span></a>
<small>${e(RU.region)}</small></div>
<div class="stage"><div class="phone p1"><img fetchpriority="high" src="/assets/home/kernbohr-rechner.webp" width="780" height="1328" alt="${escAttr(H.altCalc[l])}"></div>
<div class="phone p2"><img src="/assets/home/kernbohr-kerni.webp" width="780" height="1328" alt="${escAttr(H.altChat[l])}"></div></div></div></section>
<section class="white ru-aud" id="komu"><div class="w aud-wrap"><div class="aud-head"><h2>${e(RU.audienceH)}</h2><p class="lead">${e(RU.audienceLead)}</p></div>
<ol class="aud-list">${RU.audience.map(([i, h, ex, pain, f], n) => `<li><span class="aud-ico" aria-hidden="true">${icon(i)}</span><div class="aud-body"><p class="aud-ex">${e(ex)}</p><h3>${e(h)}</h3><p class="aud-pain">${e(pain)}</p></div><a class="aud-fmt" href="#fmt-${f + 1}"><small>${e(RU.fmtWord)}</small>${e(RU.formats[f][1])}<span aria-hidden="true">→</span></a></li>`).join('')}</ol></div></section>
<section class="ru-offers-sec" id="leistungen"><div class="w"><div class="off-head"><div><h2>${e(RU.formatsH)}</h2><p class="lead">${e(RU.formatsLead)}</p></div><p class="pledge">${icon('check')}<span>${e(RU.formatsPledge)}</span></p></div>
<div class="offers">${RU.formats.map(([i, h, [from, amount, what], p, note, items], n) => `<article class="offer${n ? '' : ' feat'}" id="fmt-${n + 1}"><div class="o-price"><span class="o-from">${e(from)}</span><strong>${e(amount)}</strong><span class="o-what">${e(what)}</span></div><div class="o-main"><h3>${icon(i)}<span>${e(h)}</span></h3><p>${e(p)}</p>${note ? `<p class="o-note">${e(note)}</p>` : ''}</div><ul class="o-list">${li(items)}</ul></article>`).join('')}</div>
<div class="off-more"><a href="${SERVICES.slugs[l]}">${x(H.nav.services)}: ${e(RU.moreServices)} →</a><a href="${SERVICES.slugs[l]}russischsprachige-betriebe/">${l === 'ua' ? 'Сайт і просування в Google для україномовного бізнесу в Німеччині →' : 'Сайт и продвижение в Google для русскоязычного бизнеса в Германии →'}</a></div></div></section>
<section class="case ru-case-sec" id="praxis"><div class="w"><p class="kicker">${e(RU.caseKicker)}</p><h2>${e(RU.caseH)}</h2>
<div class="cs-top"><figure class="metric"><div class="m-row"><div class="m-cell"><strong>${e(RU.caseMetric.before)}</strong><span>${e(RU.caseMetric.beforeL)}</span></div><span class="m-arrow" aria-hidden="true">→</span><div class="m-cell m-after"><strong>${e(RU.caseMetric.after)}</strong><span>${e(RU.caseMetric.afterL)}</span></div></div><figcaption>${e(RU.caseMetric.src)}</figcaption></figure>
<div class="cs-story"><h3>${e(RU.caseTask)}</h3><p>${e(RU.caseTaskText)}</p><h3>${e(RU.caseEffect)}</h3><p>${e(RU.caseEffectText)}</p></div></div>
<h3 class="cs-doneh">${e(RU.caseDone)}</h3>
<ul class="caps">${RU.caseCaps.map(([i, q, ans]) => `<li>${icon(i)}<p class="cap-k">${e(RU.caseQ)}</p><h4>${e(q)}</h4><p class="cap-k cap-a">${e(RU.caseA)}</p><p>${e(ans)}</p></li>`).join('')}</ul>${photos}
<div class="foot"><a class="btn sun" href="https://kernbohr-expert.de/" target="_blank" rel="noopener">${x(H.live)}</a><a href="${casePath('kernbohr-expert', l)}">${x(H.full)}</a><p>${x(H.pilot)}</p></div>
<p class="ru-other">${e(RU.caseOther)}</p></div></section>
${xray}
<section class="ru-proc" id="process"><div class="w"><h2>${e(RU.processH)}</h2>
<ol class="tl">${RU.process.map(([h, p, tag]) => `<li><span class="tl-n" aria-hidden="true"></span><h3>${e(h)}</h3><p>${e(p)}</p><span class="tl-tag">${e(tag)}</span></li>`).join('')}</ol>
<aside class="why"><h3>${e(RU.processNoteH)}</h3><p>${e(RU.processNote)}</p></aside></div></section>
<section class="white" id="fit"><div class="w"><h2>${e(RU.fitH)}</h2><div class="two ru-fit">
<div><h3>${e(RU.fitYesH)}</h3><ul>${li(RU.fitYes)}</ul></div>
<div class="no"><h3>${e(RU.fitNoH)}</h3><ul>${RU.fitNo.map((i) => `<li>${e(i)}</li>`).join('')}</ul></div></div></div></section>
<section id="featured-cases"><div class="w"><h2>${e(RU.labH)}</h2><p class="lead">${e(RU.labLead)}</p>
<div class="work">${products}</div>
<p class="more"><a href="${projectsPath(l)}">${x(H.allProjects)}</a></p></div></section>
<section class="white" id="fragen"><div class="w faq ru-faq"><h2>${x(H.faqH)}</h2>
${H.faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${x(q)}</summary><p>${x(a)}</p></details>`).join('\n')}
${(RU.faqExtra || []).map(([q, a]) => `<details><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join('\n')}</div></section>
<section class="check" id="check"><span id="contact"></span><div class="w two"><div><h2>${e(RU.contactH)}</h2><p>${e(RU.contactText)}</p><p class="mail"><a class="btn sun" href="${WHATSAPP.href}" target="_blank" rel="noopener">${e(WHATSAPP.label)}</a></p><p class="chan">${e(RU.channels)} <a href="${CHANNELS.tg}" target="_blank" rel="noopener">Telegram</a> · <a href="${CHANNELS.yt}" target="_blank" rel="noopener">YouTube</a></p><p class="mail">${x(H.direct)} <a id="mail" href="/impressum.html">Impressum</a></p></div>
<form id="checkForm" data-lang="${l}" data-kind="${RU.kind}" data-sending="${escAttr(F.sending[l])}" data-ok="${escAttr(RU.form.ok)}" data-fail="${escAttr(F.fail[l])}"><label>${x(F.name)}<input name="name" autocomplete="name" required></label><label>${x(F.email)}<input name="email" type="email" autocomplete="email" required></label><label>${e(RU.form.site)}<input name="website" inputmode="url" placeholder="www.…"></label><label>${e(RU.form.msg)}<textarea name="message" rows="4" required></textarea></label><button class="btn" type="submit">${e(RU.form.send)}</button><small id="formStatus" role="status"></small><small>${x(F.note)} <a href="/datenschutz.html">${x(F.privacy)}</a></small></form></div></section>
<script defer src="/js/home.js"></script>`;
      return shell({ l, path, paths: all(homePath), title: RU.title, description: RU.description, graph, body: ruBody });
    }
    const redirect = l === 'de' ? `<script>(function(){try{var s=localStorage.getItem('lang');if(['en','ru','ua'].indexOf(s)>-1)location.replace('/'+s+'/'+location.hash)}catch(e){}})();</script>\n` : '';
    return shell({ l, path, paths: all(homePath), title: H.title[l], description: H.description[l], graph, body, extraHead: redirect });
  }

  function projectsPage(l) {
    const x = (v) => esc(v[l]);
    const T = ctx.tr[l];
    const path = projectsPath(l);
    const order = ['kernbohr-expert', 'meistermeld', 'pflegeoasis'];
    const cases = [...CASES].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
    const [main, ...others] = cases;
    const more = P.more.map(([name, href, status, desc, titleKey]) => card({ key: href, href, name: name ?? T[titleKey], text: T[desc], l, external: true, status: [status, T[status]] }));
    const body = `<section class="band"><div class="w"><h1>${x(P.h1)}</h1>
<p>${x(P.description)}</p>
<h2>${x(P.casesH)}</h2>
<div class="feature">${shot(main.slug, main.jsonld.name, l, true)}<div><h3>${esc(main.jsonld.name)}</h3><p>${esc(main.lead[l])}</p>
<div class="btns"><a class="btn sun" href="${casePath(main.slug, l)}">${x(H.full)}</a><a class="btn" href="https://${SHOTS[main.slug].domain}/" target="_blank" rel="noopener">${x(H.live)}</a></div></div></div></div></section>
<section><div class="w"><div class="work pair">${others.map((c) => card({ key: c.slug, href: casePath(c.slug, l), name: c.jsonld.name, text: c.lead[l], l })).join('\n')}</div>
<h2>${x(P.moreH)}</h2>
<div class="work">${more.join('\n')}</div></div></section>
<section class="closing"><div class="w"><h2>${x(H.checkH)}</h2><a class="btn" href="${homePath(l)}#check">${x(H.ctaCheck)}</a></div></section>`;
    const graph = [{ '@type': 'CollectionPage', url: SITE + path, name: P.h1[l], description: P.description[l], inLanguage: LANG[l].ld, author: { '@id': `${SITE}/#person` } }];
    graph.push({ '@type': 'BreadcrumbList', itemListElement: [['Start', homePath(l)], [P.h1[l], path]].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + p })) });
    return shell({ l, path, paths: all(projectsPath), title: P.title[l], description: P.description[l], graph, body });
  }

  return { homePage, projectsPage };
}
