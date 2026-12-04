// Services page ("Leistungen") in 4 languages. No prices, no client claims: only what the projects and notes on this site show.
const t = (de, en, ru, ua) => ({ de, en, ru, ua });

export const SERVICES = {
  slugs: { de: '/leistungen/', en: '/en/services/', ru: '/ru/services/', ua: '/ua/services/' },
  date: '2026-12-04',
  title: t('Leistungen: GEO, lokales SEO, KI-Assistenten, Websites | Dresden', 'Services: GEO, local SEO, AI assistants, websites | Dresden', 'Услуги: GEO, локальное SEO, ИИ-ассистенты, сайты | Дрезден', 'Послуги: GEO, локальне SEO, ШІ-асистенти, сайти | Дрезден'),
  description: t('GEO und lokales SEO, KI-Assistenten, Automatisierung und schnelle Websites für Handwerk und lokale Betriebe in Dresden und Sachsen.', 'GEO and local SEO, AI assistants, automation and fast websites for trades and local businesses in Dresden and Saxony.', 'GEO и локальное SEO, ИИ-ассистенты, автоматизация и быстрые сайты для ремесленников и местных компаний в Дрездене и Саксонии.', 'GEO та локальне SEO, ШІ-асистенти, автоматизація та швидкі сайти для ремісників і місцевих компаній у Дрездені та Саксонії.'),
  kicker: t('Leistungen · Zusammenarbeit', 'Services · Working together', 'Услуги · Сотрудничество', 'Послуги · Співпраця'),
  h1: t('Leistungen für Handwerk und lokale Betriebe', 'Services for trades and local businesses', 'Услуги для ремесленников и местных компаний', 'Послуги для ремісників і місцевих компаній'),
  lead: t('Ich helfe Betrieben, bei Google und in KI-Suchen verständlich aufzutreten, wiederkehrende Fragen zu automatisieren und mit einer schnellen Website Anfragen zu erhalten.', 'I help businesses present themselves clearly on Google and in AI search, automate repeat questions and receive enquiries through a fast website.', 'Помогаю компаниям быть понятными для Google и ИИ-поиска, автоматизировать повторяющиеся вопросы и получать заявки через быстрый сайт.', 'Допомагаю компаніям бути зрозумілими для Google та ШІ-пошуку, автоматизувати повторювані запитання й отримувати заявки через швидкий сайт.'),
  packagesH: t('Sechs Leistungen', 'Six services', 'Шесть направлений', 'Шість напрямків'),
  packages: [
    {
      title: t('GEO und lokales SEO', 'GEO and local SEO', 'GEO и локальное SEO', 'GEO та локальне SEO'),
      text: t('Strukturierte Daten, verständliche Seiten zu Leistungen und Orten, llms.txt, Google-Unternehmensprofil und Branchenverzeichnisse. Mit festen Testfragen wird dokumentiert, was sich ändert. Platzierungen oder Empfehlungen sind nicht garantierbar.', 'Structured data, clear pages on services and locations, llms.txt, Google Business Profile and trade directories. Fixed test questions document what changes. Rankings or recommendations cannot be guaranteed.', 'Структурированные данные, понятные страницы об услугах и городах, llms.txt, карточка Google и отраслевые каталоги. Изменения фиксируются по постоянному набору запросов. Позиции и рекомендации гарантировать нельзя.', 'Структуровані дані, зрозумілі сторінки про послуги та міста, llms.txt, картка Google і галузеві каталоги. Зміни фіксуються за сталим набором запитів. Позиції та рекомендації гарантувати неможливо.'),
      proof: t('Beleg: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, ein unentgeltliches Pilotprojekt in Dresden.', 'Proof: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, an unpaid pilot project in Dresden.', 'Подтверждение: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, бесплатный пилотный проект в Дрездене.', 'Підтвердження: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, безкоштовний пілотний проєкт у Дрездені.'),
    },
    {
      title: t('KI-Assistenten und Prozess-Automatisierung', 'AI assistants and process automation', 'ИИ-ассистенты и автоматизация процессов', 'ШІ-асистенти та автоматизація процесів'),
      text: t('Chat-Assistent mit Ihrem Firmenwissen, Richtpreis-Rechner mit PDF, Sortierung eingehender E-Mails und Hinweise per Telegram.', 'A chat assistant with your company knowledge, a price calculator with PDF, triage of incoming email and Telegram alerts.', 'Чат-ассистент со знаниями о вашей фирме, калькулятор цены с PDF, разбор входящей почты и уведомления в Telegram.', 'Чат-асистент зі знаннями про вашу фірму, калькулятор ціни з PDF, розбір вхідної пошти та сповіщення в Telegram.'),
      proof: t('Beleg: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, ein unentgeltliches Pilotprojekt in Dresden.', 'Proof: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, an unpaid pilot project in Dresden.', 'Подтверждение: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, бесплатный пилотный проект в Дрездене.', 'Підтвердження: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, безкоштовний пілотний проєкт у Дрездені.'),
    },
    {
      title: t('Schnelle Websites und Relaunch', 'Fast websites and relaunch', 'Быстрые сайты и перезапуск', 'Швидкі сайти та перезапуск'),
      text: t('Neubau oder Modernisierung: schnelle Ladezeit auf dem Handy, klare Wege zu Anruf, WhatsApp oder Formular und eine saubere Seitenstruktur.', 'New build or modernisation: fast loading on phones, clear routes to call, WhatsApp or form and a clean page structure.', 'Новый сайт или модернизация: быстрая загрузка на телефоне, понятный путь к звонку, WhatsApp или форме и чистая структура.', 'Новий сайт або модернізація: швидке завантаження на телефоні, зрозумілий шлях до дзвінка, WhatsApp чи форми та чиста структура.'),
      proof: t('Beleg: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, ein unentgeltliches Pilotprojekt in Dresden.', 'Proof: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, an unpaid pilot project in Dresden.', 'Подтверждение: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, бесплатный пилотный проект в Дрездене.', 'Підтвердження: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, безкоштовний пілотний проєкт у Дрездені.'),
    },
    {
      title: t('KI-Prototyp und MVP', 'AI prototype and MVP', 'ИИ-прототип и MVP', 'ШІ-прототип і MVP'),
      text: t(
        'Aus einer Idee wird ein lauffähiger Prototyp mit klarem Umfang: das Wichtigste zuerst, damit Sie früh echtes Feedback bekommen. Ein eng gefasster Prototyp dauert erfahrungsgemäß etwa 3–6 Wochen; den genauen Aufwand klären wir nach dem Erstgespräch.',
        'An idea becomes a working prototype with a clear scope: the essentials first, so you get real feedback early. A tightly scoped prototype typically takes about 3–6 weeks; we settle the exact effort after the first call.',
        'Идея превращается в работающий прототип с чётким объёмом: сначала главное, чтобы вы рано получили настоящую обратную связь. Узко очерченный прототип обычно занимает около 3–6 недель; точный объём работ уточняем после первого разговора.',
        'Ідея перетворюється на працюючий прототип із чітким обсягом: спершу головне, щоб ви рано отримали справжній зворотний зв’язок. Вузько окреслений прототип зазвичай займає близько 3–6 тижнів; точний обсяг робіт уточнюємо після першої розмови.'
      ),
      proof: t(
        'Beleg: <a href="{{path:meistermeld}}">MeisterMeld</a> (voice-first Software für Handwerker) und <a href="{{path:pflegeoasis}}">PflegeOasis</a>.',
        'Proof: <a href="{{path:meistermeld}}">MeisterMeld</a> (voice-first software for tradespeople) and <a href="{{path:pflegeoasis}}">PflegeOasis</a>.',
        'Подтверждение: <a href="{{path:meistermeld}}">MeisterMeld</a> (voice-first ПО для мастеров) и <a href="{{path:pflegeoasis}}">PflegeOasis</a>.',
        'Підтвердження: <a href="{{path:meistermeld}}">MeisterMeld</a> (voice-first ПЗ для майстрів) і <a href="{{path:pflegeoasis}}">PflegeOasis</a>.'
      ),
    },
    {
      title: t('KI-Integration mit menschlicher Kontrolle', 'AI integration with human oversight', 'Интеграция ИИ с контролем человека', 'Інтеграція ШІ з контролем людини'),
      text: t(
        'Sprachmodelle in bestehende Abläufe einbauen, ohne die Kontrolle abzugeben: Entwurf durch KI, Prüfung und Freigabe durch einen Menschen. Das passt auch zu den Transparenzpflichten der EU-KI-Verordnung.',
        'Building language models into existing workflows without giving up control: a draft by AI, review and approval by a person. This also fits the transparency duties of the EU AI Act.',
        'Встраивание языковых моделей в существующие процессы без потери контроля: черновик от ИИ, проверка и утверждение человеком. Это также соответствует требованиям прозрачности регламента ЕС об ИИ.',
        'Вбудовування мовних моделей в наявні процеси без втрати контролю: чернетка від ШІ, перевірка й затвердження людиною. Це також відповідає вимогам прозорості регламенту ЄС про ШІ.'
      ),
      proof: t(
        'Beleg: <a href="{{path:ki-content-human-in-the-loop}}">KI-Content mit Human-in-the-Loop</a>, <a href="{{path:ki-verordnung-artikel-50-checkliste}}">KI-Verordnung Artikel 50</a> und <a href="{{path:ki-rechner-routinearbeit}}">der KI-Rechner für Routinearbeit</a>.',
        'Proof: <a href="{{path:ki-content-human-in-the-loop}}">AI content with human-in-the-loop</a>, <a href="{{path:ki-verordnung-artikel-50-checkliste}}">AI Act Article 50</a> and <a href="{{path:ki-rechner-routinearbeit}}">the AI routine-work calculator</a>.',
        'Подтверждение: <a href="{{path:ki-content-human-in-the-loop}}">ИИ-контент с человеком в цикле</a>, <a href="{{path:ki-verordnung-artikel-50-checkliste}}">регламент ИИ, статья 50</a> и <a href="{{path:ki-rechner-routinearbeit}}">калькулятор ИИ и рутинной работы</a>.',
        'Підтвердження: <a href="{{path:ki-content-human-in-the-loop}}">ШІ-контент із людиною в циклі</a>, <a href="{{path:ki-verordnung-artikel-50-checkliste}}">регламент ШІ, стаття 50</a> і <a href="{{path:ki-rechner-routinearbeit}}">калькулятор ШІ та рутинної роботи</a>.'
      ),
    },
    {
      title: t('Server, Deployment und Betrieb', 'Servers, deployment and operations', 'Серверы, деплой и эксплуатация', 'Сервери, деплой та експлуатація'),
      text: t(
        'Eigener Server oder VPS mit CI/CD, sicherem Zugriff und Backups, deren Wiederherstellung getestet ist. Wer nicht alles in die Cloud großer Anbieter legen will, findet hier einen praktischen Weg.',
        'Your own server or a VPS with CI/CD, secure access and backups whose restore has been tested. Anyone who does not want everything in the big providers’ cloud will find a practical route here.',
        'Собственный сервер или VPS с CI/CD, защищённым доступом и бэкапами, восстановление которых проверено. Кто не хочет класть всё в облако крупных провайдеров, найдёт здесь практичный путь.',
        'Власний сервер або VPS із CI/CD, захищеним доступом і бекапами, відновлення яких перевірено. Хто не хоче класти все в хмару великих провайдерів, знайде тут практичний шлях.'
      ),
      proof: t(
        'Beleg: <a href="{{path:homeserver-statt-cloud}}">Raus aus der Cloud</a>, <a href="{{path:zero-trust-homelab}}">Zero Trust fürs Homelab</a> und <a href="{{path:backup-3-2-1-restore-test-homelab}}">Backup nach 3-2-1</a>.',
        'Proof: <a href="{{path:homeserver-statt-cloud}}">leaving the cloud</a>, <a href="{{path:zero-trust-homelab}}">zero trust for the homelab</a> and <a href="{{path:backup-3-2-1-restore-test-homelab}}">backup the 3-2-1 way</a>.',
        'Подтверждение: <a href="{{path:homeserver-statt-cloud}}">уход из облака</a>, <a href="{{path:zero-trust-homelab}}">Zero Trust для homelab</a> и <a href="{{path:backup-3-2-1-restore-test-homelab}}">бэкап по 3-2-1</a>.',
        'Підтвердження: <a href="{{path:homeserver-statt-cloud}}">вихід із хмари</a>, <a href="{{path:zero-trust-homelab}}">Zero Trust для homelab</a> і <a href="{{path:backup-3-2-1-restore-test-homelab}}">бекап за 3-2-1</a>.'
      ),
    },
  ],
  processH: t('So läuft die Zusammenarbeit', 'How working together goes', 'Как проходит работа', 'Як проходить робота'),
  process: [
    t('<strong>Kurz-Check (15 Minuten):</strong> Sie schicken Ihre Website, ich zeige, was auffällt. Kostenlos und unverbindlich.', '<strong>Quick check (15 minutes):</strong> you send your website, I show what stands out. Free and without obligation.', '<strong>Экспресс-аудит (15 минут):</strong> вы присылаете сайт, я показываю, что бросается в глаза. Бесплатно и без обязательств.', '<strong>Експрес-аудит (15 хвилин):</strong> ви надсилаєте сайт, я показую, що впадає в очі. Безкоштовно та без зобов’язань.'),
    t('<strong>Umfang festlegen:</strong> Was gehört in die erste Version, was bewusst nicht? Schriftlich und knapp.', '<strong>Fix the scope:</strong> what goes into the first version and what deliberately does not? In writing and short.', '<strong>Определить объём:</strong> что входит в первую версию, а что сознательно нет? Письменно и кратко.', '<strong>Визначити обсяг:</strong> що входить у першу версію, а що свідомо ні? Письмово й коротко.'),
    t('<strong>Prototyp bauen und zeigen:</strong> in kurzen Schritten, damit Sie früh sehen, ob die Richtung stimmt.', '<strong>Build and show a prototype:</strong> in short steps, so you see early whether the direction is right.', '<strong>Собрать и показать прототип:</strong> короткими шагами, чтобы вы рано увидели, верно ли направление.', '<strong>Зібрати й показати прототип:</strong> короткими кроками, щоб ви рано побачили, чи правильний напрямок.'),
    t('<strong>Live schalten und betreiben:</strong> Deployment, Backups, Überwachung; auf Wunsch mit Dokumentation der Abläufe.', '<strong>Go live and operate:</strong> deployment, backups, monitoring; documentation of the processes on request.', '<strong>Запуск и эксплуатация:</strong> деплой, бэкапы, мониторинг; по желанию с документацией процессов.', '<strong>Запуск і експлуатація:</strong> деплой, бекапи, моніторинг; за бажанням із документацією процесів.'),
  ],
  fitH: t('Was ich nicht bin', 'What I am not', 'Чем я не являюсь', 'Чим я не є'),
  fit: [
    t('Ich arbeite allein, keine Agentur mit großem Team. Das hält Abstimmung kurz, begrenzt aber den Umfang.', 'I work alone, not an agency with a large team. That keeps coordination short but limits the volume.', 'Я работаю один, а не агентство с большой командой. Это сокращает согласования, но ограничивает объём.', 'Я працюю сам, а не агенція з великою командою. Це скорочує узгодження, але обмежує обсяг.'),
    t('Preise nenne ich nach dem Erstgespräch, weil sie vom Umfang abhängen. Keine Pauschalangebote ohne Kenntnis des Projekts.', 'I quote prices after the first call because they depend on scope. No flat offers without knowing the project.', 'Цену называю после первого разговора, так как она зависит от объёма. Никаких типовых предложений, не зная проекта.', 'Ціну називаю після першої розмови, бо вона залежить від обсягу. Жодних типових пропозицій, не знаючи проєкту.'),
    t('Rechtliche Fragen (etwa zu CRA, NIS2 oder KI-Verordnung) beantwortet eine Rechtsberatung; ich zeige, was technisch dazugehört.', 'Legal questions (for example on the CRA, NIS2 or the AI Act) are for legal counsel; I show what belongs on the technical side.', 'Юридические вопросы (например, по CRA, NIS2 или регламенту об ИИ) — к юристу; я показываю, что относится к технической стороне.', 'Юридичні питання (наприклад, щодо CRA, NIS2 чи регламенту про ШІ) — до юриста; я показую, що належить до технічного боку.'),
  ],
  employersH: t('Für Arbeitgeber', 'For employers', 'Для работодателей', 'Для роботодавців'),
  employers: t(
    'Ich suche zusätzlich eine Festanstellung in der IT, mit DevOps und Platform Engineering als bestem Fit. Meinen Werdegang, offene Lücken und meine Belege habe ich in <a href="{{path:quereinstieg-devops-deutschland}}">Quereinstieg DevOps in Deutschland</a> zusammengefasst; den Lebenslauf gibt es als <a href="/resume-de.pdf">PDF (Deutsch)</a>.',
    'I am also looking for a permanent IT job, with DevOps and platform engineering as the best fit. My background, open gaps and evidence are summarised in <a href="{{path:quereinstieg-devops-deutschland}}">career change into DevOps in Germany</a>; the CV is available as a <a href="/resume-en.pdf">PDF (English)</a>.',
    'Дополнительно я ищу постоянную работу в ИТ, лучше всего подходят DevOps и Platform Engineering. Путь, пробелы и подтверждения собраны в заметке <a href="{{path:quereinstieg-devops-deutschland}}">Переход в DevOps в Германии</a>; резюме доступно в виде <a href="/resume-en.pdf">PDF (на английском)</a>.',
    'Додатково я шукаю постійну роботу в ІТ, найкраще підходять DevOps і Platform Engineering. Шлях, прогалини й підтвердження зібрано в нотатці <a href="{{path:quereinstieg-devops-deutschland}}">Перехід у DevOps у Німеччині</a>; резюме доступне як <a href="/resume-en.pdf">PDF (англійською)</a>.'
  ),
  ctaH: t('Kostenlosen Kurz-Check anfragen', 'Request a free quick check', 'Запросить бесплатный экспресс-аудит', 'Замовити безкоштовний експрес-аудит'),
  ctaP: t('Schicken Sie mir Ihre Website und kurz, was Sie verbessern möchten.', 'Send me your website and briefly what you would like to improve.', 'Пришлите адрес сайта и коротко, что хотите улучшить.', 'Надішліть адресу сайту й коротко, що хочете покращити.'),
  ctaBtn: t('Zum Kurz-Check', 'To the quick check', 'К экспресс-аудиту', 'До експрес-аудиту'),
};
