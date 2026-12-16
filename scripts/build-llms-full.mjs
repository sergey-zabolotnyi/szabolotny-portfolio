// Builds llms-full.txt: the full German text of the key pages (offer, services, case studies, about)
// as plain Markdown for AI crawlers. Run after build-pages: `node scripts/build-llms-full.mjs`
// `--check` exits with 1 if the committed file is out of date.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const SITE = 'https://zabolotny.de';
const PAGES = [
  '/',
  '/leistungen/',
  '/leistungen/geo-optimierung/',
  '/leistungen/lokales-seo-dresden/',
  '/leistungen/website-handwerk/',
  '/leistungen/ki-assistent-website/',
  '/leistungen/russischsprachige-betriebe/',
  '/ru/services/russischsprachige-betriebe/',
  '/projekte/kernbohr-expert/',
  '/projekte/meistermeld/',
  '/projekte/pflegeoasis/',
  '/ueber-mich/',
  '/kontakt/',
  '/notizen/geo-audit-handwerksbetrieb/',
];

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', euro: '€', shy: '' };
const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);

const inline = (h) =>
  decode(
    h
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, txt) => {
        const t = txt.replace(/<[^>]+>/g, '').trim();
        if (!t) return '';
        const url = href.startsWith('/') ? SITE + href : href;
        return url.startsWith('http') ? `[${t}](${url})` : t;
      })
      .replace(/<[^>]+>/g, ''),
  )
    .replace(/\s+/g, ' ')
    .trim();

function pageToMd(path) {
  const file = '.' + path + 'index.html';
  const html = readFileSync(file, 'utf8');
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/) || [, path])[1]).trim();
  let main = (html.match(/<main\b[\s\S]*?<\/main>/) || [html])[0];
  main = main
    .replace(/<(script|style|svg|form|button|noscript|template)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<(nav|aside)\b[\s\S]*?<\/\1>/gi, '');
  const out = [];
  const re = /<(h[1-4]|p|li|summary|td|th|figcaption|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let m;
  while ((m = re.exec(main))) {
    const tag = m[1].toLowerCase();
    // skip block elements that contain other matched blocks (e.g. li > p) – inner ones are matched separately
    if (/<(p|li|h[1-4])\b/i.test(m[2]) && tag !== 'summary') continue;
    const t = inline(m[2]);
    if (!t) continue;
    if (tag[0] === 'h') out.push('', '#'.repeat(Math.min(+tag[1] + 1, 5)) + ' ' + t, '');
    else if (tag === 'li') out.push('- ' + t);
    else if (tag === 'summary') out.push('', '**' + t + '**');
    else if (tag === 'td' || tag === 'th') out.push('- ' + t);
    else out.push('', t, '');
  }
  const body = out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  return `## ${title}\n\nURL: ${SITE}${path}\n\n${body}\n`;
}

const head = `# Serge Zabolotny – vollständige Inhalte (llms-full.txt)

> Volltext der wichtigsten Seiten von zabolotny.de auf Deutsch: Angebot, Leistungen, Preise, Praxisbeispiele und Profil. Kurzfassung mit Links: ${SITE}/llms.txt

Automatisch aus den veröffentlichten Seiten erzeugt. Englische, russische und ukrainische Fassungen: ${SITE}/en/, ${SITE}/ru/, ${SITE}/ua/.
`;

const text =
  head +
  '\n' +
  PAGES.filter((p) => existsSync('.' + p + 'index.html'))
    .map(pageToMd)
    .join('\n---\n\n');

if (process.argv.includes('--check')) {
  const cur = existsSync('llms-full.txt') ? readFileSync('llms-full.txt', 'utf8') : '';
  if (cur !== text) {
    console.error('✗ llms-full.txt is out of date – run: node scripts/build-llms-full.mjs');
    process.exit(1);
  }
  console.log('✓ llms-full.txt is up to date');
} else {
  writeFileSync('llms-full.txt', text);
  console.log(`✓ llms-full.txt: ${PAGES.length} pages, ${text.split(/\s+/).length} words`);
}
