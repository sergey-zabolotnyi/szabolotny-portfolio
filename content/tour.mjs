// Interactive blocks of the Kernbohr-Expert case study (4 languages).
// Triage examples are illustrations; categories and routing mirror the real mail worker of the project.
const t = (de, en, ru, ua) => ({ de, en, ru, ua });

export const TOUR = {
  title: t('Der Weg eines Kunden, Schritt für Schritt', 'A customer’s path, step by step', 'Путь клиента шаг за шагом', 'Шлях клієнта крок за кроком'),
  hint: t('Wählen Sie einen Schritt.', 'Pick a step.', 'Выберите шаг.', 'Оберіть крок.'),
  next: t('Nächster Schritt', 'Next step', 'Следующий шаг', 'Наступний крок'),
  steps: [
    {
      name: t('Gefunden werden', 'Get found', 'Найти', 'Знайти'),
      text: t('Wer in einer Stadt wie Chemnitz sucht, landet auf einer eigenen Ortsseite mit kurzer Antwort, Preisen und direktem Weg zum Anruf oder zu WhatsApp.', 'Someone searching in a town such as Chemnitz lands on a dedicated location page with a short answer, prices and a direct route to a call or WhatsApp.', 'Тот, кто ищет в городе вроде Хемница, попадает на отдельную страницу города с коротким ответом, ценами и прямой кнопкой звонка или WhatsApp.', 'Той, хто шукає в місті на кшталт Хемніца, потрапляє на окрему сторінку міста з короткою відповіддю, цінами та прямою кнопкою дзвінка чи WhatsApp.'),
      shots: [['kernbohr-ortsseite', 780, 1328, t('Ortsseite', 'Location page', 'Страница города', 'Сторінка міста')]],
    },
    {
      name: t('Preis berechnen', 'Calculate a price', 'Рассчитать цену', 'Розрахувати ціну'),
      text: t('Material, Durchmesser, Tiefe und Anzahl eingeben. Das Ergebnis zeigt jeden Posten und lässt sich als Anfrage senden oder als PDF speichern.', 'Enter material, diameter, depth and quantity. The result shows every item and can be sent as an enquiry or saved as a PDF.', 'Указываются материал, диаметр, глубина и количество. Результат показывает каждую позицию, его можно отправить как заявку или сохранить в PDF.', 'Вказуються матеріал, діаметр, глибина й кількість. Результат показує кожну позицію, його можна надіслати як заявку або зберегти в PDF.'),
      shots: [['kernbohr-rechner', 780, 1328, t('Eingabe', 'Input', 'Ввод', 'Введення')], ['kernbohr-ergebnis', 712, 1110, t('Ergebnis', 'Result', 'Результат', 'Результат')]],
    },
    {
      name: t('Fragen stellen', 'Ask questions', 'Задать вопрос', 'Поставити запитання'),
      text: t('Der KI-Assistent Kerni beantwortet Fragen zu Bohrungen, Preisen und Ablauf, auch außerhalb der Geschäftszeiten. Anfragen nimmt er nur mit Einwilligung auf.', 'The AI assistant Kerni answers questions about drilling, prices and procedure, outside business hours too. It takes enquiries only with consent.', 'ИИ-ассистент Kerni отвечает на вопросы о бурении, ценах и порядке работ, в том числе в нерабочее время. Заявки принимает только с согласия.', 'ШІ-асистент Kerni відповідає на запитання про буріння, ціни та порядок робіт, зокрема в неробочий час. Заявки приймає лише за згодою.'),
      shots: [['kernbohr-kerni', 780, 1328, t('Chat', 'Chat', 'Чат', 'Чат')]],
    },
    {
      name: t('Nichts verpassen', 'Miss nothing', 'Ничего не упустить', 'Нічого не пропустити'),
      text: t('Eine KI sortiert das Firmenpostfach. Kundenanfragen und wichtige Nachrichten kommen per Telegram aufs Handy, der Rest bleibt im Postfach. Probieren Sie es aus.', 'An AI sorts the company inbox. Customer enquiries and important messages reach the phone via Telegram, the rest stays in the inbox. Try it.', 'ИИ разбирает почту фирмы. Запросы клиентов и важные письма приходят на телефон в Telegram, остальное остаётся в ящике. Попробуйте.', 'ШІ розбирає пошту фірми. Запити клієнтів і важливі листи приходять на телефон у Telegram, решта лишається в скриньці. Спробуйте.'),
      triage: true,
    },
  ],
};

const TELEGRAM = t('Geht per Telegram aufs Handy', 'Goes to the phone via Telegram', 'Уходит на телефон в Telegram', 'Йде на телефон у Telegram');
const STAYS = t('Bleibt im Postfach, keine Störung', 'Stays in the inbox, no interruption', 'Остаётся в ящике и не отвлекает', 'Лишається в скриньці й не відволікає');

export const TRIAGE = {
  pick: t('Beispiel-E-Mail wählen', 'Pick a sample email', 'Выберите пример письма', 'Оберіть приклад листа'),
  note: t('Nachgestellte Beispiele zur Erklärung, keine echten Nachrichten. Hier läuft keine KI, gezeigt werden die Regeln des Systems.', 'Made-up examples for explanation, not real messages. No AI runs here; this shows the rules of the system.', 'Придуманные примеры для объяснения, не настоящие письма. ИИ здесь не работает: показаны правила системы.', 'Вигадані приклади для пояснення, не справжні листи. ШІ тут не працює: показано правила системи.'),
  mails: [
    [t('Drei Kernbohrungen für eine Lüftung', 'Three core holes for ventilation', 'Три отверстия под вентиляцию', 'Три отвори під вентиляцію'), t('Kundenanfrage', 'Customer enquiry', 'Запрос клиента', 'Запит клієнта'), TELEGRAM, true],
    [t('Termin auf der Baustelle verschieben', 'Rescheduling the site appointment', 'Перенос визита на стройку', 'Перенесення візиту на будову'), t('Wichtige Geschäftspost', 'Important business mail', 'Важное деловое письмо', 'Важливий діловий лист'), TELEGRAM, true],
    [t('Wir bringen Sie auf Seite 1 bei Google', 'We will get you on page 1 of Google', 'Выведем вас на первую страницу Google', 'Виведемо вас на першу сторінку Google'), t('SEO-Angebot, Spam', 'SEO offer, spam', 'SEO-предложение, спам', 'SEO-пропозиція, спам'), STAYS, false],
    [t('Newsletter: Neues in Ihrem Tarif', 'Newsletter: what is new in your plan', 'Рассылка: новое в вашем тарифе', 'Розсилка: нове у вашому тарифі'), t('Niedrige Priorität', 'Low priority', 'Низкий приоритет', 'Низький пріоритет'), STAYS, false],
    [t('Kurze Frage zu unserer Baustelle', 'Quick question about our building site', 'Короткий вопрос по нашей стройке', 'Коротке запитання щодо нашої будови'), t('Unsicher, aber mit Bezug zur Baustelle', 'Uncertain, but related to a building site', 'Неясно, но связано со стройкой', 'Неясно, але пов’язано з будовою'), t('Geht per Telegram aufs Handy, mit dem Hinweis „bitte prüfen“', 'Goes to the phone via Telegram, marked “please check”', 'Уходит в Telegram с пометкой «проверить вручную»', 'Йде в Telegram з позначкою «перевірити вручну»'), true],
  ],
  safety: t('Fällt die KI-Analyse aus, wird die E-Mail mit einem Hinweis zur manuellen Prüfung weitergeleitet.', 'If the AI analysis fails, the email is forwarded with a note to check it manually.', 'Если ИИ-анализ недоступен, письмо пересылается с просьбой проверить его вручную.', 'Якщо ШІ-аналіз недоступний, лист пересилається з проханням перевірити його вручну.'),
};

export const SCORES = [
  [t('Gesamt', 'Overall', 'Общая оценка', 'Загальна оцінка'), 93],
  ['AEO', 86],
  ['GEO', 88],
  [t('KI-Crawler', 'AI crawlers', 'ИИ-краулеры', 'ШІ-краулери'), 100],
  [t('Technik', 'Technical', 'Техника', 'Техніка'), 100],
  [t('Inhalt', 'Content', 'Контент', 'Контент'), 89],
  [t('Geschwindigkeit', 'Page speed', 'Скорость', 'Швидкість'), 99],
];
