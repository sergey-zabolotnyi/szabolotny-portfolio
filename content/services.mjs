// Services page ("Leistungen") in 4 languages. No prices, no client claims: only what the projects and notes on this site show.
const t = (de, en, ru, ua) => ({ de, en, ru, ua });

export const SERVICES = {
  slugs: { de: '/leistungen/', en: '/en/services/', ru: '/ru/services/', ua: '/ua/services/' },
  date: '2026-12-04',
  title: t('Webdesign, SEO & GEO für Handwerker in Dresden | Leistungen & Preise', 'Services: web design, SEO, GEO & AI chatbots | Dresden', 'Услуги: создание сайтов, SEO, GEO и чат-боты для бизнеса в Германии', 'Послуги: створення сайтів, SEO, GEO та чат-боти для бізнесу в Німеччині'),
  description: t('GEO und lokales SEO, KI-Assistenten, Automatisierung und schnelle Websites für Handwerk und lokale Betriebe in Dresden und Sachsen.', 'GEO and local SEO, AI assistants, automation and fast websites for trades and local businesses in Dresden and Saxony.', 'GEO и локальное SEO, ИИ-ассистенты, автоматизация и быстрые сайты для ремесленников и местных компаний в Дрездене и Саксонии.', 'GEO та локальне SEO, ШІ-асистенти, автоматизація та швидкі сайти для ремісників і місцевих компаній у Дрездені та Саксонії.'),
  kicker: t('Leistungen · Zusammenarbeit', 'Services · Working together', 'Услуги · Сотрудничество', 'Послуги · Співпраця'),
  h1: t('Websites, SEO und GEO für Handwerk und lokale Betriebe', 'Websites, SEO and GEO for trades and local businesses', 'Сайты, SEO и GEO для мастеров и малого бизнеса в Германии', 'Сайти, SEO та GEO для майстрів і малого бізнесу в Німеччині'),
  lead: t('Ich helfe Betrieben, bei Google und in KI-Suchen verständlich aufzutreten, wiederkehrende Fragen zu automatisieren und mit einer schnellen Website Anfragen zu erhalten.', 'I help businesses present themselves clearly on Google and in AI search, automate repeat questions and receive enquiries through a fast website.', 'Помогаю компаниям быть понятными для Google и ИИ-поиска, автоматизировать повторяющиеся вопросы и получать заявки через быстрый сайт.', 'Допомагаю компаніям бути зрозумілими для Google та ШІ-пошуку, автоматизувати повторювані запитання й отримувати заявки через швидкий сайт.'),
  packagesH: t('Für Handwerk und lokale Betriebe', 'For trades and local businesses', 'Для ремесленных и местных компаний', 'Для ремісничих і місцевих компаній'),
  moreH: t('Für Unternehmen und Gründer', 'For companies and founders', 'Для компаний и основателей', 'Для компаній і засновників'),
  moreLead: t('Neben Websites für lokale Betriebe baue ich Prototypen, binde KI in bestehende Abläufe ein und betreibe Server. Preise nach Angebot.', 'Besides websites for local businesses I build prototypes, integrate AI into existing workflows and run servers. Prices on request.', 'Кроме сайтов для местных компаний, я делаю прототипы, встраиваю ИИ в существующие процессы и поддерживаю серверы. Цены по запросу.', 'Окрім сайтів для місцевих компаній, я роблю прототипи, вбудовую ШІ в наявні процеси та підтримую сервери. Ціни за запитом.'),
  pricesH: t('Einstiegspreise', 'Starting prices', 'Стартовые цены', 'Стартові ціни'),
  pricesCol: [t('Leistung', 'Service', 'Услуга', 'Послуга'), t('Preis', 'Price', 'Цена', 'Ціна')],
  pricesAll: t('Alle Preise', 'All prices', 'Все цены', 'Усі ціни'),
  pricesNote: t('Einstiegspreise für einen klar umrissenen Umfang. Den genauen Preis nennt das schriftliche Angebot nach dem Kurz-Check, bevor Arbeit anfällt. Kosten beim KI-Anbieter (Nutzung des Sprachmodells) kommen nach Verbrauch dazu; ich schätze sie vorher.', 'Starting prices for a clearly defined scope. The exact price is in the written quote after the quick check, before any work starts. Costs at the AI provider (language model usage) are added by consumption; I estimate them in advance.', 'Стартовые цены для чётко очерченного объёма. Точную цену называет письменное предложение после экспресс-аудита, до начала работы. Расходы у ИИ-провайдера (использование языковой модели) добавляются по факту; я оцениваю их заранее.', 'Стартові ціни для чітко окресленого обсягу. Точну ціну називає письмова пропозиція після експрес-аудиту, до початку роботи. Витрати в ШІ-провайдера (використання мовної моделі) додаються за фактом; я оцінюю їх заздалегідь.'),
  packages: [
    {
      more: ['geo-optimierung', 'lokales-seo-dresden'],
      title: t('GEO und lokales SEO', 'GEO and local SEO', 'GEO и локальное SEO', 'GEO та локальне SEO'),
      text: t('Strukturierte Daten, verständliche Seiten zu Leistungen und Orten, llms.txt, Google-Unternehmensprofil und Branchenverzeichnisse. Mit festen Testfragen wird dokumentiert, was sich ändert. Platzierungen oder Empfehlungen sind nicht garantierbar.', 'Structured data, clear pages on services and locations, llms.txt, Google Business Profile and trade directories. Fixed test questions document what changes. Rankings or recommendations cannot be guaranteed.', 'Структурированные данные, понятные страницы об услугах и городах, llms.txt, карточка Google и отраслевые каталоги. Изменения фиксируются по постоянному набору запросов. Позиции и рекомендации гарантировать нельзя.', 'Структуровані дані, зрозумілі сторінки про послуги та міста, llms.txt, картка Google і галузеві каталоги. Зміни фіксуються за сталим набором запитів. Позиції та рекомендації гарантувати неможливо.'),
      proof: t('Beleg: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, ein unentgeltliches Pilotprojekt in Dresden.', 'Proof: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, an unpaid pilot project in Dresden.', 'Подтверждение: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, бесплатный пилотный проект в Дрездене.', 'Підтвердження: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, безкоштовний пілотний проєкт у Дрездені.'),
    },
    {
      more: ['ki-assistent-website'],
      title: t('KI-Assistenten und Prozess-Automatisierung', 'AI assistants and process automation', 'ИИ-ассистенты и автоматизация процессов', 'ШІ-асистенти та автоматизація процесів'),
      text: t('Chat-Assistent mit Ihrem Firmenwissen, Richtpreis-Rechner mit PDF, Sortierung eingehender E-Mails und Hinweise per Telegram.', 'A chat assistant with your company knowledge, a price calculator with PDF, triage of incoming email and Telegram alerts.', 'Чат-ассистент со знаниями о вашей фирме, калькулятор цены с PDF, разбор входящей почты и уведомления в Telegram.', 'Чат-асистент зі знаннями про вашу фірму, калькулятор ціни з PDF, розбір вхідної пошти та сповіщення в Telegram.'),
      proof: t('Beleg: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, ein unentgeltliches Pilotprojekt in Dresden.', 'Proof: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, an unpaid pilot project in Dresden.', 'Подтверждение: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, бесплатный пилотный проект в Дрездене.', 'Підтвердження: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, безкоштовний пілотний проєкт у Дрездені.'),
    },
    {
      more: ['website-handwerk'],
      title: t('Schnelle Websites und Relaunch', 'Fast websites and relaunch', 'Быстрые сайты и перезапуск', 'Швидкі сайти та перезапуск'),
      text: t('Neubau oder Modernisierung: schnelle Ladezeit auf dem Handy, klare Wege zu Anruf, WhatsApp oder Formular und eine saubere Seitenstruktur.', 'New build or modernisation: fast loading on phones, clear routes to call, WhatsApp or form and a clean page structure.', 'Новый сайт или модернизация: быстрая загрузка на телефоне, понятный путь к звонку, WhatsApp или форме и чистая структура.', 'Новий сайт або модернізація: швидке завантаження на телефоні, зрозумілий шлях до дзвінка, WhatsApp чи форми та чиста структура.'),
      proof: t('Beleg: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, ein unentgeltliches Pilotprojekt in Dresden.', 'Proof: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, an unpaid pilot project in Dresden.', 'Подтверждение: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, бесплатный пилотный проект в Дрездене.', 'Підтвердження: <a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, безкоштовний пілотний проєкт у Дрездені.'),
    },
    { group: 'firma',
      title: t('KI-Prototyp und MVP', 'AI prototype and MVP', 'ИИ-прототип и MVP', 'ШІ-прототип і MVP'),
      text: t(
        'Aus einer Idee wird ein lauffähiger Prototyp mit klarem Umfang: das Wichtigste zuerst, damit Sie früh echtes Feedback bekommen. Ein eng gefasster Prototyp dauert erfahrungsgemäß etwa 3–6 Wochen; den genauen Aufwand klären wir schriftlich, nachdem Sie die Idee beschrieben haben.',
        'An idea becomes a working prototype with a clear scope: the essentials first, so you get real feedback early. A tightly scoped prototype typically takes about 3–6 weeks; we settle the exact effort in writing once you have described the idea.',
        'Идея превращается в работающий прототип с чётким объёмом: сначала главное, чтобы вы рано получили настоящую обратную связь. Узко очерченный прототип обычно занимает около 3–6 недель; точный объём работ уточняем письменно, после того как вы опишете идею.',
        'Ідея перетворюється на працюючий прототип із чітким обсягом: спершу головне, щоб ви рано отримали справжній зворотний зв’язок. Вузько окреслений прототип зазвичай займає близько 3–6 тижнів; точний обсяг робіт уточнюємо письмово, після того як ви опишете ідею.'
      ),
      proof: t(
        'Beleg: <a href="{{path:meistermeld}}">MeisterMeld</a> (voice-first Software für Handwerker) und <a href="{{path:pflegeoasis}}">PflegeOasis</a>.',
        'Proof: <a href="{{path:meistermeld}}">MeisterMeld</a> (voice-first software for tradespeople) and <a href="{{path:pflegeoasis}}">PflegeOasis</a>.',
        'Подтверждение: <a href="{{path:meistermeld}}">MeisterMeld</a> (voice-first ПО для мастеров) и <a href="{{path:pflegeoasis}}">PflegeOasis</a>.',
        'Підтвердження: <a href="{{path:meistermeld}}">MeisterMeld</a> (voice-first ПЗ для майстрів) і <a href="{{path:pflegeoasis}}">PflegeOasis</a>.'
      ),
    },
    { group: 'firma',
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
    { group: 'firma',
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
    t('<strong>Kurz-Check (15 Minuten):</strong> Sie schicken Ihre Website, ich schicke Ihnen schriftlich, was auffällt. Kostenlos und unverbindlich.', '<strong>Quick check (15 minutes):</strong> you send your website, I send you in writing what stands out. Free and without obligation.', '<strong>Экспресс-аудит (15 минут):</strong> вы присылаете сайт, я письменно присылаю, что бросается в глаза. Бесплатно и без обязательств.', '<strong>Експрес-аудит (15 хвилин):</strong> ви надсилаєте сайт, я письмово надсилаю, що впадає в очі. Безкоштовно та без зобов’язань.'),
    t('<strong>Umfang festlegen:</strong> Was gehört in die erste Version, was bewusst nicht? Schriftlich und knapp, damit keine Aufgabe verloren geht und Missverständnisse früh auffallen.', '<strong>Fix the scope:</strong> what goes into the first version and what deliberately does not? In writing and short, so no task gets lost and misunderstandings surface early.', '<strong>Определить объём:</strong> что входит в первую версию, а что сознательно нет? Письменно и кратко, чтобы задачи не терялись и недопонимания были видны сразу.', '<strong>Визначити обсяг:</strong> що входить у першу версію, а що свідомо ні? Письмово й коротко, щоб задачі не губилися і непорозуміння було видно одразу.'),
    t('<strong>Prototyp bauen und zeigen:</strong> in kurzen Schritten, damit Sie früh sehen, ob die Richtung stimmt.', '<strong>Build and show a prototype:</strong> in short steps, so you see early whether the direction is right.', '<strong>Собрать и показать прототип:</strong> короткими шагами, чтобы вы рано увидели, верно ли направление.', '<strong>Зібрати й показати прототип:</strong> короткими кроками, щоб ви рано побачили, чи правильний напрямок.'),
    t('<strong>Live schalten und betreiben:</strong> Deployment, Backups, Überwachung; auf Wunsch mit Dokumentation der Abläufe.', '<strong>Go live and operate:</strong> deployment, backups, monitoring; documentation of the processes on request.', '<strong>Запуск и эксплуатация:</strong> деплой, бэкапы, мониторинг; по желанию с документацией процессов.', '<strong>Запуск і експлуатація:</strong> деплой, бекапи, моніторинг; за бажанням із документацією процесів.'),
  ],
  fitH: t('Was ich nicht bin', 'What I am not', 'Чем я не являюсь', 'Чим я не є'),
  fit: [
    t('Ich arbeite allein, keine Agentur mit großem Team. Das hält Abstimmung kurz, begrenzt aber den Umfang.', 'I work alone, not an agency with a large team. That keeps coordination short but limits the volume.', 'Я работаю один, а не агентство с большой командой. Это сокращает согласования, но ограничивает объём.', 'Я працюю сам, а не агенція з великою командою. Це скорочує узгодження, але обмежує обсяг.'),
    t('Die Einstiegspreise oben gelten für einen klar umrissenen Umfang. Was darüber hinausgeht, steht vorher im schriftlichen Angebot, nicht erst auf der Rechnung.', 'The starting prices above apply to a clearly defined scope. Anything beyond that is in the written quote beforehand, not a surprise on the invoice.', 'Стартовые цены выше действуют для чётко очерченного объёма. Всё, что сверх него, заранее указано в письменном предложении, а не появляется только в счёте.', 'Стартові ціни вище діють для чітко окресленого обсягу. Усе, що понад нього, заздалегідь зазначено в письмовій пропозиції, а не з’являється лише в рахунку.'),
    t('Rechtliche Fragen (etwa zu CRA, NIS2 oder KI-Verordnung) beantwortet eine Rechtsberatung; ich zeige, was technisch dazugehört.', 'Legal questions (for example on the CRA, NIS2 or the AI Act) are for legal counsel; I show what belongs on the technical side.', 'Юридические вопросы (например, по CRA, NIS2 или регламенту об ИИ) — к юристу; я показываю, что относится к технической стороне.', 'Юридичні питання (наприклад, щодо CRA, NIS2 чи регламенту про ШІ) — до юриста; я показую, що належить до технічного боку.'),
  ],
  faqH: t('Häufige Fragen zur Zusammenarbeit', 'Frequently asked questions about working together', 'Частые вопросы о сотрудничестве', 'Часті запитання про співпрацю'),
  faq: [
    [
      t('Was ist der Unterschied zwischen SEO und GEO?', 'What is the difference between SEO and GEO?', 'Чем SEO отличается от GEO?', 'Чим SEO відрізняється від GEO?'),
      t(
        'SEO sorgt dafür, dass Ihre Seiten in der Google-Suche gefunden werden. GEO (Generative Engine Optimization) sorgt dafür, dass KI-Suchen wie ChatGPT, Perplexity oder Google AI Overviews Ihre Angaben verstehen und als Quelle nennen können. Beides baut auf derselben Grundlage auf: klare Seiten zu Leistungen und Orten, strukturierte Daten und überall gleiche Firmendaten.',
        'SEO makes sure your pages are found in Google Search. GEO (Generative Engine Optimization) makes sure AI search tools such as ChatGPT, Perplexity or Google AI Overviews understand your information and can cite it as a source. Both rest on the same foundation: clear pages on services and locations, structured data and the same company details everywhere.',
        'SEO отвечает за то, чтобы ваши страницы находились в поиске Google. GEO (Generative Engine Optimization) — за то, чтобы ИИ-поиск вроде ChatGPT, Perplexity или Google AI Overviews понимал ваши данные и мог ссылаться на них как на источник. Основа у обоих одна: понятные страницы об услугах и местах работы, структурированные данные и везде одинаковые данные компании.',
        'SEO відповідає за те, щоб ваші сторінки знаходилися в пошуку Google. GEO (Generative Engine Optimization) — за те, щоб ШІ-пошук на кшталт ChatGPT, Perplexity чи Google AI Overviews розумів ваші дані й міг посилатися на них як на джерело. Основа в обох одна: зрозумілі сторінки про послуги та місця роботи, структуровані дані й скрізь однакові дані компанії.'
      ),
    ],
    [
      t('Wie schnell sieht man Ergebnisse in der Google-Suche?', 'How quickly do results show in Google Search?', 'Как быстро виден результат в поиске Google?', 'Як швидко видно результат у пошуку Google?'),
      t(
        'Das hängt von Branche, Wettbewerb und Ausgangslage ab, eine Garantie gibt es nicht. Beim <a href="{{path:kernbohr-expert}}">Pilotprojekt Kernbohr-Expert</a> stiegen die Klicks aus der Google-Suche in den ersten Wochen nach dem Relaunch deutlich: 7 Klicks in den 28 Tagen davor, 318 in den 28 Tagen danach und 427 in den letzten 28 Tagen (15.11.–12.12.2026, Search Console).',
        'It depends on the industry, the competition and the starting point; there is no guarantee. In the <a href="{{path:kernbohr-expert}}">Kernbohr-Expert pilot project</a>, clicks from Google Search rose clearly in the first weeks after the relaunch: 7 clicks in the 28 days before, 318 in the 28 days after and 427 in the last 28 days (15 Nov – 12 Dec 2026, Search Console).',
        'Зависит от отрасли, конкуренции и исходной ситуации, гарантий нет. В <a href="{{path:kernbohr-expert}}">пилотном проекте Kernbohr-Expert</a> клики из поиска Google заметно выросли в первые недели после перезапуска: 7 кликов за 28 дней до, 318 за 28 дней после и 427 за последние 28 дней (15.11–12.12.2026, Search Console).',
        'Залежить від галузі, конкуренції та вихідної ситуації, гарантій немає. У <a href="{{path:kernbohr-expert}}">пілотному проєкті Kernbohr-Expert</a> кліки з пошуку Google помітно зросли в перші тижні після перезапуску: 7 кліків за 28 днів до, 318 за 28 днів після і 427 за останні 28 днів (15.11–12.12.2026, Search Console).'
      ),
    ],
    [
      t('Was kostet die Zusammenarbeit?', 'What does working together cost?', 'Сколько стоит сотрудничество?', 'Скільки коштує співпраця?'),
      t(
        'Der Kurz-Check ist kostenlos. Ein GEO- und SEO-Check mit schriftlichem Maßnahmenplan beginnt bei 249 €, eine Website für einen Handwerksbetrieb bei 1.200 €, ein KI-Chat-Assistent bei 490 €, laufende Betreuung bei 149 € im Monat. Den genauen Preis nennt das schriftliche Angebot nach dem Kurz-Check, bevor Arbeit anfällt.',
        'The quick check is free. A GEO and SEO check with a written action plan starts at €249, a website for a trades business at €1,200, an AI chat assistant at €490, ongoing support at €149 a month. The exact price is in the written quote after the quick check, before any work starts.',
        'Экспресс-аудит бесплатный. GEO- и SEO-проверка с письменным планом мер — от 249 €, сайт для ремесленной компании — от 1 200 €, ИИ-чат-ассистент — от 490 €, постоянная поддержка — от 149 € в месяц. Точную цену называет письменное предложение после экспресс-аудита, до начала работы.',
        'Експрес-аудит безкоштовний. GEO- та SEO-перевірка з письмовим планом заходів — від 249 €, сайт для ремісничої компанії — від 1 200 €, ШІ-чат-асистент — від 490 €, постійна підтримка — від 149 € на місяць. Точну ціну називає письмова пропозиція після експрес-аудиту, до початку роботи.',
      ),
    ],
    [
      t('Was brauche ich dafür von meiner Seite?', 'What do I need to provide?', 'Что для этого нужно от меня?', 'Що для цього потрібно від мене?'),
      t(
        'Zugang zu Website, Domain und Google-Unternehmensprofil, Ihre Preisliste oder Preisspanne, echte Fotos von Ihrer Arbeit und eine Stunde für Fragen zu Leistungen und Einsatzgebiet. Texte schreibe ich, Sie prüfen sie auf fachliche Richtigkeit.',
        'Access to your website, domain and Google Business Profile, your price list or price range, real photos of your work and an hour for questions about services and service area. I write the texts; you check them for technical accuracy.',
        'Доступ к сайту, домену и карточке Google, ваш прайс-лист или диапазон цен, настоящие фото ваших работ и час на вопросы об услугах и районе работы. Тексты пишу я, вы проверяете их по существу.',
        'Доступ до сайту, домену та картки Google, ваш прайс-лист або діапазон цін, справжні фото ваших робіт і година на запитання про послуги та район роботи. Тексти пишу я, ви перевіряєте їх по суті.'
      ),
    ],
  ],
  ctaH: t('Kostenlosen Kurz-Check anfragen', 'Request a free quick check', 'Запросить бесплатный экспресс-аудит', 'Замовити безкоштовний експрес-аудит'),
  ctaP: t('Schicken Sie mir Ihre Website und kurz, was Sie verbessern möchten.', 'Send me your website and briefly what you would like to improve.', 'Пришлите адрес сайта и коротко, что хотите улучшить.', 'Надішліть адресу сайту й коротко, що хочете покращити.'),
  ctaBtn: t('Zum Kurz-Check', 'To the quick check', 'К экспресс-аудиту', 'До експрес-аудиту'),
};

// Einstiegspreise (Stand Dezember 2026). Bewusst am unteren Rand für Sachsen; Anpassung nur hier.
// unit: 'once' | 'month' | 'free'. pages: Leistungsseiten, auf denen die Zeile erscheint.
export const PRICES = [
  { id: 'check', amount: 0, unit: 'free', pages: [], label: t('Kurz-Check (15 Minuten): Ihre Sichtbarkeit bei Google und in KI-Suchen', 'Quick check (15 minutes): your visibility on Google and in AI search', 'Экспресс-аудит (15 минут): ваша видимость в Google и ИИ-поиске', 'Експрес-аудит (15 хвилин): ваша видимість у Google та ШІ-пошуку') },
  { id: 'audit', amount: 249, unit: 'once', pages: ['geo-optimierung', 'lokales-seo-dresden', 'russischsprachige-betriebe'], label: t('GEO- und SEO-Check mit schriftlichem Maßnahmenplan', 'GEO and SEO check with a written action plan', 'GEO- и SEO-проверка с письменным планом мер', 'GEO- та SEO-перевірка з письмовим планом заходів') },
  { id: 'website', amount: 1200, unit: 'once', pages: ['website-handwerk', 'russischsprachige-betriebe'], label: t('Website für einen Handwerksbetrieb: bis 8 Seiten, schnell auf dem Handy, strukturierte Daten, Google-Unternehmensprofil', 'Website for a trades business: up to 8 pages, fast on mobile, structured data, Google Business Profile', 'Сайт для ремесленной компании: до 8 страниц, быстрый на телефоне, структурированные данные, профиль Google', 'Сайт для ремісничої компанії: до 8 сторінок, швидкий на телефоні, структуровані дані, профіль Google') },
  { id: 'assistant', amount: 490, unit: 'once', pages: ['ki-assistent-website', 'russischsprachige-betriebe'], label: t('KI-Chat-Assistent mit Ihrem Firmenwissen für eine bestehende Website', 'AI chat assistant with your company knowledge for an existing website', 'ИИ-чат-ассистент со знаниями о вашей компании для существующего сайта', 'ШІ-чат-асистент зі знаннями про вашу компанію для наявного сайту') },
  { id: 'calculator', amount: 490, unit: 'once', pages: ['website-handwerk', 'ki-assistent-website'], label: t('Richtpreis-Rechner mit PDF nach Ihrer Preisliste', 'Price estimate calculator with PDF from your price list', 'Калькулятор ориентировочной цены с PDF по вашему прайсу', 'Калькулятор орієнтовної ціни з PDF за вашим прайсом') },
  { id: 'care', amount: 149, unit: 'month', pages: ['geo-optimierung', 'lokales-seo-dresden', 'russischsprachige-betriebe'], label: t('Betreuung: lokales SEO, kleine Änderungen, Statistik; monatlich kündbar', 'Ongoing support: local SEO, small changes, statistics; cancel monthly', 'Поддержка: локальное SEO, мелкие правки, статистика; отмена в любой месяц', 'Підтримка: локальне SEO, дрібні правки, статистика; скасування будь-якого місяця') },
];

const NUM = { de: 'de-DE', en: 'en-GB', ru: 'ru-RU', ua: 'uk-UA' };
export function priceText(p, lang) {
  if (p.unit === 'free') return { de: 'kostenlos', en: 'free', ru: 'бесплатно', ua: 'безкоштовно' }[lang];
  const n = new Intl.NumberFormat(NUM[lang]).format(p.amount).replace(/\s/g, '\u00a0');
  const base = { de: `ab ${n} €`, en: `from €${n}`, ru: `от ${n} €`, ua: `від ${n} €` }[lang];
  return p.unit === 'month' ? base + { de: ' / Monat', en: ' / month', ru: ' / мес.', ua: ' / міс.' }[lang] : base;
}
