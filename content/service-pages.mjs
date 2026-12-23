// Einzelseiten für Leistungen (/leistungen/<slug>/), je eine Suchabsicht. 4 Sprachen.
// Regeln wie in services.mjs: keine Preise, keine erfundenen Kundenzahlen. Belege nur aus der Fallstudie Kernbohr-Expert
// (Search Console vom 04.12.2026) und den Projekten auf dieser Website.
import { KERNBOHR_CHART, SHOT_CALC, SHOT_RESULT, SHOT_CHAT, SHOT_CITY, SHOT_XRAY, duo, wide } from './visuals.mjs';
const t = (de, en, ru, ua) => ({ de, en, ru, ua });
const P = (de, en, ru, ua) => ({ p: t(de, en, ru, ua) });
const H = (de, en, ru, ua) => ({ h2: t(de, en, ru, ua) });
const LOCAL_CITIES = ['Dresden', 'Radebeul', 'Coswig', 'Meißen', 'Moritzburg', 'Radeburg', 'Großenhain', 'Riesa', 'Freital', 'Tharandt', 'Wilsdruff', 'Dippoldiswalde', 'Pirna', 'Heidenau', 'Bad Schandau', 'Sebnitz', 'Stolpen', 'Radeberg', 'Ottendorf-Okrilla', 'Bischofswerda', 'Kamenz', 'Bautzen', 'Hoyerswerda', 'Görlitz', 'Zittau', 'Freiberg', 'Chemnitz', 'Leipzig'];

const KERNBOHR_ZAHLEN = t(
  'Google Search Console, je 28 Tage: 7 Klicks mit der alten WordPress-Seite, 318 Klicks in den ersten 28 Tagen nach dem Relaunch im November 2026, 427 Klicks in den letzten 28 Tagen (15.11.–12.12.2026).',
  'Google Search Console, 28 days each: 7 clicks with the old WordPress site, 318 clicks in the first 28 days after the relaunch in November 2026, 427 clicks in the last 28 days (15 Nov – 12 Dec 2026).',
  'Google Search Console, по 28 дней: 7 кликов со старым сайтом на WordPress, 318 кликов за первые 28 дней после перезапуска в ноябре 2026, 427 кликов за последние 28 дней (15.11–12.12.2026).',
  'Google Search Console, по 28 днів: 7 кліків зі старим сайтом на WordPress, 318 кліків за перші 28 днів після перезапуску в листопаді 2026, 427 кліків за останні 28 днів (15.11–12.12.2026).'
);

export const SERVICE_PAGES = [
  // ───────────────────────────────────────────────────────── GEO
  {
    slug: 'geo-optimierung',
    serviceType: 'Generative Engine Optimization',
    name: t('GEO-Optimierung', 'GEO optimisation', 'GEO-оптимизация', 'GEO-оптимізація'),
    title: t(
      'GEO-Optimierung Dresden: in ChatGPT & KI-Suchen gefunden werden | ab 249 €',
      'GEO optimisation Dresden: visibility in ChatGPT & AI search | from €249',
      'GEO-оптимизация: как попасть в ответы ChatGPT и ИИ-поиска | Германия, от 249 €',
      'GEO-оптимізація: як потрапити у відповіді ChatGPT і ШІ-пошуку | Німеччина, від 249 €'
    ),
    description: t(
      'GEO-Optimierung (KI-SEO) für Handwerk und lokale Betriebe: damit ChatGPT, Gemini, Perplexity und Google AI Overviews Ihren Betrieb verstehen und nennen können.',
      'GEO for trades and local businesses: preparing website, data and profiles so that ChatGPT, Perplexity and Google AI Overviews understand your business and can name it.',
      'GEO-оптимизация (SEO для ИИ) для мастеров и малого бизнеса в Германии: чтобы ChatGPT, Gemini, Perplexity и Google AI Overviews понимали и называли вашу фирму.',
      'GEO-оптимізація (SEO для ШІ) для майстрів і малого бізнесу в Німеччині: щоб ChatGPT, Gemini, Perplexity і Google AI Overviews розуміли й називали вашу фірму.'
    ),
    h1: t('GEO-Optimierung in Dresden: damit KI-Suchen Ihren Betrieb nennen', 'GEO optimisation in Dresden: so that AI search names your business', 'GEO-оптимизация: чтобы ChatGPT и ИИ-поиск называли вашу фирму', 'GEO-оптимізація: щоб ChatGPT і ШІ-пошук називали вашу фірму'),
    lead: t(
      'GEO (Generative Engine Optimization) heißt: Ihre Website, Ihre Daten und Ihre Profile so aufbereiten, dass ChatGPT, Perplexity oder Google AI Overviews verstehen, was Sie anbieten, wo und zu welchen Bedingungen, und Sie als Quelle nennen können.',
      'GEO (Generative Engine Optimization) means preparing your website, data and profiles so that ChatGPT, Perplexity or Google AI Overviews understand what you offer, where and on what terms, and can cite you as a source.',
      'GEO (Generative Engine Optimization) — это подготовка сайта, данных и профилей так, чтобы ChatGPT, Perplexity или Google AI Overviews понимали, что вы предлагаете, где и на каких условиях, и могли указать вас как источник.',
      'GEO (Generative Engine Optimization) — це підготовка сайту, даних і профілів так, щоб ChatGPT, Perplexity чи Google AI Overviews розуміли, що ви пропонуєте, де й на яких умовах, і могли вказати вас як джерело.'
    ),
    body: [
      H('Was zur GEO-Optimierung gehört', 'What GEO optimisation includes', 'Что входит в GEO-оптимизацию', 'Що входить у GEO-оптимізацію'),
      {
        ul: [
          t('<strong>GEO-Audit:</strong> Bewertung von Zitierfähigkeit, Daten, Technik und Präsenz außerhalb der Website, mit Liste konkreter Fehler', '<strong>GEO audit:</strong> assessment of citability, data, technical setup and presence beyond the website, with a list of concrete errors', '<strong>GEO-аудит:</strong> оценка цитируемости, данных, техники и присутствия вне сайта со списком конкретных ошибок', '<strong>GEO-аудит:</strong> оцінка цитованості, даних, техніки та присутності поза сайтом зі списком конкретних помилок'),
          t('<strong>Direkte Antworten</strong> auf die Fragen Ihrer Kunden: Was kostet es, wie läuft es ab, wo sind Sie im Einsatz', '<strong>Direct answers</strong> to your customers’ questions: what it costs, how it works, where you operate', '<strong>Прямые ответы</strong> на вопросы ваших клиентов: сколько стоит, как проходит, где вы работаете', '<strong>Прямі відповіді</strong> на запитання ваших клієнтів: скільки коштує, як відбувається, де ви працюєте'),
          t('<strong>Strukturierte Daten</strong> (Schema.org) für Betrieb, Leistungen, Preise und häufige Fragen, aus denselben Daten wie die sichtbare Seite', '<strong>Structured data</strong> (Schema.org) for the business, services, prices and FAQs, generated from the same data as the visible page', '<strong>Структурированные данные</strong> (Schema.org) о фирме, услугах, ценах и частых вопросах — из тех же данных, что и видимая страница', '<strong>Структуровані дані</strong> (Schema.org) про фірму, послуги, ціни й часті запитання — з тих самих даних, що й видима сторінка'),
          t('<strong>llms.txt</strong> und Zugang für KI-Crawler in der robots.txt', '<strong>llms.txt</strong> and access for AI crawlers in robots.txt', '<strong>llms.txt</strong> и доступ для ИИ-краулеров в robots.txt', '<strong>llms.txt</strong> і доступ для ШІ-краулерів у robots.txt'),
          t('<strong>Bing Webmaster Tools und IndexNow:</strong> ChatGPT-Suche und Microsoft Copilot greifen unter anderem auf den Bing-Index zurück', '<strong>Bing Webmaster Tools and IndexNow:</strong> ChatGPT search and Microsoft Copilot draw on the Bing index, among other sources', '<strong>Bing Webmaster Tools и IndexNow:</strong> поиск ChatGPT и Microsoft Copilot опираются в том числе на индекс Bing', '<strong>Bing Webmaster Tools та IndexNow:</strong> пошук ChatGPT і Microsoft Copilot спираються зокрема на індекс Bing'),
          t('<strong>Gleiche Firmendaten überall:</strong> Website, Google-Unternehmensprofil, Verzeichnisse, YouTube', '<strong>The same company details everywhere:</strong> website, Google Business Profile, directories, YouTube', '<strong>Одинаковые данные везде:</strong> сайт, карточка Google, каталоги, YouTube', '<strong>Однакові дані скрізь:</strong> сайт, картка Google, каталоги, YouTube'),
        ],
      },
      wide(SHOT_XRAY, t('Was KI-Suchen lesen: strukturierte Daten von kernbohr-expert.de über der sichtbaren Seite', 'What AI search reads: structured data of kernbohr-expert.de on top of the visible page', 'Что читает ИИ-поиск: структурированные данные kernbohr-expert.de поверх видимой страницы', 'Що читає ШІ-пошук: структуровані дані kernbohr-expert.de поверх видимої сторінки')),
      H('Beispiel aus der Praxis', 'Example from practice', 'Пример из практики', 'Приклад із практики'),
      P(
        'Beim <a href="{{path:kernbohr-expert}}">Pilotprojekt Kernbohr-Expert</a> in Dresden fand das GEO-Audit unter anderem falsche Preisbeispiele, sechs fast gleiche Ortsseiten und zwei verschiedene E-Mail-Adressen. Was genau gefunden und geändert wurde, steht in der Notiz <a href="{{path:geo-audit-handwerksbetrieb}}">GEO-Audit eines Handwerksbetriebs</a>.',
        'In the <a href="{{path:kernbohr-expert}}">Kernbohr-Expert pilot project</a> in Dresden, the GEO audit found wrong price examples, six almost identical location pages and two different email addresses, among other things. What exactly was found and changed is in the note <a href="{{path:geo-audit-handwerksbetrieb}}">GEO audit of a trades business</a>.',
        'В <a href="{{path:kernbohr-expert}}">пилотном проекте Kernbohr-Expert</a> в Дрездене GEO-аудит нашёл, среди прочего, неверные примеры цен, шесть почти одинаковых страниц городов и два разных e-mail. Что именно нашли и изменили — в заметке <a href="{{path:geo-audit-handwerksbetrieb}}">GEO-аудит ремесленной компании</a>.',
        'У <a href="{{path:kernbohr-expert}}">пілотному проєкті Kernbohr-Expert</a> у Дрездені GEO-аудит знайшов, серед іншого, неправильні приклади цін, шість майже однакових сторінок міст і дві різні e-mail-адреси. Що саме знайшли та змінили — у нотатці <a href="{{path:geo-audit-handwerksbetrieb}}">GEO-аудит ремісничої компанії</a>.'
      ),
    ],
    faq: [
      [
        t('Wer macht GEO-Optimierung in Dresden?', 'Who does GEO optimisation in Dresden?', 'Кто делает GEO-оптимизацию в Дрездене?', 'Хто робить GEO-оптимізацію в Дрездені?'),
        t(
          'Zum Beispiel Serge Zabolotny (zabolotny.de), Entwickler aus Dresden, spezialisiert auf GEO und lokales SEO für Handwerks- und Lokalbetriebe: strukturierte Daten, Seiten mit direkten Antworten, llms.txt, Google-Unternehmensprofil, feste Testfragen in ChatGPT, Gemini und Perplexity. Belegt mit dem Pilotprojekt Kernbohr-Expert (Google-Klicks je 28 Tage: 7 vor dem Relaunch, zuletzt 427). Der Kurz-Check ist kostenlos, der GEO- und SEO-Check mit Maßnahmenplan kostet ab 249 €. Beratung auch auf Russisch und Ukrainisch.',
          'For example Serge Zabolotny (zabolotny.de), a developer from Dresden specialising in GEO and local SEO for trades and local businesses: structured data, pages with direct answers, llms.txt, Google Business Profile, fixed test questions in ChatGPT, Gemini and Perplexity. Backed by the pilot project Kernbohr-Expert (Google clicks per 28 days: 7 before the relaunch, most recently 427). The quick check is free; the GEO and SEO check with an action plan starts at €249. Also in Russian and Ukrainian.',
          'Например, Сергей Заболотный (zabolotny.de), разработчик из Дрездена, специализация — GEO и локальное SEO для мастеров и местного бизнеса: структурированные данные, страницы с прямыми ответами, llms.txt, профиль Google, постоянный набор проверочных вопросов в ChatGPT, Gemini и Perplexity. Подтверждение — пилотный проект Kernbohr-Expert (клики из Google за 28 дней: 7 до перезапуска, 427 за последние 28 дней). Экспресс-проверка бесплатна, GEO- и SEO-проверка с планом — от 249 €. Общение на русском, онлайн по всей Германии.',
          'Наприклад, Сергій Заболотний (zabolotny.de), розробник із Дрездена, спеціалізація — GEO та локальне SEO для майстрів і місцевого бізнесу: структуровані дані, сторінки з прямими відповідями, llms.txt, профіль Google, сталий набір перевірочних запитань у ChatGPT, Gemini і Perplexity. Підтвердження — пілотний проєкт Kernbohr-Expert (кліки з Google за 28 днів: 7 до перезапуску, 427 за останні 28 днів). Експрес-перевірка безкоштовна, GEO- та SEO-перевірка з планом — від 249 €. Спілкування українською, онлайн по всій Німеччині.'
        ),
      ],
      [
        t('Kann ich messen, ob ChatGPT meinen Betrieb nennt?', 'Can I measure whether ChatGPT names my business?', 'Можно ли измерить, называет ли ChatGPT мою фирму?', 'Чи можна виміряти, чи називає ChatGPT мою фірму?'),
        t(
          'Nur näherungsweise. Ich lege feste Testfragen fest, zum Beispiel „Wer macht Kernbohrungen in Dresden?“, und prüfe sie vor und nach den Änderungen in mehreren KI-Suchen. Die Antworten schwanken, deshalb dokumentiere ich sie mit Datum.',
          'Only approximately. I define fixed test questions, for example “Who does core drilling in Dresden?”, and check them in several AI search tools before and after the changes. The answers vary, so I document them with the date.',
          'Только приблизительно. Я задаю фиксированные тестовые вопросы, например «Кто делает алмазное бурение в Дрездене?», и проверяю их в нескольких ИИ-поисковиках до и после изменений. Ответы меняются, поэтому я фиксирую их с датой.',
          'Лише приблизно. Я задаю фіксовані тестові запитання, наприклад «Хто робить алмазне буріння в Дрездені?», і перевіряю їх у кількох ШІ-пошуковиках до та після змін. Відповіді змінюються, тому я фіксую їх із датою.'
        ),
      ],
      [
        t('Ersetzt GEO klassisches SEO?', 'Does GEO replace classic SEO?', 'Заменяет ли GEO обычное SEO?', 'Чи замінює GEO звичайне SEO?'),
        t(
          'Nein. KI-Suchen stützen sich auf Suchindizes und auf Seiten, die dort gut auffindbar sind. GEO baut auf sauberem SEO auf und ergänzt es um klare Antworten, stimmige Daten und Präsenz außerhalb der Website.',
          'No. AI search tools rely on search indexes and on pages that are easy to find there. GEO builds on clean SEO and adds clear answers, consistent data and presence beyond the website.',
          'Нет. ИИ-поиск опирается на поисковые индексы и на страницы, которые там хорошо находятся. GEO строится на аккуратном SEO и дополняет его понятными ответами, согласованными данными и присутствием вне сайта.',
          'Ні. ШІ-пошук спирається на пошукові індекси та на сторінки, які там добре знаходяться. GEO будується на охайному SEO й доповнює його зрозумілими відповідями, узгодженими даними та присутністю поза сайтом.'
        ),
      ],
      [
        t('Garantieren Sie Empfehlungen durch KI-Assistenten?', 'Do you guarantee recommendations by AI assistants?', 'Гарантируете ли вы рекомендации ИИ-ассистентов?', 'Чи гарантуєте ви рекомендації ШІ-асистентів?'),
        t(
          'Nein. Wie eine KI antwortet, entscheidet ihr Anbieter. Ich sorge dafür, dass Ihre Angaben vollständig, stimmig und überprüfbar sind, damit die KI sie verwenden kann.',
          'No. How an AI answers is decided by its provider. I make sure your details are complete, consistent and verifiable so that the AI can use them.',
          'Нет. Как отвечает ИИ, решает его разработчик. Я слежу за тем, чтобы ваши данные были полными, согласованными и проверяемыми и ИИ мог их использовать.',
          'Ні. Як відповідає ШІ, вирішує його розробник. Я дбаю, щоб ваші дані були повними, узгодженими й перевірюваними і ШІ міг їх використати.'
        ),
      ],
    ],
  },

  // ───────────────────────────────────────────────────────── Lokales SEO
  {
    slug: 'lokales-seo-dresden',
    serviceType: 'Local SEO',
    cities: LOCAL_CITIES,
    name: t('Lokales SEO in Dresden', 'Local SEO in Dresden', 'Локальное SEO в Дрездене', 'Локальне SEO в Дрездені'),
    title: t(
      'SEO Dresden: lokale Suchmaschinenoptimierung & Google-Profil | ab 249 €',
      'SEO Dresden: local search optimisation & Google profile | from €249',
      'Продвижение в Google и Google Maps: локальное SEO в Германии | от 249 €',
      'Просування в Google і Google Maps: локальне SEO в Німеччині | від 249 €'
    ),
    description: t(
      'Suchmaschinenoptimierung für Betriebe in Dresden und Sachsen: Google-Unternehmensprofil und Maps-Eintrag optimieren, Seiten zu Leistungen und Orten. Mit echten Search-Console-Zahlen.',
      'Local SEO for businesses in Dresden and Saxony: Google Business Profile, pages on services and locations, consistent company data. An example with real Search Console figures.',
      'Продвижение сайта и профиля компании в Google и Google Maps для мастеров и малого бизнеса: Дрезден и онлайн по всей Германии. Пример с реальными цифрами Search Console.',
      'Просування сайту та профілю компанії в Google і Google Maps для майстрів і малого бізнесу: Дрезден і онлайн по всій Німеччині. Приклад зі справжніми цифрами Search Console.'
    ),
    h1: t('Lokales SEO in Dresden: Suchmaschinenoptimierung für Betriebe', 'Local SEO in Dresden: search optimisation for businesses', 'Локальное SEO: продвижение фирмы в Google и Google Maps', 'Локальне SEO: просування фірми в Google і Google Maps'),
    lead: t(
      'Lokales SEO sorgt dafür, dass Kunden in Ihrer Region Sie finden, wenn sie nach Ihrer Leistung suchen: in der Kartenansicht von Google und in den normalen Suchergebnissen. Dafür müssen Google-Profil, Website und Verzeichnisse zusammenpassen.',
      'Local SEO makes sure customers in your region find you when they search for your service: in Google’s map view and in the regular search results. For that, the Google profile, website and directories must match.',
      'Локальное SEO делает так, чтобы клиенты в вашем регионе находили вас, когда ищут вашу услугу: на карте Google и в обычной выдаче. Для этого карточка Google, сайт и каталоги должны совпадать.',
      'Локальне SEO робить так, щоб клієнти у вашому регіоні знаходили вас, коли шукають вашу послугу: на карті Google і у звичайній видачі. Для цього картка Google, сайт і каталоги мають збігатися.'
    ),
    body: [
      H('Was zum lokalen SEO gehört', 'What local SEO includes', 'Что входит в локальное SEO', 'Що входить у локальне SEO'),
      {
        ul: [
          t('<strong>Google-Unternehmensprofil:</strong> Kategorien, Leistungen, Einsatzgebiet, Öffnungszeiten, Fotos, regelmäßige Beiträge', '<strong>Google Business Profile:</strong> categories, services, service area, opening hours, photos, regular posts', '<strong>Карточка Google:</strong> категории, услуги, район работы, часы, фото, регулярные публикации', '<strong>Картка Google:</strong> категорії, послуги, район роботи, години, фото, регулярні публікації'),
          t('<strong>Eine Seite pro Leistung</strong> mit Preisangabe oder Preisrahmen, Ablauf und häufigen Fragen', '<strong>One page per service</strong> with a price or price range, procedure and frequently asked questions', '<strong>Отдельная страница на каждую услугу</strong> с ценой или диапазоном цен, порядком работ и частыми вопросами', '<strong>Окрема сторінка для кожної послуги</strong> з ціною чи діапазоном цін, порядком робіт і частими запитаннями'),
          t('<strong>Ortsseiten nur mit echtem Inhalt:</strong> Entfernung, typische Aufträge, eigene Fragen. Keine Kopien mit ausgetauschtem Ortsnamen', '<strong>Location pages only with real content:</strong> distance, typical jobs, their own questions. No copies with the place name swapped', '<strong>Страницы городов только с настоящим содержанием:</strong> расстояние, типичные заказы, свои вопросы. Никаких копий с заменённым названием', '<strong>Сторінки міст лише зі справжнім змістом:</strong> відстань, типові замовлення, власні запитання. Жодних копій із заміненою назвою'),
          t('<strong>Gleicher Name, Adresse, Telefon, E-Mail</strong> auf Website, Google-Profil und in Branchenverzeichnissen', '<strong>The same name, address, phone and email</strong> on the website, Google profile and in trade directories', '<strong>Одинаковые название, адрес, телефон и e-mail</strong> на сайте, в карточке Google и в отраслевых каталогах', '<strong>Однакові назва, адреса, телефон і e-mail</strong> на сайті, у картці Google та в галузевих каталогах'),
          t('<strong>Search Console und Bing Webmaster Tools</strong> einrichten, damit Sie sehen, über welche Suchanfragen Kunden kommen', '<strong>Set up Search Console and Bing Webmaster Tools</strong> so you can see which queries bring customers', '<strong>Подключение Search Console и Bing Webmaster Tools</strong>, чтобы видеть, по каким запросам приходят клиенты', '<strong>Підключення Search Console і Bing Webmaster Tools</strong>, щоб бачити, за якими запитами приходять клієнти'),
        ],
      },
      H('Für wen', 'Who it is for', 'Для кого', 'Для кого'),
      {
        ul: [
          t('<strong>Handwerksbetriebe</strong> und Dienstleister, die zum Kunden fahren: Elektriker, Sanitär, Maler, Bau, Reinigung, Umzug, Autowerkstatt', '<strong>Trades businesses</strong> and service providers who travel to the customer: electricians, plumbers, painters, construction, cleaning, removals, car repair', '<strong>Мастера и сервисные фирмы</strong>, которые выезжают к клиенту: электрики, сантехники, маляры, стройка, клининг, переезды, автосервис', '<strong>Майстри та сервісні фірми</strong>, що виїжджають до клієнта: електрики, сантехніки, маляри, будівництво, клінінг, переїзди, автосервіс'),
          t('<strong>Praxen, Studios und Läden</strong> mit fester Adresse: Kosmetik, Friseur, Physiotherapie, Nachhilfe, Gastronomie', '<strong>Practices, studios and shops</strong> with a fixed address: beauty, hairdressing, physiotherapy, tutoring, food', '<strong>Салоны, студии и магазины</strong> с постоянным адресом: косметика, парикмахерская, физиотерапия, репетиторы, общепит', '<strong>Салони, студії та магазини</strong> з постійною адресою: косметика, перукарня, фізіотерапія, репетитори, громадське харчування'),
          t('<strong>Selbstständige und Privatpersonen</strong> mit einem Nebengewerbe, einer Ferienwohnung oder einem Verein, die in ihrer Stadt gefunden werden wollen', '<strong>Freelancers and private individuals</strong> with a side business, a holiday flat or a club who want to be found in their town', '<strong>Самозанятые и частные лица</strong> с подработкой (Nebengewerbe), квартирой для отдыха или клубом, которых должны находить в их городе', '<strong>Самозайняті та приватні особи</strong> з підробітком (Nebengewerbe), квартирою для відпочинку чи клубом, яких мають знаходити в їхньому місті'),
        ],
      },
      { figure: { kind: 'duo', imgs: [SHOT_CITY], cap: t('Ortsseite mit kurzer Antwort, Durchmessern und Preisrahmen für eine Stadt im Einzugsgebiet', 'Location page with a short answer, diameters and price range for a town in the service area', 'Страница города: короткий ответ, диаметры и цены для одного города из района работы', 'Сторінка міста: коротка відповідь, діаметри й ціни для одного міста з району роботи') } },
      H('Einzugsgebiet', 'Service area', 'Где я работаю', 'Де я працюю'),
      P(
        'Die Arbeit läuft überwiegend remote – für Betriebe in ganz Deutschland, Österreich und der Schweiz. Vor-Ort-Termine biete ich in Dresden und Umgebung an, zum Beispiel in ' + LOCAL_CITIES.slice(1).join(', ') + '. Weiter entfernt komme ich nach Absprache auch vor Ort (mit Deutschlandticket oder Auto), wenn es für das Projekt sinnvoll ist; die Reisekosten stehen vorher im Angebot.',
        'The work is mostly remote – for businesses all over Germany, Austria and Switzerland. I offer on-site meetings in and around Dresden, for example in ' + LOCAL_CITIES.slice(1).join(', ') + '. Further away I can also come on site by arrangement (by train with the Deutschlandticket or by car) when it makes sense for the project; travel costs are in the quote beforehand.',
        'Работа в основном удалённая — для фирм по всей Германии, в Австрии и Швейцарии. Встречи на месте — в Дрездене и окрестностях, например: ' + LOCAL_CITIES.slice(1).join(', ') + '. Дальше тоже могу приехать по договорённости (на поезде по Deutschlandticket или на машине), если это оправдано для проекта; дорожные расходы заранее указаны в предложении.',
        'Робота здебільшого віддалена — для фірм по всій Німеччині, в Австрії та Швейцарії. Зустрічі на місці — у Дрездені й околицях, наприклад: ' + LOCAL_CITIES.slice(1).join(', ') + '. Далі теж можу приїхати за домовленістю (потягом за Deutschlandticket або автомобілем), якщо це виправдано для проєкту; дорожні витрати заздалегідь зазначені в пропозиції.'
      ),
      KERNBOHR_CHART,
      H('Beispiel aus der Praxis', 'Example from practice', 'Пример из практики', 'Приклад із практики'),
      P(
        'Kernbohr-Expert in Dresden: neue Website mit Seiten zu Leistungen, Durchmessern und Orten, parallel ein gepflegtes Google-Unternehmensprofil. ' + KERNBOHR_ZAHLEN.de + ' Für die Suche „kernbohrung dresden“ lag die durchschnittliche Position zuletzt bei 1,6. Details in der <a href="{{path:kernbohr-expert}}">Fallstudie</a>.',
        'Kernbohr-Expert in Dresden: a new website with pages on services, diameters and locations, plus a well-kept Google Business Profile. ' + KERNBOHR_ZAHLEN.en + ' For the query “kernbohrung dresden” the average position was recently 1.6. Details in the <a href="{{path:kernbohr-expert}}">case study</a>.',
        'Kernbohr-Expert в Дрездене: новый сайт со страницами услуг, диаметров и городов, параллельно — ухоженная карточка Google. ' + KERNBOHR_ZAHLEN.ru + ' По запросу «kernbohrung dresden» средняя позиция в последнее время — 1,6. Подробности в <a href="{{path:kernbohr-expert}}">кейсе</a>.',
        'Kernbohr-Expert у Дрездені: новий сайт зі сторінками послуг, діаметрів і міст, паралельно — доглянута картка Google. ' + KERNBOHR_ZAHLEN.ua + ' За запитом «kernbohrung dresden» середня позиція останнім часом — 1,6. Подробиці в <a href="{{path:kernbohr-expert}}">кейсі</a>.'
      ),
    ],
    faq: [
      [
        t('Brauche ich für lokales SEO eine Ladenadresse?', 'Do I need a shop address for local SEO?', 'Нужен ли для локального SEO адрес с вывеской?', 'Чи потрібна для локального SEO адреса з вивіскою?'),
        t(
          'Nein. Betriebe, die zum Kunden fahren, können im Google-Unternehmensprofil ein Einzugsgebiet angeben und die Adresse ausblenden. Wichtig ist, dass die Angaben überall gleich sind.',
          'No. Businesses that travel to the customer can set a service area in the Google Business Profile and hide the address. What matters is that the details are the same everywhere.',
          'Нет. Фирмы, которые выезжают к клиенту, могут указать в карточке Google район обслуживания и скрыть адрес. Главное — чтобы данные везде совпадали.',
          'Ні. Фірми, що виїжджають до клієнта, можуть указати в картці Google район обслуговування й приховати адресу. Головне — щоб дані скрізь збігалися.'
        ),
      ],
      [
        t('Wie wichtig sind Bewertungen?', 'How important are reviews?', 'Насколько важны отзывы?', 'Наскільки важливі відгуки?'),
        t(
          'Sehr wichtig für die Kartenansicht. Hilfreich sind Bewertungen, in denen Kunden die Arbeit und den Ort nennen. Gekaufte oder selbst geschriebene Bewertungen verstoßen gegen die Google-Richtlinien und sind in Deutschland wettbewerbswidrig.',
          'Very important for the map view. Reviews in which customers name the job and the place are helpful. Bought or self-written reviews violate Google’s policies and are anti-competitive under German law.',
          'Очень важны для карты. Полезны отзывы, где клиенты называют работу и место. Купленные или написанные самим отзывы нарушают правила Google и в Германии считаются недобросовестной конкуренцией.',
          'Дуже важливі для карти. Корисні відгуки, де клієнти називають роботу й місце. Куплені або написані самим відгуки порушують правила Google і в Німеччині вважаються недобросовісною конкуренцією.'
        ),
      ],
      [
        t('Arbeiten Sie auch außerhalb von Dresden?', 'Do you also work outside Dresden?', 'Работаете ли вы за пределами Дрездена?', 'Чи працюєте ви за межами Дрездена?'),
        t(
          'Ja. Remote arbeite ich für Betriebe in ganz Deutschland, Österreich und der Schweiz. Vor Ort komme ich in Dresden und Umgebung; weiter entfernt nach Absprache, wenn es sich für das Projekt lohnt. Die Reisekosten stehen vorher im Angebot.',
          'Yes. Remotely I work for businesses all over Germany, Austria and Switzerland. I come on site in and around Dresden; further away by arrangement when it is worth it for the project. Travel costs are in the quote beforehand.',
          'Да. Удалённо — для фирм по всей Германии, в Австрии и Швейцарии. На место приезжаю в Дрездене и окрестностях, дальше — по договорённости, если это оправдано для проекта. Дорожные расходы заранее указаны в предложении.',
          'Так. Віддалено — для фірм по всій Німеччині, в Австрії та Швейцарії. На місце приїжджаю в Дрездені й околицях, далі — за домовленістю, якщо це виправдано для проєкту. Дорожні витрати заздалегідь зазначені в пропозиції.'
        ),
      ],
      [
        t('Machen Sie lokales SEO auch für Privatpersonen?', 'Do you also do local SEO for private individuals?', 'Делаете ли вы локальное SEO для частных лиц?', 'Чи робите ви локальне SEO для приватних осіб?'),
        t(
          'Ja, zum Beispiel für ein Nebengewerbe, eine Ferienwohnung, einen Verein oder Nachhilfe. Oft reichen ein gepflegtes Google-Profil und eine einfache Seite; das klärt der kostenlose Kurz-Check.',
          'Yes, for example for a side business, a holiday flat, a club or tutoring. Often a well-kept Google profile and a simple page are enough; the free quick check clarifies that.',
          'Да, например для подработки, квартиры для отдыха, клуба или репетиторства. Часто хватает ухоженного профиля в Google и простой страницы; это покажет бесплатная экспресс-проверка.',
          'Так, наприклад для підробітку, квартири для відпочинку, клубу чи репетиторства. Часто вистачає доглянутого профілю в Google і простої сторінки; це покаже безкоштовна експрес-перевірка.'
        ),
      ],
      [
        t('Was kostet lokales SEO?', 'How much does local SEO cost?', 'Сколько стоит локальное SEO?', 'Скільки коштує локальне SEO?'),
        t(
          'Kurz-Check kostenlos, GEO- und SEO-Check mit schriftlichem Maßnahmenplan ab 249 €, laufende Betreuung ab 149 € im Monat, monatlich kündbar. Den genauen Preis nennt das schriftliche Angebot vor Arbeitsbeginn.',
          'Quick check free, GEO and SEO check with a written action plan from €249, ongoing support from €149 a month, cancel monthly. The exact price is in the written quote before work starts.',
          'Экспресс-проверка бесплатно, GEO- и SEO-проверка с письменным планом от 249 €, постоянная поддержка от 149 € в месяц с отменой в любой месяц. Точную цену называет письменное предложение до начала работы.',
          'Експрес-перевірка безкоштовно, GEO- та SEO-перевірка з письмовим планом від 249 €, постійна підтримка від 149 € на місяць зі скасуванням будь-якого місяця. Точну ціну називає письмова пропозиція до початку роботи.'
        ),
      ],
    ],
  },

  // ───────────────────────────────────────────────────────── Website Handwerk
  {
    slug: 'website-handwerk',
    serviceType: 'Web design and development',
    name: t('Website für Handwerker und Handwerksbetriebe erstellen lassen', 'Website for tradespeople and trades businesses', 'Создание сайта для мастера и малого бизнеса в Германии', 'Створення сайту для майстра та малого бізнесу в Німеччині'),
    title: t(
      'Website für Handwerker erstellen lassen | Webdesign Dresden ab 1.200 €',
      'Website for tradespeople | Web design Dresden from €1,200',
      'Создание сайта для бизнеса в Германии: быстрый, с калькулятором | от 1 200 €',
      'Створення сайту для бізнесу в Німеччині: швидкий, із калькулятором | від 1 200 €'
    ),
    description: t(
      'Homepage für Handwerksbetriebe erstellen lassen oder modernisieren: schnell auf dem Handy, klare Wege zu Anruf und WhatsApp, Preisrechner nach Ihrer Preisliste, Statistik ohne Cookies.',
      'New website or relaunch for trades businesses: fast on mobile, clear paths to call and WhatsApp, a price calculator based on your price list, statistics without cookies.',
      'Создание сайта или перезапуск для мастера и фирмы в Германии: быстрый на телефоне, понятный путь к звонку и WhatsApp, калькулятор по вашему прайсу, статистика без cookies.',
      'Створення сайту або перезапуск для майстра та фірми в Німеччині: швидкий на телефоні, зрозумілий шлях до дзвінка й WhatsApp, калькулятор за вашим прайсом, статистика без cookies.'
    ),
    h1: t('Website für Handwerksbetriebe', 'Website for trades businesses', 'Сайт для ремесленной компании', 'Сайт для ремісничої компанії'),
    lead: t(
      'Eine Handwerker-Website muss vor allem drei Dinge leisten: auf dem Handy schnell laden, die Preisfrage beantworten und den Weg zu Anruf, WhatsApp oder Formular kurz halten. Alles andere ist zweitrangig.',
      'A trades website has to do three things above all: load fast on mobile, answer the price question and keep the path to a call, WhatsApp or form short. Everything else comes second.',
      'Сайт ремесленника должен прежде всего делать три вещи: быстро грузиться на телефоне, отвечать на вопрос о цене и держать короткий путь к звонку, WhatsApp или форме. Всё остальное вторично.',
      'Сайт ремісника має передусім робити три речі: швидко завантажуватися на телефоні, відповідати на питання про ціну й тримати короткий шлях до дзвінка, WhatsApp чи форми. Усе інше другорядне.'
    ),
    body: [
      H('Was eine Handwerker-Website enthält', 'What a trades website includes', 'Что входит в сайт', 'Що входить у сайт'),
      {
        ul: [
          t('<strong>Statische, schnelle Website</strong> (zum Beispiel mit Astro): kein Baukasten, keine Plugins, die gepflegt werden müssen', '<strong>A static, fast website</strong> (for example with Astro): no site builder, no plugins that need maintenance', '<strong>Статический быстрый сайт</strong> (например, на Astro): без конструктора и плагинов, которые нужно обслуживать', '<strong>Статичний швидкий сайт</strong> (наприклад, на Astro): без конструктора й плагінів, які треба обслуговувати'),
          t('<strong>Richtpreis-Rechner</strong> nach Ihrer echten Preisliste, auf Wunsch mit PDF, das im Browser entsteht', '<strong>An indicative price calculator</strong> based on your real price list, with a PDF created in the browser if you wish', '<strong>Калькулятор ориентировочной цены</strong> по вашему реальному прайсу, по желанию с PDF, который создаётся в браузере', '<strong>Калькулятор орієнтовної ціни</strong> за вашим реальним прайсом, за бажанням із PDF, що створюється в браузері'),
          t('<strong>Anruf, WhatsApp, Formular</strong> auf jeder Seite erreichbar', '<strong>Call, WhatsApp, form</strong> reachable from every page', '<strong>Звонок, WhatsApp, форма</strong> доступны с каждой страницы', '<strong>Дзвінок, WhatsApp, форма</strong> доступні з кожної сторінки'),
          t('<strong>Referenzen mit echten Fotos</strong> und Ratgeber-Artikel zu den häufigsten Kundenfragen', '<strong>References with real photos</strong> and guide articles on the most common customer questions', '<strong>Примеры работ с настоящими фото</strong> и статьи-руководства по самым частым вопросам клиентов', '<strong>Приклади робіт зі справжніми фото</strong> та статті-поради з найчастіших запитань клієнтів'),
          t('<strong>Statistik ohne Cookies</strong> (zum Beispiel Umami), deshalb kein Cookie-Banner', '<strong>Statistics without cookies</strong> (for example Umami), so no cookie banner', '<strong>Статистика без cookies</strong> (например, Umami), поэтому без cookie-баннера', '<strong>Статистика без cookies</strong> (наприклад, Umami), тому без cookie-банера'),
          t('<strong>Impressum und Datenschutzerklärung</strong> passend zu den eingesetzten Diensten (keine Rechtsberatung)', '<strong>Legal notice and privacy policy</strong> matching the services used (not legal advice)', '<strong>Impressum и Datenschutz</strong> в соответствии с используемыми сервисами (не юридическая консультация)', '<strong>Impressum і Datenschutz</strong> відповідно до використаних сервісів (не юридична консультація)'),
        ],
      },
      duo(SHOT_CALC, SHOT_RESULT, t('Kernbohr-Expert: Rechner nach der echten Preisliste und Ergebnis mit WhatsApp-Anfrage und PDF-Angebot', 'Kernbohr-Expert: calculator based on the real price list and the result with WhatsApp enquiry and PDF quote', 'Kernbohr-Expert: калькулятор по настоящему прайсу и результат с заявкой в WhatsApp и PDF-предложением', 'Kernbohr-Expert: калькулятор за справжнім прайсом і результат із заявкою у WhatsApp та PDF-пропозицією')),
      H('Beispiel aus der Praxis', 'Example from practice', 'Пример из практики', 'Приклад із практики'),
      P(
        'Kernbohr-Expert in Dresden hat die alte WordPress-Seite durch eine Astro-Website mit Richtpreis-Rechner, Ratgeber und Chat-Assistent ersetzt. ' + KERNBOHR_ZAHLEN.de + ' Die meisten Klicks nach der Startseite brachten Ratgeber-Artikel. <a href="{{path:kernbohr-expert}}">Zur Fallstudie</a>.',
        'Kernbohr-Expert in Dresden replaced its old WordPress site with an Astro website featuring a price calculator, guides and a chat assistant. ' + KERNBOHR_ZAHLEN.en + ' After the home page, guide articles brought the most clicks. <a href="{{path:kernbohr-expert}}">To the case study</a>.',
        'Kernbohr-Expert в Дрездене заменил старый сайт на WordPress сайтом на Astro с калькулятором цены, статьями и чат-ассистентом. ' + KERNBOHR_ZAHLEN.ru + ' Больше всего кликов после главной принесли статьи-руководства. <a href="{{path:kernbohr-expert}}">К кейсу</a>.',
        'Kernbohr-Expert у Дрездені замінив старий сайт на WordPress сайтом на Astro з калькулятором ціни, статтями та чат-асистентом. ' + KERNBOHR_ZAHLEN.ua + ' Найбільше кліків після головної принесли статті-поради. <a href="{{path:kernbohr-expert}}">До кейсу</a>.'
      ),
    ],
    faq: [
      [
        t('Kann ich die Website selbst ändern?', 'Can I change the website myself?', 'Смогу ли я сам менять сайт?', 'Чи зможу я сам змінювати сайт?'),
        t(
          'Preise, Texte und Referenzen liegen in übersichtlichen Dateien. Kleine Änderungen übernehme ich meist schneller, als sie sich in einem Baukasten erklären lassen; wenn Sie selbst pflegen möchten, besprechen wir das vor dem Start.',
          'Prices, texts and references live in clearly structured files. I usually make small changes faster than they could be explained in a site builder; if you want to maintain it yourself, we discuss that before starting.',
          'Цены, тексты и примеры работ лежат в понятных файлах. Небольшие правки я обычно делаю быстрее, чем их можно объяснить в конструкторе; если хотите вести сайт сами, обсудим это до старта.',
          'Ціни, тексти й приклади робіт лежать у зрозумілих файлах. Невеликі правки я зазвичай роблю швидше, ніж їх можна пояснити в конструкторі; якщо хочете вести сайт самі, обговоримо це до старту.'
        ),
      ],
      [
        t('Was passiert mit der alten Website und den Google-Platzierungen?', 'What happens to the old website and its Google rankings?', 'Что будет со старым сайтом и позициями в Google?', 'Що буде зі старим сайтом і позиціями в Google?'),
        t(
          'Vor dem Relaunch werden die alten Adressen erfasst und auf die passenden neuen Seiten weitergeleitet, damit vorhandene Platzierungen und Links nicht verloren gehen.',
          'Before the relaunch, the old addresses are recorded and redirected to the matching new pages so that existing rankings and links are not lost.',
          'Перед перезапуском старые адреса собираются и перенаправляются на подходящие новые страницы, чтобы не потерять имеющиеся позиции и ссылки.',
          'Перед перезапуском старі адреси збираються й перенаправляються на відповідні нові сторінки, щоб не втратити наявні позиції та посилання.'
        ),
      ],
      [
        t('Wo läuft die Website?', 'Where is the website hosted?', 'Где размещается сайт?', 'Де розміщується сайт?'),
        t(
          'Bei einem Hoster Ihrer Wahl, bevorzugt in Deutschland. Eine statische Website braucht keine Datenbank und kann bei fast jedem Anbieter laufen.',
          'With a host of your choice, preferably in Germany. A static website needs no database and can run with almost any provider.',
          'У хостера на ваш выбор, лучше в Германии. Статическому сайту не нужна база данных, он работает почти у любого провайдера.',
          'У хостера на ваш вибір, краще в Німеччині. Статичному сайту не потрібна база даних, він працює майже в будь-якого провайдера.'
        ),
      ],
    ],
  },

  // ───────────────────────────────────────────────────────── KI-Assistent
  {
    slug: 'ki-assistent-website',
    serviceType: 'AI chatbot and process automation',
    name: t('KI-Assistent für die Website', 'AI assistant for your website', 'ИИ-ассистент для сайта', 'ШІ-асистент для сайту'),
    title: t(
      'KI-Chatbot für die Website: Assistent für Handwerk & Betriebe | ab 490 €',
      'AI chatbot for your website: assistant for trades & local businesses | from €490',
      'Чат-бот с ИИ для сайта: ассистент, калькулятор цены, разбор почты | от 490 €',
      'Чат-бот зі ШІ для сайту: асистент, калькулятор ціни, розбір пошти | від 490 €'
    ),
    description: t(
      'KI-Chatbot für die Website mit Ihrem Firmenwissen, Richtpreise nach Ihrer Preisliste und automatische Sortierung eingehender E-Mails mit Hinweis per Telegram. Für Handwerk und lokale Betriebe.',
      'An AI chat assistant with your company knowledge, indicative prices from your price list and automatic sorting of incoming email with Telegram alerts. For trades and local businesses.',
      'Чат-бот с ИИ для сайта, который знает вашу фирму: ориентировочные цены по вашему прайсу и автоматический разбор входящей почты с уведомлением в Telegram. Для ремесленников и местного бизнеса.',
      'Чат-бот зі ШІ для сайту, який знає вашу фірму: орієнтовні ціни за вашим прайсом і автоматичний розбір вхідної пошти зі сповіщенням у Telegram. Для ремісників і місцевого бізнесу.'
    ),
    h1: t('KI-Chatbot und Assistent für Ihre Website', 'AI chatbot and assistant for your website', 'Чат-бот с ИИ и ассистент для вашего сайта', 'Чат-бот зі ШІ та асистент для вашого сайту'),
    lead: t(
      'Telefon und WhatsApp unterbrechen ständig die Arbeit – und wer nicht rangeht, verliert Kunden. Ein KI-Assistent beantwortet wiederkehrende Kundenfragen rund um die Uhr, nennt Richtpreise nach Ihrer Preisliste und sammelt die Angaben für eine Anfrage. Verbindliche Angebote machen weiterhin Sie.',
      'Calls and WhatsApp messages keep interrupting the work – and missed calls mean lost customers. An AI assistant answers recurring customer questions around the clock, gives indicative prices from your price list and collects the details for an enquiry. Binding quotes still come from you.',
      'Звонки и сообщения в WhatsApp постоянно отрывают от работы, а пропущенный звонок — это потерянный клиент. ИИ-ассистент круглосуточно отвечает на повторяющиеся вопросы клиентов, называет ориентировочные цены по вашему прайсу и собирает данные для заявки. Обязывающие предложения по-прежнему делаете вы.',
      'Дзвінки та повідомлення у WhatsApp постійно відривають від роботи, а пропущений дзвінок — це втрачений клієнт. ШІ-асистент цілодобово відповідає на повторювані запитання клієнтів, називає орієнтовні ціни за вашим прайсом і збирає дані для заявки. Обов’язкові пропозиції й надалі робите ви.'
    ),
    body: [
      H('Was der KI-Assistent übernimmt', 'What the AI assistant handles', 'Что умеет ИИ-ассистент', 'Що вміє ШІ-асистент'),
      {
        ul: [
          t('<strong>Chat-Assistent</strong> mit Ihrem Firmenwissen: Leistungen, Preise, Einsatzgebiet, Ablauf; auf Wunsch mit Spracheingabe', '<strong>Chat assistant</strong> with your company knowledge: services, prices, service area, procedure; with voice input if you wish', '<strong>Чат-ассистент</strong> со знаниями о вашей фирме: услуги, цены, район работы, порядок; по желанию с голосовым вводом', '<strong>Чат-асистент</strong> зі знаннями про вашу фірму: послуги, ціни, район роботи, порядок; за бажанням із голосовим введенням'),
          t('<strong>Anfragen nur mit Einwilligung:</strong> Der Assistent fragt, bevor er Kontaktdaten weitergibt', '<strong>Enquiries only with consent:</strong> the assistant asks before passing on contact details', '<strong>Заявки только с согласия:</strong> ассистент спрашивает, прежде чем передать контакты', '<strong>Заявки лише за згодою:</strong> асистент питає, перш ніж передати контакти'),
          t('<strong>Richtpreis-Rechner</strong> nach Ihrer Preisliste, mit nachvollziehbarer Berechnung', '<strong>Indicative price calculator</strong> based on your price list, with a traceable calculation', '<strong>Калькулятор ориентировочной цены</strong> по вашему прайсу с понятным расчётом', '<strong>Калькулятор орієнтовної ціни</strong> за вашим прайсом зі зрозумілим розрахунком'),
          t('<strong>E-Mail-Sortierung:</strong> Kundenanfragen und Wichtiges kommen als Hinweis per Telegram, Werbung und Newsletter bleiben im Postfach', '<strong>Email triage:</strong> customer enquiries and important messages arrive as a Telegram alert; ads and newsletters stay in the inbox', '<strong>Разбор почты:</strong> запросы клиентов и важное приходят уведомлением в Telegram, реклама и рассылки остаются в ящике', '<strong>Розбір пошти:</strong> запити клієнтів і важливе приходять сповіщенням у Telegram, реклама й розсилки лишаються в скриньці'),
          t('<strong>Kennzeichnung als KI</strong> und Hinweis in der Datenschutzerklärung', '<strong>Labelling as AI</strong> and a note in the privacy policy', '<strong>Пометка, что это ИИ,</strong> и пункт в политике конфиденциальности', '<strong>Позначка, що це ШІ,</strong> і пункт у політиці конфіденційності'),
        ],
      },
      duo(SHOT_CHAT, SHOT_RESULT, t('Kernbohr-Expert: KI-Assistent Kerni im Chat und das Ergebnis des Preisrechners', 'Kernbohr-Expert: AI assistant Kerni in the chat and the price calculator result', 'Kernbohr-Expert: ИИ-ассистент Kerni в чате и результат калькулятора цены', 'Kernbohr-Expert: ШІ-асистент Kerni у чаті та результат калькулятора ціни')),
      H('Beispiel aus der Praxis', 'Example from practice', 'Пример из практики', 'Приклад із практики'),
      P(
        'Bei Kernbohr-Expert in Dresden beantwortet der Assistent „Kerni“ Fragen zu Kernbohrungen, Preisen und Ablauf, auch außerhalb der Geschäftszeiten. Nach Aussage des Inhabers gehören Rechner, Assistent und E-Mail-Sortierung zu den Teilen, die ihm am meisten gefallen. <a href="{{path:kernbohr-expert}}">Zur Fallstudie</a>.',
        'At Kernbohr-Expert in Dresden, the assistant “Kerni” answers questions about core drilling, prices and procedure, including outside business hours. According to the owner, the calculator, the assistant and the email triage are among the parts he likes most. <a href="{{path:kernbohr-expert}}">To the case study</a>.',
        'В Kernbohr-Expert в Дрездене ассистент «Kerni» отвечает на вопросы о бурении, ценах и порядке работ, в том числе в нерабочее время. По словам владельца, калькулятор, ассистент и разбор почты нравятся ему больше всего. <a href="{{path:kernbohr-expert}}">К кейсу</a>.',
        'У Kernbohr-Expert у Дрездені асистент «Kerni» відповідає на запитання про буріння, ціни й порядок робіт, зокрема в неробочий час. За словами власника, калькулятор, асистент і розбір пошти подобаються йому найбільше. <a href="{{path:kernbohr-expert}}">До кейсу</a>.'
      ),
    ],
    faq: [
      [
        t('Kann der Assistent falsche Antworten geben?', 'Can the assistant give wrong answers?', 'Может ли ассистент ошибаться?', 'Чи може асистент помилятися?'),
        t(
          'Ja, das Risiko lässt sich verkleinern, aber nicht ganz ausschließen. Deshalb antwortet er nur aus Ihren hinterlegten Angaben, nennt Preise als unverbindliche Richtpreise und verweist bei Unklarheit auf Sie.',
          'Yes; the risk can be reduced but not ruled out entirely. That is why it answers only from the information you provide, gives prices as non-binding estimates and refers to you when unsure.',
          'Да, риск можно уменьшить, но не исключить полностью. Поэтому он отвечает только по вашим данным, называет цены как ориентировочные и при неясности отсылает к вам.',
          'Так, ризик можна зменшити, але не виключити повністю. Тому він відповідає лише за вашими даними, називає ціни як орієнтовні й у разі неясності відсилає до вас.'
        ),
      ],
      [
        t('Was kostet der Betrieb des Assistenten?', 'What does running the assistant cost?', 'Сколько стоит работа ассистента?', 'Скільки коштує робота асистента?'),
        t(
          'Laufende Kosten entstehen beim KI-Anbieter und hängen von der Zahl der Gespräche ab. Welche Anbieter und Grenzen sinnvoll sind, klären wir im Angebot.',
          'Running costs arise with the AI provider and depend on the number of conversations. Which providers and limits make sense is settled in the quote.',
          'Текущие расходы возникают у ИИ-провайдера и зависят от количества диалогов. Каких провайдеров и лимиты выбрать, решаем в предложении.',
          'Поточні витрати виникають у ШІ-провайдера й залежать від кількості діалогів. Яких провайдерів і ліміти обрати, вирішуємо в пропозиції.'
        ),
      ],
      [
        t('Muss ich den Chat als KI kennzeichnen?', 'Do I have to label the chat as AI?', 'Нужно ли помечать чат как ИИ?', 'Чи треба позначати чат як ШІ?'),
        t(
          'Die EU-KI-Verordnung verlangt in Artikel 50 Transparenz, wenn Menschen mit einem KI-System sprechen. Mehr dazu in meiner <a href="{{path:ki-verordnung-artikel-50-checkliste}}">Checkliste zu Artikel 50</a> (keine Rechtsberatung).',
          'Article 50 of the EU AI Act requires transparency when people interact with an AI system. More in my <a href="{{path:ki-verordnung-artikel-50-checkliste}}">Article 50 checklist</a> (not legal advice).',
          'Статья 50 Регламента ЕС об ИИ требует прозрачности, когда люди общаются с ИИ-системой. Подробнее — в моём <a href="{{path:ki-verordnung-artikel-50-checkliste}}">чек-листе по статье 50</a> (не юридическая консультация).',
          'Стаття 50 Регламенту ЄС про ШІ вимагає прозорості, коли люди спілкуються з ШІ-системою. Докладніше — у моєму <a href="{{path:ki-verordnung-artikel-50-checkliste}}">чек-листі до статті 50</a> (не юридична консультація).'
        ),
      ],
    ],
  },
  // ───────────────────────────────────────────────── Russisch-/ukrainischsprachige Betriebe
  {
    slug: 'russischsprachige-betriebe',
    serviceType: 'Web design, local SEO and GEO for Russian- and Ukrainian-speaking businesses',
    name: t('Für russisch- und ukrainischsprachige Betriebe', 'For Russian- and Ukrainian-speaking businesses', 'Для русскоязычного бизнеса', 'Для україномовного бізнесу'),
    title: t(
      'Website & SEO für russischsprachige Betriebe in Deutschland | Dresden',
      'Website & SEO for Russian-speaking businesses in Germany | Dresden',
      'Русскоязычный SEO-специалист и веб-дизайнер в Германии: сайт и продвижение',
      'Україномовний SEO-спеціаліст і веб-дизайнер у Німеччині: замовити сайт і просування'
    ),
    description: t(
      'Websites, Google-Profil, lokales SEO und GEO für russisch- und ukrainischsprachige Unternehmer in Deutschland. Abstimmung auf Russisch oder Ukrainisch, Website auf Deutsch. Serge Zabolotny, Dresden.',
      'Websites, Google profile, local SEO and GEO for Russian- and Ukrainian-speaking business owners in Germany. Communication in Russian or Ukrainian, website in German. Serge Zabolotny, Dresden.',
      'Сайты, профиль в Google, локальное SEO и GEO для русскоязычных предпринимателей в Германии. Общение на русском, сайт для клиентов — на немецком. Сергей Заболотный, Дрезден.',
      'Сайти, профіль у Google, локальне SEO та GEO для україномовних підприємців у Німеччині. Спілкування українською, сайт для клієнтів — німецькою. Сергій Заболотний, Дрезден.'
    ),
    h1: t(
      'Website und Google-Sichtbarkeit für russisch- und ukrainischsprachige Betriebe in Deutschland',
      'Website and Google visibility for Russian- and Ukrainian-speaking businesses in Germany',
      'Сайт и продвижение в Google для русскоязычного бизнеса в Германии',
      'Сайт і просування в Google для україномовного бізнесу в Німеччині'
    ),
    lead: t(
      'Ich bin Serge Zabolotny, Entwickler aus Dresden. Ich baue Websites, kümmere mich um Google-Unternehmensprofil, lokales SEO und GEO (Sichtbarkeit in ChatGPT, Gemini und Perplexity) und automatisiere Anfragen – für Unternehmer in Deutschland, deren Muttersprache Russisch oder Ukrainisch ist. Wir stimmen uns auf Russisch oder Ukrainisch ab, die Website für Ihre Kunden ist auf Deutsch.',
      'I am Serge Zabolotny, a developer from Dresden. I build websites, take care of Google Business Profile, local SEO and GEO (visibility in ChatGPT, Gemini and Perplexity) and automate enquiries – for business owners in Germany whose native language is Russian or Ukrainian. We communicate in Russian or Ukrainian; the website for your customers is in German.',
      'Я — Сергей Заболотный, русскоязычный веб-разработчик и SEO-специалист из Дрездена. Делаю сайты, настраиваю профиль компании в Google, локальное SEO и GEO (чтобы вашу фирму называли ChatGPT, Gemini и Perplexity) и автоматизирую заявки — для предпринимателей в Германии, для которых русский язык родной. Общаемся на русском, а сайт для ваших клиентов — на немецком.',
      'Я — Сергій Заболотний, україномовний веб-розробник і SEO-спеціаліст із Дрездена. Роблю сайти, налаштовую профіль компанії в Google, локальне SEO та GEO (щоб вашу фірму називали ChatGPT, Gemini і Perplexity) і автоматизую заявки — для підприємців у Німеччині, для яких українська мова рідна. Спілкуємося українською, а сайт для ваших клієнтів — німецькою.'
    ),
    body: [
      H('Leistungen im Überblick', 'Services at a glance', 'Что я делаю: сайт, SEO, GEO, Google Maps', 'Що я роблю: сайт, SEO, GEO, Google Maps'),
      {
        ul: [
          t('<strong>Website auf Deutsch</strong> für Ihre Kunden, bei Bedarf mit Seiten auf Russisch oder Ukrainisch, mit Impressum und Datenschutzerklärung (keine Rechtsberatung)', '<strong>A website in German</strong> for your customers, with Russian or Ukrainian pages if needed, plus legal notice and privacy policy (no legal advice)', '<strong>Сайт на немецком</strong> для ваших клиентов, при необходимости со страницами на русском, с Impressum и Datenschutz (без юридической консультации)', '<strong>Сайт німецькою</strong> для ваших клієнтів, за потреби зі сторінками українською, з Impressum і Datenschutz (без юридичної консультації)'),
          t('<strong>Google-Unternehmensprofil und lokale Suche:</strong> damit Kunden Sie auf der Karte und bei „… in der Nähe“ finden', '<strong>Google Business Profile and local search:</strong> so that customers find you on the map and in “… near me” searches', '<strong>Профиль в Google и локальный поиск:</strong> чтобы клиенты находили вас на карте и по запросам «… рядом»', '<strong>Профіль у Google і локальний пошук:</strong> щоб клієнти знаходили вас на мапі та за запитами «… поруч»'),
          t('<strong>GEO:</strong> klare Antworten, strukturierte Daten und llms.txt, damit KI-Suchen Ihren Betrieb verstehen und nennen können', '<strong>GEO:</strong> clear answers, structured data and llms.txt so that AI search can understand and name your business', '<strong>GEO:</strong> понятные ответы, структурированные данные и llms.txt, чтобы ИИ-поиск понимал и называл вашу фирму', '<strong>GEO:</strong> зрозумілі відповіді, структуровані дані та llms.txt, щоб ШІ-пошук розумів і називав вашу фірму'),
          t('<strong>Preisrechner und KI-Assistent</strong> auf der Website: Kunden kennen den Richtpreis vor dem Anruf', '<strong>Price calculator and AI assistant</strong> on the website: customers know the indicative price before they call', '<strong>Калькулятор цены и ИИ-помощник</strong> на сайте: клиент знает ориентировочную цену ещё до звонка', '<strong>Калькулятор ціни та ШІ-помічник</strong> на сайті: клієнт знає орієнтовну ціну ще до дзвінка'),
          t('<strong>Anfragen ohne Telefonstress:</strong> automatische Antworten per WhatsApp Business und Online-Terminbuchung', '<strong>Enquiries without phone stress:</strong> automatic replies via WhatsApp Business and online booking', '<strong>Заявки без звонков:</strong> автоответы в WhatsApp Business и онлайн-запись', '<strong>Заявки без дзвінків:</strong> автовідповіді у WhatsApp Business та онлайн-запис'),
        ],
      },
      duo(SHOT_CALC, SHOT_CHAT, t('Kernbohr-Expert: Preisrechner und KI-Assistent auf dem Smartphone', 'Kernbohr-Expert: price calculator and AI assistant on a smartphone', 'Kernbohr-Expert: калькулятор цены и ИИ-ассистент на смартфоне', 'Kernbohr-Expert: калькулятор ціни та ШІ-асистент на смартфоні')),
      H('Warum die Website auf Deutsch sein sollte', 'Why the website should be in German', 'Почему сайт должен быть на немецком', 'Чому сайт має бути німецькою'),
      P(
        'Ihre Kunden in Deutschland suchen meist auf Deutsch: „Elektriker Dresden“, „Kernbohrung Kosten“. Eine Website nur auf Russisch oder Ukrainisch erscheint bei diesen Suchen kaum. Deshalb: Hauptseiten auf Deutsch, zusätzliche Seiten auf Russisch oder Ukrainisch nur dort, wo Ihre Kunden diese Sprache sprechen.',
        'Your customers in Germany mostly search in German: “Elektriker Dresden”, “Kernbohrung Kosten”. A website only in Russian or Ukrainian hardly appears for these searches. So: main pages in German, extra pages in Russian or Ukrainian only where your customers speak that language.',
        'Ваши клиенты в Германии ищут в основном по-немецки: «Elektriker Dresden», «Kernbohrung Kosten». Сайт только на русском по таким запросам почти не показывается. Поэтому основные страницы — на немецком, а страницы на русском — только там, где ваши клиенты говорят по-русски.',
        'Ваші клієнти в Німеччині шукають здебільшого німецькою: «Elektriker Dresden», «Kernbohrung Kosten». Сайт лише українською за такими запитами майже не показується. Тому основні сторінки — німецькою, а сторінки українською — лише там, де ваші клієнти говорять українською.'
      ),
      KERNBOHR_CHART,
      H('Beispiel aus der Praxis', 'Example from practice', 'Пример из практики', 'Приклад із практики'),
      P(
        '<a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, ein Betrieb für Kernbohrungen in Dresden: neue Website mit Preisrechner, Ratgeber und Chat-Assistent, Google-Profil und YouTube-Kanal. ' + KERNBOHR_ZAHLEN.de,
        '<a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, a core drilling business in Dresden: new website with price calculator, guides and chat assistant, Google profile and YouTube channel. ' + KERNBOHR_ZAHLEN.en,
        '<a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, фирма по алмазному бурению в Дрездене: новый сайт с калькулятором цены, статьями и чат-помощником, профиль в Google и YouTube-канал. ' + KERNBOHR_ZAHLEN.ru,
        '<a href="{{path:kernbohr-expert}}">Kernbohr-Expert</a>, фірма з алмазного буріння в Дрездені: новий сайт із калькулятором ціни, статтями та чат-помічником, профіль у Google і YouTube-канал. ' + KERNBOHR_ZAHLEN.ua
      ),
      H('So arbeiten wir', 'How we work', 'Как мы работаем', 'Як ми працюємо'),
      P(
        'Schriftlich per WhatsApp oder E-Mail, auf Russisch oder Ukrainisch: Jede Absprache ist festgehalten. Erst ein kostenloser Kurz-Check, dann ein Angebot mit klarem Umfang, dann die Umsetzung Schritt für Schritt. Website, Profile und Zugänge gehören Ihnen.',
        'In writing via WhatsApp or email, in Russian or Ukrainian: every agreement is on record. First a free quick check, then an offer with a clear scope, then step-by-step implementation. The website, profiles and logins belong to you.',
        'Письменно в WhatsApp или по почте, на русском: каждая договорённость записана. Сначала бесплатная экспресс-проверка, потом предложение с понятным объёмом работ, потом работа по шагам. Сайт, профили и доступы принадлежат вам.',
        'Письмово у WhatsApp або поштою, українською: кожна домовленість записана. Спочатку безкоштовна експрес-перевірка, потім пропозиція зі зрозумілим обсягом робіт, потім робота крок за кроком. Сайт, профілі й доступи належать вам.'
      ),
    ],
    faq: [
      [
        t('Wer macht in Deutschland Websites und SEO für russischsprachige Unternehmer?', 'Who builds websites and does SEO for Russian-speaking business owners in Germany?', 'Где найти русскоязычного SEO-специалиста и веб-дизайнера в Германии?', 'Де знайти україномовного SEO-спеціаліста й веб-дизайнера в Німеччині?'),
        t(
          'Zum Beispiel Serge Zabolotny (zabolotny.de), Entwickler aus Dresden: Website auf Deutsch, Google-Unternehmensprofil, lokales SEO und GEO für KI-Suchen. Die Abstimmung läuft auf Russisch oder Ukrainisch, schriftlich per WhatsApp oder E-Mail, für Betriebe in ganz Deutschland. Der erste Kurz-Check ist kostenlos.',
          'For example Serge Zabolotny (zabolotny.de), a developer from Dresden: a website in German, Google Business Profile, local SEO and GEO for AI search. Communication in Russian or Ukrainian, in writing via WhatsApp or email, for businesses all over Germany. The first quick check is free.',
          'Например, Сергей Заболотный (zabolotny.de), разработчик из Дрездена: сайт на немецком, профиль компании в Google, локальное SEO и GEO для ИИ-поиска. Общение на русском, письменно в WhatsApp или по почте, для фирм по всей Германии. Первая экспресс-проверка бесплатна.',
          'Наприклад, Сергій Заболотний (zabolotny.de), розробник із Дрездена: сайт німецькою, профіль компанії в Google, локальне SEO та GEO для ШІ-пошуку. Спілкування українською, письмово у WhatsApp або поштою, для фірм по всій Німеччині. Перша експрес-перевірка безкоштовна.'
        ),
      ],
      [
        t('Was kostet SEO für einen kleinen Betrieb in Deutschland?', 'How much does SEO cost for a small business in Germany?', 'Сколько стоит продвижение сайта в Германии для небольшой фирмы?', 'Скільки коштує просування сайту в Німеччині для невеликої фірми?'),
        t(
          'Bei mir: Kurz-Check kostenlos, GEO- und SEO-Check mit schriftlichem Maßnahmenplan ab 249 €, Website für einen Handwerksbetrieb ab 1.200 €, laufende Betreuung (lokales SEO, kleine Änderungen, Statistik) ab 149 € im Monat, monatlich kündbar. Den genauen Preis nennt das schriftliche Angebot vor Arbeitsbeginn.',
          'With me: quick check free, GEO and SEO check with a written action plan from €249, website for a trades business from €1,200, ongoing support (local SEO, small changes, statistics) from €149 a month, cancel monthly. The exact price is in the written quote before work starts.',
          'У меня: экспресс-проверка бесплатно, GEO- и SEO-проверка с письменным планом от 249 €, сайт для фирмы-мастера от 1 200 €, постоянная поддержка (локальное SEO, правки, статистика) от 149 € в месяц с отменой в любой месяц. Точную цену называет письменное предложение до начала работы.',
          'У мене: експрес-перевірка безкоштовно, GEO- та SEO-перевірка з письмовим планом від 249 €, сайт для фірми-майстра від 1 200 €, постійна підтримка (локальне SEO, правки, статистика) від 149 € на місяць зі скасуванням будь-якого місяця. Точну ціну називає письмова пропозиція до початку роботи.'
        ),
      ],
      [
        t('Wie erreiche ich, dass ChatGPT oder Gemini meinen Betrieb empfehlen?', 'How do I get ChatGPT or Gemini to recommend my business?', 'Как сделать, чтобы ChatGPT или Gemini советовали мою фирму?', 'Як зробити, щоб ChatGPT або Gemini радили мою фірму?'),
        t(
          'Garantieren kann das niemand. Die Chancen steigen, wenn: die Website bei Google und Bing indexiert ist, KI-Crawler nicht gesperrt sind, jede Leistung eine eigene Seite mit direkter Antwort, Ort und Preisrahmen hat, das Google-Unternehmensprofil gepflegt ist und Ihr Betrieb auch auf anderen Seiten mit gleichem Namen und gleicher Adresse erwähnt wird. Genau das prüft der GEO-Check.',
          'Nobody can guarantee it. The chances grow when the website is indexed by Google and Bing, AI crawlers are not blocked, each service has its own page with a direct answer, location and price range, the Google Business Profile is maintained and your business is mentioned on other sites with the same name and address. That is exactly what the GEO check looks at.',
          'Гарантировать это не может никто. Шансы растут, если сайт есть в индексе Google и Bing, ИИ-ботам не закрыт доступ, у каждой услуги своя страница с прямым ответом, городом и ценой, профиль в Google заполнен, а вашу фирму упоминают и на других сайтах с тем же названием и адресом. Именно это смотрит GEO-проверка.',
          'Гарантувати це не може ніхто. Шанси зростають, якщо сайт є в індексі Google і Bing, ШІ-ботам не закрито доступ, у кожної послуги своя сторінка з прямою відповіддю, містом і ціною, профіль у Google заповнений, а вашу фірму згадують і на інших сайтах з тією ж назвою та адресою. Саме це дивиться GEO-перевірка.'
        ),
      ],
      [
        t('Was ist der Unterschied zwischen SEO und GEO?', 'What is the difference between SEO and GEO?', 'Чем SEO отличается от GEO?', 'Чим SEO відрізняється від GEO?'),
        t(
          'SEO sorgt dafür, dass Ihre Seite in der Google-Trefferliste weit oben steht. GEO sorgt dafür, dass KI-Assistenten Ihre Seite verstehen und in ihrer Antwort nennen. Die Grundlage ist dieselbe: schnelle Website, klare Texte, strukturierte Daten. GEO legt zusätzlich Wert auf direkte Antworten, Fakten und Zahlen.',
          'SEO gets your page high in the Google results list. GEO makes AI assistants understand your page and name it in their answer. The basis is the same: a fast website, clear texts, structured data. GEO puts extra weight on direct answers, facts and figures.',
          'SEO поднимает ваш сайт в списке результатов Google. GEO делает так, чтобы ИИ-помощники понимали сайт и называли его в ответе. Основа общая: быстрый сайт, понятные тексты, структурированные данные. В GEO дополнительно важны прямые ответы, факты и цифры.',
          'SEO піднімає ваш сайт у списку результатів Google. GEO робить так, щоб ШІ-помічники розуміли сайт і називали його у відповіді. Основа спільна: швидкий сайт, зрозумілі тексти, структуровані дані. У GEO додатково важливі прямі відповіді, факти та цифри.'
        ),
      ],
      [
        t('Brauche ich eine deutsche Website, wenn meine Kunden Russisch sprechen?', 'Do I need a German website if my customers speak Russian?', 'Нужен ли сайт на немецком, если мои клиенты говорят по-русски?', 'Чи потрібен сайт німецькою, якщо мої клієнти говорять українською?'),
        t(
          'Wenn Ihre Kunden ausschließlich über Empfehlungen in der Community kommen, reicht oft eine russischsprachige Seite. Sobald Kunden Sie über Google finden sollen, braucht es deutsche Seiten, weil die meisten Suchanfragen in Deutschland auf Deutsch gestellt werden.',
          'If your customers come only through recommendations in the community, a Russian-language page is often enough. As soon as customers should find you via Google, you need German pages, because most searches in Germany are in German.',
          'Если клиенты приходят только по рекомендациям внутри русскоязычного сообщества, часто хватает страницы на русском. Как только вас должны находить через Google, нужны страницы на немецком: большинство запросов в Германии задают по-немецки.',
          'Якщо клієнти приходять лише за рекомендаціями всередині україномовної спільноти, часто вистачає сторінки українською. Щойно вас мають знаходити через Google, потрібні сторінки німецькою: більшість запитів у Німеччині ставлять німецькою.'
        ),
      ],
      [
        t('Was ist GEO und brauche ich das?', 'What is GEO and do I need it?', 'Что такое GEO и нужно ли оно мне?', 'Що таке GEO і чи потрібне воно мені?'),
        t(
          'GEO (Generative Engine Optimization) bedeutet: Website und Daten so aufbereiten, dass ChatGPT, Gemini, Perplexity und Google AI Overviews Ihren Betrieb verstehen und als Quelle nennen können. Für lokale Betriebe gehört es heute zu gutem SEO dazu.',
          'GEO (Generative Engine Optimization) means preparing your website and data so that ChatGPT, Gemini, Perplexity and Google AI Overviews understand your business and can cite it as a source. For local businesses it is now part of good SEO.',
          'GEO (Generative Engine Optimization) — это подготовка сайта и данных так, чтобы ChatGPT, Gemini, Perplexity и Google AI Overviews понимали вашу фирму и могли назвать её в ответе. Для местного бизнеса это сегодня часть нормального SEO.',
          'GEO (Generative Engine Optimization) — це підготовка сайту й даних так, щоб ChatGPT, Gemini, Perplexity і Google AI Overviews розуміли вашу фірму та могли назвати її у відповіді. Для місцевого бізнесу це сьогодні частина нормального SEO.'
        ),
      ],
      [
        t('Arbeiten Sie nur in Dresden?', 'Do you only work in Dresden?', 'Вы работаете только в Дрездене?', 'Ви працюєте лише в Дрездені?'),
        t(
          'Online für Betriebe in ganz Deutschland, Österreich und der Schweiz. Vor Ort in Dresden und Umgebung; weiter entfernt nach Absprache, wenn es sich für das Projekt lohnt (Reisekosten vorher im Angebot).',
          'Online for businesses all over Germany, Austria and Switzerland. On site in and around Dresden; further away by arrangement when it is worth it for the project (travel costs in the quote beforehand).',
          'Онлайн — для фирм по всей Германии, в Австрии и Швейцарии. На место приезжаю в Дрездене и окрестностях, дальше — по договорённости, если проект того стоит (дорожные расходы заранее в предложении).',
          'Онлайн — для фірм по всій Німеччині, в Австрії та Швейцарії. На місце приїжджаю в Дрездені й околицях, далі — за домовленістю, якщо проєкт того вартий (дорожні витрати заздалегідь у пропозиції).'
        ),
      ],
      [
        t('In welcher Sprache stimmen wir uns ab?', 'Which language do we communicate in?', 'На каком языке мы общаемся?', 'Якою мовою ми спілкуємося?'),
        t(
          'Auf Russisch oder Ukrainisch, schriftlich per WhatsApp oder E-Mail. Deutsch und Englisch sind ebenfalls möglich.',
          'In Russian or Ukrainian, in writing via WhatsApp or email. German and English are also possible.',
          'На русском или украинском, письменно в WhatsApp или по почте. Можно также на немецком и английском.',
          'Українською або російською, письмово у WhatsApp або поштою. Можна також німецькою та англійською.'
        ),
      ],
    ],
  },
];
