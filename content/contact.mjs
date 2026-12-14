// Kontaktseite (/kontakt/, /en/contact/, /ru/contact/, /ua/contact/).
// Nur echte Angaben: dieselben Kontaktdaten wie im Impressum, keine erfundenen Antwortzeiten.
export const contactPath = (l) => (l === 'de' ? '/kontakt/' : `/${l}/contact/`);

export const CONTACT = {
  date: '2026-12-14',
  phone: '+49 178 8727417',
  phoneHref: 'tel:+491788727417',
  email: 'kontakt@zabolotny.de',
  title: {
    de: 'Kontakt: Serge Zabolotny, Webentwicklung und KI-Automatisierung in Dresden',
    en: 'Contact: Serge Zabolotny, web development and AI automation in Dresden',
    ru: 'Контакты: Сергей Заболотный — сайты и автоматизация, Дрезден',
    ua: 'Контакти: Сергій Заболотний — сайти та автоматизація, Дрезден',
  },
  description: {
    de: 'So erreichen Sie Serge Zabolotny in Dresden: WhatsApp, E-Mail oder Telefon. Für den kostenlosen Kurz-Check genügen der Link zu Ihrer Website oder Ihrem Google-Profil und Ihr Ort.',
    en: 'How to reach Serge Zabolotny in Dresden: WhatsApp, email or phone. For the free quick check, the link to your website or Google profile and your town are enough.',
    ru: 'Как связаться с Сергеем Заболотным в Дрездене: WhatsApp, почта или телефон. Для бесплатной проверки достаточно ссылки на ваш сайт или карточку в Google и города.',
    ua: 'Як зв’язатися із Сергієм Заболотним у Дрездені: WhatsApp, пошта або телефон. Для безкоштовної перевірки достатньо посилання на ваш сайт або картку в Google і міста.',
  },
  h1: { de: 'Kontakt', en: 'Contact', ru: 'Контакты', ua: 'Контакти' },
  lead: {
    de: 'Am schnellsten per WhatsApp oder E-Mail. Ich arbeite gern schriftlich: Jede Absprache ist festgehalten, nichts geht zwischen zwei Telefonaten verloren.',
    en: 'Fastest by WhatsApp or email. I prefer working in writing: every agreement is on record and nothing gets lost between two phone calls.',
    ru: 'Быстрее всего — в WhatsApp или по почте. Я предпочитаю письменную связь: каждая договорённость записана, ничего не теряется между звонками.',
    ua: 'Найшвидше — у WhatsApp або поштою. Я віддаю перевагу письмовому зв’язку: кожна домовленість записана, нічого не губиться між дзвінками.',
  },
  waysH: { de: 'So erreichen Sie mich', en: 'How to reach me', ru: 'Как со мной связаться', ua: 'Як зі мною зв’язатися' },
  labels: {
    de: { wa: 'WhatsApp', mail: 'E-Mail', phone: 'Telefon', place: 'Standort', placeText: 'Dresden, Sachsen. Termine vor Ort in Dresden und Umgebung nach Absprache, sonst online.' },
    en: { wa: 'WhatsApp', mail: 'Email', phone: 'Phone', place: 'Location', placeText: 'Dresden, Saxony. Meetings on site in and around Dresden by arrangement, otherwise online.' },
    ru: { wa: 'WhatsApp', mail: 'Почта', phone: 'Телефон', place: 'Где я', placeText: 'Дрезден, Саксония. Встреча на месте в Дрездене и окрестностях — по договорённости, в остальных случаях онлайн.' },
    ua: { wa: 'WhatsApp', mail: 'Пошта', phone: 'Телефон', place: 'Де я', placeText: 'Дрезден, Саксонія. Зустріч на місці в Дрездені й околицях — за домовленістю, в інших випадках онлайн.' },
  },
  checkH: {
    de: 'Kostenloser Kurz-Check: Was ich von Ihnen brauche',
    en: 'Free quick check: what I need from you',
    ru: 'Бесплатная проверка: что мне прислать',
    ua: 'Безкоштовна перевірка: що мені надіслати',
  },
  checkList: {
    de: ['Link zu Ihrer Website oder zu Ihrem Google-Unternehmensprofil', 'Ihre Branche und Ihr Ort, zum Beispiel „Elektriker in Radebeul“', 'Was Sie erreichen möchten: mehr Anfragen, weniger Telefon, eine neue Website'],
    en: ['Link to your website or your Google Business Profile', 'Your trade and your town, for example “electrician in Radebeul”', 'What you want to achieve: more enquiries, fewer calls, a new website'],
    ru: ['Ссылку на ваш сайт или карточку компании в Google', 'Чем вы занимаетесь и в каком городе, например «электрик в Радебойле»', 'Что хотите получить: больше заявок, меньше звонков, новый сайт'],
    ua: ['Посилання на ваш сайт або картку компанії в Google', 'Чим ви займаєтеся і в якому місті, наприклад «електрик у Радебойлі»', 'Що хочете отримати: більше заявок, менше дзвінків, новий сайт'],
  },
  checkAfter: {
    de: 'Sie bekommen eine schriftliche Einschätzung mit den wichtigsten Baustellen. Erst danach entscheiden Sie, ob Sie ein Angebot möchten.',
    en: 'You receive a written assessment with the most important issues. Only then do you decide whether you want an offer.',
    ru: 'Вы получите письменную оценку с главными проблемами. Только после этого решаете, нужно ли вам предложение.',
    ua: 'Ви отримаєте письмову оцінку з головними проблемами. Лише після цього вирішуєте, чи потрібна вам пропозиція.',
  },
  channelsH: { ru: 'Каналы', ua: 'Канали' },
  channelsText: {
    ru: 'Разборы и инструкции для мастеров и малого бизнеса — в Telegram и на YouTube «Автоматизация для своих».',
    ua: 'Розбори та інструкції для майстрів і малого бізнесу — у Telegram і на YouTube «Автоматизация для своих».',
  },
  legal: {
    de: 'Vollständige Anbieterangaben stehen im',
    en: 'Full provider details are in the',
    ru: 'Полные данные — в',
    ua: 'Повні дані — в',
  },
};
