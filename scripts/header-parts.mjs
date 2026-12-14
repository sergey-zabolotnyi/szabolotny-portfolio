// Shared header pieces: language dropdown with flags + hamburger button (used by home.mjs and build-pages.mjs).
const NAMES = { de: 'Deutsch', en: 'English', ru: 'Русский', ua: 'Українська' };
const MENU = { de: 'Menü', en: 'Menu', ru: 'Меню', ua: 'Меню' };
const LANGLABEL = { de: 'Sprache', en: 'Language', ru: 'Язык', ua: 'Мова' };
// Flags are CSS backgrounds (decorative, aria-hidden): no <img> without alt for SEO/AEO checkers.
const flag = (l) => `<span class="lflag lflag-${l}" aria-hidden="true"></span>`;

export const langDropdown = (cur, paths, langs, hreflang) =>
  `<details class="langdd"><summary aria-label="${LANGLABEL[cur]}: ${NAMES[cur]}">${flag(cur)}<span>${cur.toUpperCase()}</span></summary><div class="langmenu">${langs
    .map((l) => `<a href="${paths[l]}" data-lang="${l}" hreflang="${hreflang(l)}" lang="${hreflang(l)}"${l === cur ? ' aria-current="true"' : ''}>${flag(l)}${NAMES[l]}</a>`)
    .join('')}</div></details>`;

export const burger = (cur) =>
  `<button class="burger" type="button" aria-expanded="false" aria-controls="sitenav" aria-label="${MENU[cur]}"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>`;
