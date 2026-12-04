// Photo slots on the home page. A slot appears only when its file exists;
// add the file with the given size, then run: node scripts/build-pages.mjs
const t = (de, en, ru, ua) => ({ de, en, ru, ua });

export const SLOTS = [
  {
    file: 'assets/photos/kernbohr-baustelle.webp', width: 1200, height: 800,
    alt: t('Kernbohrung auf einer Baustelle von Kernbohr-Expert', 'Core drilling on a Kernbohr-Expert job site', 'Алмазное бурение на объекте Kernbohr-Expert', 'Алмазне буріння на об’єкті Kernbohr-Expert'),
    caption: t('Das Handwerk hinter der Website: Kernbohrung vor Ort.', 'The trade behind the website: core drilling on site.', 'Ремесло, для которого сделан сайт: бурение на объекте.', 'Ремесло, для якого зроблено сайт: буріння на об’єкті.'),
  },
  {
    file: 'assets/photos/telegram-hinweis.webp', width: 1200, height: 800,
    alt: t('Hinweis zu einer neuen Anfrage in Telegram, persönliche Daten unkenntlich', 'Telegram alert about a new enquiry, personal data hidden', 'Уведомление о новой заявке в Telegram, личные данные скрыты', 'Сповіщення про нову заявку в Telegram, особисті дані приховано'),
    caption: t('So kommt eine Anfrage an: Hinweis per Telegram.', 'How an enquiry arrives: a Telegram alert.', 'Так приходит заявка: уведомление в Telegram.', 'Так надходить заявка: сповіщення в Telegram.'),
  },
];
