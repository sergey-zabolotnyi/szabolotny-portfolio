// Charts and screenshots for content pages. Only real figures (Search Console, audit) and real screenshots.
const t = (de, en, ru, ua) => ({ de, en, ru, ua });

export const KERNBOHR_CHART = {
  chart: {
    type: 'cols',
    title: t('Kernbohr-Expert: Klicks aus der Google-Suche je 28 Tage', 'Kernbohr-Expert: clicks from Google Search per 28 days', 'Kernbohr-Expert: клики из поиска Google за 28 дней', 'Kernbohr-Expert: кліки з пошуку Google за 28 днів'),
    items: [
      { value: 7, label: t('05.10.–01.11.', '5 Oct – 1 Nov', '05.10–01.11', '05.10–01.11'), sub: t('alte WordPress-Seite', 'old WordPress site', 'старый сайт на WordPress', 'старий сайт на WordPress') },
      { value: 318, label: t('05.11.–02.12.', '5 Nov – 2 Dec', '05.11–02.12', '05.11–02.12'), sub: t('erste 28 Tage nach dem Relaunch', 'first 28 days after relaunch', 'первые 28 дней после перезапуска', 'перші 28 днів після перезапуску') },
      { value: 427, label: t('15.11.–12.12.', '15 Nov – 12 Dec', '15.11–12.12', '15.11–12.12'), sub: t('letzte 28 Tage', 'last 28 days', 'последние 28 дней', 'останні 28 днів'), hi: true },
    ],
    source: t('Quelle: Google Search Console (Websuche), 2026', 'Source: Google Search Console (web search), 2026', 'Источник: Google Search Console (веб-поиск), 2026', 'Джерело: Google Search Console (вебпошук), 2026'),
  },
};

const PH = '/assets/home/';
const img = (file, w, h, alt) => ({ src: PH + file + '.webp', w, h, alt });

export const SHOT_CALC = img('kernbohr-rechner', 780, 1328, t('Richtpreis-Rechner von Kernbohr-Expert auf dem Smartphone', 'Kernbohr-Expert price calculator on a smartphone', 'Калькулятор цены Kernbohr-Expert на смартфоне', 'Калькулятор ціни Kernbohr-Expert на смартфоні'));
export const SHOT_RESULT = img('kernbohr-ergebnis', 712, 1110, t('Ergebnis des Rechners mit Richtpreis, WhatsApp-Anfrage und PDF-Angebot', 'Calculator result with indicative price, WhatsApp enquiry and PDF quote', 'Результат расчёта: ориентировочная цена, заявка в WhatsApp и PDF-предложение', 'Результат розрахунку: орієнтовна ціна, заявка у WhatsApp і PDF-пропозиція'));
export const SHOT_CHAT = img('kernbohr-kerni', 780, 1328, t('KI-Assistent Kerni im Chat auf kernbohr-expert.de', 'AI assistant Kerni in the chat on kernbohr-expert.de', 'ИИ-ассистент Kerni в чате на kernbohr-expert.de', 'ШІ-асистент Kerni у чаті на kernbohr-expert.de'));
export const SHOT_CITY = img('kernbohr-ortsseite', 780, 1328, t('Ortsseite „Kernbohrung in Chemnitz“ mit kurzer Antwort, Anruf- und WhatsApp-Button', 'Location page “Kernbohrung in Chemnitz” with short answer, call and WhatsApp buttons', 'Страница города «Kernbohrung in Chemnitz» с коротким ответом и кнопками звонка и WhatsApp', 'Сторінка міста «Kernbohrung in Chemnitz» з короткою відповіддю та кнопками дзвінка й WhatsApp'));
export const SHOT_XRAY = img('kernbohr-xray', 1600, 854, t('Startseite von kernbohr-expert.de mit eingeblendeten strukturierten Daten', 'kernbohr-expert.de home page with structured data overlaid', 'Главная kernbohr-expert.de с наложенными структурированными данными', 'Головна kernbohr-expert.de з накладеними структурованими даними'));

export const duo = (a, b, cap) => ({ figure: { kind: 'duo', imgs: [a, b], cap } });
export const wide = (a, cap) => ({ figure: { kind: 'wide', imgs: [a], cap } });
