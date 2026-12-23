const DOWNLOAD_LATEST = "https://github.com/Lineage-Script/Lineage2-RB-Monitor-BohPts/releases/download/v1.21.5/YuraRBMonitor_Client_v1.21.5.zip";

const translations = {
  uk: {
    navFeatures:"Можливості", navSetup:"Налаштування", navMap:"Карта РБ", navFaq:"FAQ",
    previewBadge:"Yura RB Monitor • Lineage 2 High Five • BohPts x500",
    heroTitle:"Карта РБ Л2<br>та таймер рейд-босів<br><span>без ручних секундомірів</span>",
    heroLead:"Yura RB Monitor — карта РБ Л2 і raid boss timer для Lineage 2 High Five та BohPts x500. OBS/OCR зчитує системний чат, запускає таймери респу, показує overlay поверх гри та синхронізує активних рейд-босів на онлайн-карті.",
    heroPrimary:"Подивитися, як працює", download:"Завантажити",
    metricBosses:"рейд-босів", metricLanguages:"мови інтерфейсу", metricMap:"синхронізація карти",
    liveInterface:"Живий інтерфейс лаунчера", ocrStatus:"чат розпізнано", mapStatus:"таймери синхронізовано", overlayStatus:"поверх гри",
    whyKicker:"Lineage 2 High Five", whyTitle:"Карта РБ, таймер респу та overlay<br><span>в одному інтерфейсі</span>",
    whyLead:"Замість ручних секундомірів і скрінів у чаті — автоматичне OCR-розпізнавання, raid boss timer та жива карта РБ для фарму на High Five, з конфігурацією під BohPts x500.",
    featureOcrTitle:"OCR системного чату", featureOcrText:"Скрипт знаходить у чаті Lineage 2 повідомлення про появу або смерть РБ та запускає відповідний таймер респу.",
    featureOverlayTitle:"Ігровий overlay", featureOverlayText:"Таймери рейд-босів завжди видно поверх клієнта. Колір, масштаб, позиція та розмір налаштовуються.",
    featureMapTitle:"Онлайн-карта РБ Л2", featureMapText:"Lineage 2 High Five map показує активні таймери, назви босів, координати, живий статус і вікно респу.",
    featureEpicTitle:"Епік та спеціальні події", featureEpicText:"Окремі повідомлення й сценарії для епік-босів, Lilith/Anakim та інших подій сервера.",
    workflowKicker:"Швидке налаштування", workflowTitle:"Покажи скрипту чат —<br><span>решту він зробить сам</span>",
    workflowLead:"Зона захвату налаштовується один раз. Після цього OBS/OCR читає потрібну частину вікна Lineage 2 та автоматично оновлює RB timer і карту.",
    step1Title:"Запусти гру та OBS", step1Text:"WebSocket працює на стандартному порту 4455.",
    step2Title:"Виділи системний чат", step2Text:"Вкажи X, Y, ширину та висоту області OCR.",
    step3Title:"Натисни «Запустити»", step3Text:"Таймери РБ і онлайн-карта оновлюються автоматично.",
    visualGuide:"Візуальна інструкція", chatAreaTitle:"Правильна зона чату", chatAreaText:"У кадрі мають бути системні повідомлення про РБ.",
    settingsKicker:"Гнучкий overlay", settingsTitle:"Таймер РБ поверх гри<br><span>саме там, де зручно</span>",
    detail1Title:"Точне позиціонування", detail1Text:"Координати та розмір задаються чисельно, тому overlay легко поставити в потрібний кут.",
    detail2Title:"Попередній перегляд", detail2Text:"Перевір результат до запуску монітора та не витрачай час у грі.",
    detail3Title:"Підтримка різних роздільностей", detail3Text:"Окремо задається розмір кадру OBS і зона системного чату.",
    mapKicker:"Карта РБ Л2", mapTitle:"Lineage 2 High Five карта РБ<br><span>з живими таймерами респу</span>",
    mapLead:"Шукай потрібного рейд-боса за назвою, дивись його координати та стеж за активними таймерами з ПК або телефона. Карта орієнтована на High Five і поточну конфігурацію BohPts x500.",
    hotspotSearch:"Пошук РБ", hotspotTimer:"Активний таймер", hotspotPoint:"Точка на карті",
    mapBenefit1Title:"Пошук за назвою", mapBenefit1Text:"RU та ENG назви рейд-босів.",
    mapBenefit2Title:"Стани кольорами", mapBenefit2Text:"Живий, респ та тимчасова точка.",
    mapBenefit3Title:"Спільна синхронізація", mapBenefit3Text:"Дані карти РБ оновлюються для всіх користувачів.",
    navGuide:"Довідник РБ",
    atlasKicker:"НОВА ФУНКЦІЯ · YURA RB CONTROL",
    atlasTitle:"72 рейд-боси.<br><span>Від маркера — до маршруту.</span>",
    atlasLead:"Натисни на будь-якого РБ на онлайн-карті та відкрий його довідник: ігровий скриншот, назви RU / EN, локація, телепорт, як дістатися і відео за наявності.",
    atlasPreviewTag:"ПРИКЛАД ІНТЕРФЕЙСУ",
    atlasCardLabel:"ПРИКЛАД КАРТКИ РБ",
    atlasBossName:"Айнхалдер фон Хельман",
    atlasSampleLocationLabel:"Локація",
    atlasSampleLocation:"Прокляте село",
    atlasSampleTeleportLabel:"Телепорт",
    atlasSampleFooter:"Фото боса · Маршрут · YouTube-гайд",
    atlasStatTitle:"Інтерактивний довідник",
    atlasStatText:"Картки рейд-босів відкриваються безпосередньо з маркерів на карті.",
    atlasPhotoTitle:"Реальні скриншоти з гри",
    atlasPhotoText:"Зображення босів допомагають упізнати ціль. Для більшості карток додано авторські ігрові скриншоти.",
    atlasRouteTitle:"Де шукати і куди ТП",
    atlasRouteText:"Назви локацій, точка телепорту, напрямок руху та підказки до місця появи РБ.",
    atlasVideoTitle:"Відео та актуальні таймери",
    atlasVideoText:"Відеогайди за наявності, пошук босів, статуси і синхронізація таймерів в одній карті.",
    atlasCta:"Відкрити карту РБ",
    atlasAccess:"Доступ до карти — після входу через ліцензований лаунчер або прив’язаний телефон.",
    atlasChooseBoss:"ПЕРЕГЛЯНЬ КАРТКИ РБ",
    atlasTabHellmann:"Хельман", atlasTabKelone:"Келона", atlasTabBehemoth:"Бехимос",
    atlasBossKelone:"Відьма Келона", atlasBossBehemoth:"Глава Бехимосів", atlasLocationKelone:"Розпечені Топі",
    atlasWalkHellmann:"З’являється лише вночі за ігровим часом. Від Forest of the Dead прямуй до Cursed Village.",
    atlasWalkKelone:"Спустися до лавової низини, тримайся правого схилу та рухайся до місця появи боса.",
    atlasWalkBehemoth:"На першому рівні Antharas Lair рухайся прямо, на розвилці праворуч, потім ліворуч через кістяний прохід.",
    atlasShowcaseFoot:"Реальні ігрові скриншоти · 72 картки · RU / EN · маршрути · відео",
    trustPillOne:"OBS / OCR зображення чату", trustPillTwo:"Без інжекції в клієнт", trustPillThree:"Без керування персонажем",
    trustKicker:"ПРИНЦИП РОБОТИ · OBS + OCR",
    trustTitle:"Зовнішній інформаційний монітор, не ігровий бот",
    trustText:"За описаною архітектурою Yura RB Monitor розпізнає видимий системний чат із відеопотоку OBS та веде таймери без потреби читати пам’ять гри, вводити код у клієнт чи керувати персонажем. Водночас це не гарантія відсутності блокування: правила конкретного сервера й рішення античіта можуть відрізнятися.",
    faq5Q:"Чи взаємодіє монітор з ігровим клієнтом і чи можливий бан?",
    faq5A:"За описаною архітектурою основний моніторинг працює через OBS та OCR: аналізує видиму картинку чату, а не пам’ять процесу гри, і не керує персонажем. Це не є гарантією відсутності санкцій: правила серверів та робота античітів різняться. Перед використанням перевір правила свого сервера.",
    guidePromoTitle:"Фото рейд-боса, телепорт, маршрут і відео",
    guidePromoText:"Вибери рейд-боса на карті Lineage 2 High Five: переглянь його зображення, рівень (якщо відомий), назву англійською та російською, локацію, точку телепорту, покроковий маршрут і YouTube-гайд за наявності.",
    guidePromoAction:"Відкрити карту РБ ↗",
    seoKicker:"BohPts x500 • High Five", seoTitle:"Raid Boss Timer та карта РБ для Lineage 2",
    seoLead:"Якщо ти шукаєш «карта рб л2», «таймер рб л2», «BohPts x500», «raid boss timer» або «Lineage 2 High Five map», Yura RB Monitor об’єднує ці функції в одному Windows-лаунчері.",
    seoCard1Title:"Карта РБ Л2", seoCard1Text:"Онлайн-карта рейд-босів Lineage 2 High Five з координатами, пошуком і поточними таймерами респу.",
    seoCard2Title:"BohPts x500", seoCard2Text:"Поточна база повідомлень, босів і сценаріїв монітора налаштована під High Five та використання на BohPts x500.",
    seoCard3Title:"Raid Boss Timer", seoCard3Text:"Автоматичний raid boss respawn timer запускається після OCR-розпізнавання повідомлень у системному чаті.",
    languageKicker:"Три мови", languageTitle:"Один інструмент —<br><span>зрозумілий усім</span>",
    languageLead:"Лаунчер, карта РБ, налаштування та основні підказки доступні українською, російською й англійською.",
    faqTitle:"Питання перед<br><span>першим запуском</span>", faqLead:"Коротко про те, що потрібно для стабільної роботи.",
    faq1Q:"Чи потрібно тримати OBS відкритим?", faq1A:"Так. OBS передає зображення системного чату через WebSocket, а монітор розпізнає повідомлення OCR.",
    faq2Q:"Чи можна змінити положення overlay?", faq2A:"Так. У налаштуваннях доступні координати X/Y, ширина, висота, масштаб і колір тексту.",
    faq3Q:"Карта РБ працює на телефоні?", faq3A:"Так. Відкрийте карту на ліцензованому ПК, натисніть «Телефон / QR» і відскануйте одноразовий QR-код. До однієї ліцензії прив’язується один ПК і один мобільний браузер.",
    faq4Q:"Для якого сервера зроблений монітор?", faq4A:"Архітектура розрахована на Lineage 2 High Five. Поточна конфігурація фраз, босів і таймерів орієнтована на BohPts x500; база може адаптуватися під інший сервер.",
    ctaKicker:"Менше рутини. Більше гри.", ctaTitle:"Запусти Yura RB Monitor",
    ctaText:"Встанови компоненти, вибери зону чату та запускай Yura RB Monitor однією кнопкою.",
    downloadNow:"Завантажити Yura RB Monitor", footerNote:"Lineage 2 High Five • BohPts x500 • Карта РБ • Raid Boss Timer • OBS/OCR"
  },
  ru: {
    navFeatures:"Возможности", navSetup:"Настройка", navMap:"Карта РБ", navFaq:"FAQ",
    previewBadge:"Yura RB Monitor • Lineage 2 High Five • BohPts x500",
    heroTitle:"Карта РБ Л2<br>и таймер рейд-боссов<br><span>без ручных секундомеров</span>",
    heroLead:"Yura RB Monitor — карта РБ Л2 и raid boss timer для Lineage 2 High Five и BohPts x500. OBS/OCR читает системный чат, запускает таймеры респа, показывает overlay поверх игры и синхронизирует активных рейд-боссов на онлайн-карте.",
    heroPrimary:"Посмотреть, как работает", download:"Скачать",
    metricBosses:"рейд-боссов", metricLanguages:"языка интерфейса", metricMap:"синхронизация карты",
    liveInterface:"Живой интерфейс лаунчера", ocrStatus:"чат распознан", mapStatus:"таймеры синхронизированы", overlayStatus:"поверх игры",
    whyKicker:"Lineage 2 High Five", whyTitle:"Карта РБ, таймер респа и overlay<br><span>в одном интерфейсе</span>",
    whyLead:"Вместо ручных секундомеров и скринов — автоматическое OCR-распознавание, raid boss timer и живая карта РБ для High Five, с конфигурацией под BohPts x500.",
    featureOcrTitle:"OCR системного чата", featureOcrText:"Монитор находит в чате Lineage 2 сообщения о появлении или смерти РБ и запускает соответствующий таймер респа.",
    featureOverlayTitle:"Игровой overlay", featureOverlayText:"Таймеры рейд-боссов всегда видны поверх клиента. Цвет, масштаб, позиция и размер настраиваются.",
    featureMapTitle:"Онлайн-карта РБ Л2", featureMapText:"Lineage 2 High Five map показывает активные таймеры, названия боссов, координаты, живой статус и окно респа.",
    featureEpicTitle:"Эпик и особые события", featureEpicText:"Отдельные сообщения и сценарии для эпик-боссов, Lilith/Anakim и других серверных событий.",
    workflowKicker:"Быстрая настройка", workflowTitle:"Покажи скрипту чат —<br><span>остальное он сделает сам</span>",
    workflowLead:"Зона захвата настраивается один раз. Затем OBS/OCR читает нужную часть окна Lineage 2 и автоматически обновляет RB timer и карту.",
    step1Title:"Запусти игру и OBS", step1Text:"WebSocket работает на стандартном порту 4455.",
    step2Title:"Выдели системный чат", step2Text:"Укажи X, Y, ширину и высоту области OCR.",
    step3Title:"Нажми «Запустить»", step3Text:"Таймеры РБ и онлайн-карта обновляются автоматически.",
    visualGuide:"Визуальная инструкция", chatAreaTitle:"Правильная зона чата", chatAreaText:"В кадре должны быть системные сообщения о РБ.",
    settingsKicker:"Гибкий overlay", settingsTitle:"Таймер РБ поверх игры<br><span>там, где удобно</span>",
    detail1Title:"Точное позиционирование", detail1Text:"Координаты и размер задаются численно, поэтому overlay легко поставить в нужный угол.",
    detail2Title:"Предварительный просмотр", detail2Text:"Проверь результат до запуска монитора и не трать время в игре.",
    detail3Title:"Поддержка разных разрешений", detail3Text:"Отдельно задаётся размер кадра OBS и зона системного чата.",
    mapKicker:"Карта РБ Л2", mapTitle:"Lineage 2 High Five карта РБ<br><span>с живыми таймерами респа</span>",
    mapLead:"Ищи нужного рейд-босса по названию, смотри координаты и следи за активными таймерами с ПК или телефона. Карта ориентирована на High Five и текущую конфигурацию BohPts x500.",
    hotspotSearch:"Поиск РБ", hotspotTimer:"Активный таймер", hotspotPoint:"Точка на карте",
    mapBenefit1Title:"Поиск по названию", mapBenefit1Text:"RU и ENG названия рейд-боссов.",
    mapBenefit2Title:"Состояния цветом", mapBenefit2Text:"Живой, респ и временная точка.",
    mapBenefit3Title:"Общая синхронизация", mapBenefit3Text:"Данные карты РБ обновляются для всех пользователей.",
    navGuide:"Гид по РБ",
    atlasKicker:"НОВАЯ ФУНКЦИЯ · YURA RB CONTROL",
    atlasTitle:"72 рейд-босса.<br><span>От маркера — к маршруту.</span>",
    atlasLead:"Нажми на любого РБ на онлайн-карте, чтобы открыть его карточку: игровой скриншот, названия RU / EN, локация, телепорт, путь к боссу и видео при наличии.",
    atlasPreviewTag:"ПРИМЕР ИНТЕРФЕЙСА",
    atlasCardLabel:"ПРИМЕР КАРТОЧКИ РБ",
    atlasBossName:"Айнхалдер фон Хельман",
    atlasSampleLocationLabel:"Локация",
    atlasSampleLocation:"Проклятая деревня",
    atlasSampleTeleportLabel:"Телепорт",
    atlasSampleFooter:"Фото босса · Маршрут · YouTube-гайд",
    atlasStatTitle:"Интерактивный справочник",
    atlasStatText:"Карточки рейд-боссов открываются прямо с маркеров на карте.",
    atlasPhotoTitle:"Настоящие скриншоты из игры",
    atlasPhotoText:"Изображения помогут узнать босса. Для большинства карточек добавлены игровые скриншоты автора.",
    atlasRouteTitle:"Где искать и куда ТП",
    atlasRouteText:"Локация, точка телепорта, направление движения и подсказки по пути к РБ.",
    atlasVideoTitle:"Видео и живые таймеры",
    atlasVideoText:"Видеогайды при наличии, поиск боссов, статусы и синхронизация таймеров в одной карте.",
    atlasCta:"Открыть карту РБ",
    atlasAccess:"Доступ к карте — после входа через лицензированный лаунчер или привязанный телефон.",
    atlasChooseBoss:"ПОСМОТРИ КАРТОЧКИ РБ",
    atlasTabHellmann:"Хельман", atlasTabKelone:"Келона", atlasTabBehemoth:"Бехимос",
    atlasBossKelone:"Ведьма Келона", atlasBossBehemoth:"Глава Бехимосов", atlasLocationKelone:"Раскалённые Топи",
    atlasWalkHellmann:"Появляется только ночью по игровому времени. От Forest of the Dead двигайтесь к Cursed Village.",
    atlasWalkKelone:"Спуститесь в лавовую низину, держитесь правого склона и двигайтесь к месту появления босса.",
    atlasWalkBehemoth:"На первом уровне Antharas Lair двигайтесь прямо, на развилке направо, затем налево через костяной проход.",
    atlasShowcaseFoot:"Реальные игровые скриншоты · 72 карточки · RU / EN · маршруты · видео",
    trustPillOne:"OBS / OCR изображения чата", trustPillTwo:"Без инъекций в клиент", trustPillThree:"Без управления персонажем",
    trustKicker:"ПРИНЦИП РАБОТЫ · OBS + OCR",
    trustTitle:"Внешний информационный монитор, а не игровой бот",
    trustText:"Согласно описанной архитектуре Yura RB Monitor распознаёт видимый системный чат из видеопотока OBS и ведёт таймеры без необходимости читать память игры, внедрять код в клиент или управлять персонажем. Однако это не гарантия отсутствия блокировки: правила конкретного сервера и решения античита могут различаться.",
    faq5Q:"Взаимодействует ли монитор с клиентом и возможен ли бан?",
    faq5A:"Согласно описанной архитектуре мониторинг работает через OBS и OCR: анализирует видимое изображение чата, а не память игрового процесса, и не управляет персонажем. Это не гарантия отсутствия санкций: правила серверов и работа античитов различаются. Уточните правила вашего сервера.",
    guidePromoTitle:"Фото рейд-босса, телепорт, маршрут и видео",
    guidePromoText:"Выберите рейд-босса на карте Lineage 2 High Five: посмотрите его изображение и уровень (если известен), русское и английское названия, локацию, точку телепорта, пошаговый маршрут и доступный видеогайд на YouTube.",
    guidePromoAction:"Открыть карту РБ ↗",
    seoKicker:"BohPts x500 • High Five", seoTitle:"Raid Boss Timer и карта РБ для Lineage 2",
    seoLead:"Если вы ищете «карта рб л2», «таймер рб л2», «BohPts x500», «raid boss timer» или «Lineage 2 High Five map», Yura RB Monitor объединяет эти функции в одном Windows-лаунчере.",
    seoCard1Title:"Карта РБ Л2", seoCard1Text:"Онлайн-карта рейд-боссов Lineage 2 High Five с координатами, поиском и текущими таймерами респа.",
    seoCard2Title:"BohPts x500", seoCard2Text:"Текущая база сообщений, боссов и сценариев монитора настроена под High Five и использование на BohPts x500.",
    seoCard3Title:"Raid Boss Timer", seoCard3Text:"Автоматический raid boss respawn timer запускается после OCR-распознавания сообщения в системном чате.",
    languageKicker:"Три языка", languageTitle:"Один инструмент —<br><span>понятный всем</span>",
    languageLead:"Лаунчер, карта РБ, настройки и основные подсказки доступны на украинском, русском и английском.",
    faqTitle:"Вопросы перед<br><span>первым запуском</span>", faqLead:"Коротко о том, что нужно для стабильной работы.",
    faq1Q:"Нужно ли держать OBS открытым?", faq1A:"Да. OBS передаёт изображение системного чата через WebSocket, а монитор распознаёт сообщения OCR.",
    faq2Q:"Можно изменить положение overlay?", faq2A:"Да. В настройках доступны координаты X/Y, ширина, высота, масштаб и цвет текста.",
    faq3Q:"Карта РБ работает на телефоне?", faq3A:"Да. Откройте карту на лицензированном ПК, нажмите «Телефон / QR» и отсканируйте одноразовый QR-код. К одной лицензии привязывается один ПК и один мобильный браузер.",
    faq4Q:"Для какого сервера сделан монитор?", faq4A:"Архитектура рассчитана на Lineage 2 High Five. Текущая конфигурация фраз, боссов и таймеров ориентирована на BohPts x500; база может быть адаптирована под другой сервер.",
    ctaKicker:"Меньше рутины. Больше игры.", ctaTitle:"Запусти Yura RB Monitor",
    ctaText:"Установи компоненты, выбери зону чата и запускай Yura RB Monitor одной кнопкой.",
    downloadNow:"Скачать Yura RB Monitor", footerNote:"Lineage 2 High Five • BohPts x500 • Карта РБ • Raid Boss Timer • OBS/OCR"
  },
  en: {
    navFeatures:"Features", navSetup:"Setup", navMap:"RB Map", navFaq:"FAQ",
    previewBadge:"Yura RB Monitor • Lineage 2 High Five • BohPts x500",
    heroTitle:"Lineage 2 RB map<br>& raid boss timer<br><span>without manual tracking</span>",
    heroLead:"Yura RB Monitor is a Lineage 2 High Five raid boss timer and live RB map for BohPts x500. OBS/OCR reads system-chat events, starts respawn timers, displays an in-game overlay and synchronizes active raid bosses to the online map.",
    heroPrimary:"See how it works", download:"Download",
    metricBosses:"raid bosses", metricLanguages:"interface languages", metricMap:"live map sync",
    liveInterface:"Live launcher interface", ocrStatus:"chat detected", mapStatus:"timers synchronized", overlayStatus:"over the game",
    whyKicker:"Lineage 2 High Five", whyTitle:"Raid boss map, respawn timer and overlay<br><span>in one interface</span>",
    whyLead:"Replace manual stopwatches and chat screenshots with OCR detection, a raid boss timer and a synchronized Lineage 2 High Five map, configured for BohPts x500.",
    featureOcrTitle:"System chat OCR", featureOcrText:"The monitor detects Lineage 2 raid boss spawn or death messages and starts the matching respawn timer.",
    featureOverlayTitle:"In-game overlay", featureOverlayText:"Raid boss timers stay visible above the game client. Color, scale, position and size are configurable.",
    featureMapTitle:"Lineage 2 raid boss map", featureMapText:"The High Five map shows active timers, raid boss names, coordinates, live status and respawn windows.",
    featureEpicTitle:"Epic and special events", featureEpicText:"Dedicated alerts and flows for epic bosses, Lilith/Anakim and other server events.",
    workflowKicker:"Fast setup", workflowTitle:"Show the script your chat —<br><span>it handles the rest</span>",
    workflowLead:"Configure the capture region once. OBS/OCR then reads the required Lineage 2 chat area and automatically updates the RB timer and map.",
    step1Title:"Launch the game and OBS", step1Text:"WebSocket uses the standard port 4455.",
    step2Title:"Select the system chat", step2Text:"Set the OCR region X, Y, width and height.",
    step3Title:"Press “Launch”", step3Text:"Raid boss timers and the online map update automatically.",
    visualGuide:"Visual setup guide", chatAreaTitle:"Correct chat region", chatAreaText:"The frame must include raid boss system messages.",
    settingsKicker:"Flexible overlay", settingsTitle:"Raid boss timers over the game<br><span>exactly where you want them</span>",
    detail1Title:"Precise positioning", detail1Text:"Coordinates and size are numeric, so the overlay is easy to place in any corner.",
    detail2Title:"Instant preview", detail2Text:"Check the result before launching the monitor and save time in game.",
    detail3Title:"Multiple resolutions", detail3Text:"OBS frame size and the system chat region are configured independently.",
    mapKicker:"Lineage 2 High Five map", mapTitle:"Live raid boss map<br><span>with respawn timers</span>",
    mapLead:"Search raid bosses by name, see coordinates and follow active timers from PC or mobile. The current map configuration targets High Five and BohPts x500.",
    hotspotSearch:"Boss search", hotspotTimer:"Active timer", hotspotPoint:"Map location",
    mapBenefit1Title:"Name search", mapBenefit1Text:"RU and ENG raid boss names.",
    mapBenefit2Title:"Color-coded states", mapBenefit2Text:"Alive, respawn and temporary point.",
    mapBenefit3Title:"Shared synchronization", mapBenefit3Text:"RB map data updates for every user.",
    navGuide:"Boss guide",
    atlasKicker:"NEW FEATURE · YURA RB CONTROL",
    atlasTitle:"72 raid bosses.<br><span>From map marker to route.</span>",
    atlasLead:"Select any raid boss marker to open its guide: an in-game screenshot, RU / EN names, location, teleport, directions and a video walkthrough when available.",
    atlasPreviewTag:"INTERFACE PREVIEW",
    atlasCardLabel:"EXAMPLE BOSS GUIDE",
    atlasBossName:"Eilhalder von Hellmann",
    atlasSampleLocationLabel:"Location",
    atlasSampleLocation:"Cursed Village",
    atlasSampleTeleportLabel:"Teleport",
    atlasSampleFooter:"Boss photo · Directions · YouTube guide",
    atlasStatTitle:"Interactive boss encyclopedia",
    atlasStatText:"Open raid-boss guides right from their markers on the map.",
    atlasPhotoTitle:"Real in-game screenshots",
    atlasPhotoText:"Recognize bosses at a glance. Most guides include original gameplay screenshots.",
    atlasRouteTitle:"Where to go and teleport",
    atlasRouteText:"Locations, teleport points, directions and practical hints for reaching the spawn.",
    atlasVideoTitle:"Videos and live respawn timers",
    atlasVideoText:"Video guides when available, boss search, statuses and synchronized timers on one map.",
    atlasCta:"Open raid boss map",
    atlasAccess:"Map access requires a signed-in licensed launcher or linked mobile browser.",
    atlasChooseBoss:"EXPLORE RAID BOSS GUIDES",
    atlasTabHellmann:"Hellmann", atlasTabKelone:"Kelone", atlasTabBehemoth:"Behemoth",
    atlasBossKelone:"Kernon's Faithful Servant Kelone", atlasBossBehemoth:"Behemoth Leader", atlasLocationKelone:"Blazing Swamp",
    atlasWalkHellmann:"Spawns only at night in game time. From Forest of the Dead, head to Cursed Village.",
    atlasWalkKelone:"Descend into the lava basin, keep to the right slope and follow it to the boss spawn.",
    atlasWalkBehemoth:"On the first level of Antharas Lair, head straight, then right at the fork and left through the bone passage.",
    atlasShowcaseFoot:"Original in-game screenshots · 72 guides · RU / EN · routes · videos",
    trustPillOne:"OBS / OCR chat recognition", trustPillTwo:"No game-client injection", trustPillThree:"No character control",
    trustKicker:"HOW IT WORKS · OBS + OCR",
    trustTitle:"An external information companion, not a gameplay bot",
    trustText:"As described, Yura RB Monitor reads visible system-chat video through OBS and OCR and tracks timers without needing to read game-process memory, inject code into the client or control a character. This does not guarantee protection from bans: individual server rules and anti-cheat decisions may differ.",
    faq5Q:"Does the monitor interact with the game client, and can I be banned?",
    faq5A:"The documented workflow uses OBS and OCR to read visible chat imagery rather than game-process memory, and it does not control your character. This cannot guarantee you will never face sanctions: server rules and anti-cheat systems differ. Check the rules of your particular server.",
    guidePromoTitle:"Raid boss images, teleports and video guides",
    guidePromoText:"Select a Lineage 2 High Five raid boss marker to view its image, known level, English name, location, teleport destination, step-by-step route and an available YouTube walkthrough.",
    guidePromoAction:"Open raid boss map ↗",
    seoKicker:"BohPts x500 • High Five", seoTitle:"Lineage 2 High Five raid boss timer & map",
    seoLead:"Yura RB Monitor targets searches such as Lineage 2 raid boss timer, Lineage 2 High Five map, RB map, raid boss respawn timer and BohPts x500 with one practical Windows companion tool.",
    seoCard1Title:"Lineage 2 RB map", seoCard1Text:"Online Lineage 2 High Five raid boss map with coordinates, search and current respawn timers.",
    seoCard2Title:"BohPts x500", seoCard2Text:"The current boss-message database and monitoring scenarios are configured for High Five usage on BohPts x500.",
    seoCard3Title:"Raid Boss Timer", seoCard3Text:"The raid boss respawn timer starts automatically after OCR recognizes a supported system-chat event.",
    languageKicker:"Three languages", languageTitle:"One tool —<br><span>clear to everyone</span>",
    languageLead:"The launcher, RB map, settings and essential guidance are available in Ukrainian, Russian and English.",
    faqTitle:"Questions before<br><span>your first launch</span>", faqLead:"The essentials required for stable operation.",
    faq1Q:"Does OBS need to stay open?", faq1A:"Yes. OBS provides the system chat image through WebSocket and the monitor recognizes messages with OCR.",
    faq2Q:"Can I move the overlay?", faq2A:"Yes. Settings include X/Y coordinates, width, height, scale and text color.",
    faq3Q:"Does the RB map work on mobile?", faq3A:"Yes. Open the map on the licensed PC, select “Phone / QR” and scan the one-time QR code. Each license can link one PC and one mobile browser.",
    faq4Q:"Which server is the monitor configured for?", faq4A:"The architecture targets Lineage 2 High Five. The current phrases, raid bosses and timer configuration are oriented to BohPts x500 and can be adapted to another server.",
    ctaKicker:"Less routine. More game.", ctaTitle:"Launch Yura RB Monitor",
    ctaText:"Install the components, select the chat region and launch Yura RB Monitor with one button.",
    downloadNow:"Download Yura RB Monitor", footerNote:"Lineage 2 High Five • BohPts x500 • RB Map • Raid Boss Timer • OBS/OCR"
  }
};

Object.entries({"uk":{"title":"YURA RB Monitor — таймер РБ і карта Lineage 2 High Five","desc":"Таймер респу рейд-босів Lineage 2 High Five, спільна онлайн-карта РБ, довідник маршрутів та ігровий оверлей. Завантаження для Windows.","heroTitle":"Таймери РБ та карта<br><span>Lineage 2 High Five</span>","heroLead":"Знайди потрібного рейд-боса, перевір маршрут і стеж за часом респу. Монітор автоматично відстежує підтримувані повідомлення системного чату й показує таймери на екрані та спільній карті.","previewBadge":"YURA RB MONITOR · WINDOWS · LINEAGE II","heroPrimary":"Завантажити v1.21.5","download":"Як це працює","releaseNav":"Оновлення","releaseBadge":"НОВА ВЕРСІЯ · v1.21.5","releaseTitle":"Більше зручності.<br><span>Менше зайвих дій.</span>","releaseLead":"v1.21.5: новий вбудований оновлювач і автоматичний вибір джерела OBS. Чистий запуск та фактичне оновлення v1.21.4 → v1.21.5 перевірено.","release1":"Надійне оновлення","release1Text":"Лаунчер перевіряє архів, зберігає резервну копію й запускає нову версію. Перевірено успішну заміну та аварійний відкат.","release2":"Єдиний візуальний редактор","release2Text":"Познач область чату й оверлей в одному вікні. OBS знаходить єдине джерело Lineage II незалежно від його мови чи назви.","release3":"Переклад спілкування · експеримент","release3Text":"Автоматичний переклад видимого вебчату на вибрану мову в окремому оверлеї. Словник L2 допомагає з ігровими термінами. Потрібні Chrome, розширення з дозволом користувача, власний обліковий запис, ключ сервісу перекладу й активна ліцензія.","release4":"Оновлення клієнта","release4Text":"Для v1.20–v1.21.3 один раз завантаж повний ZIP v1.21.5, розпакуй окремо та запусти YuraRB_Launcher.exe. Збережи стару папку. Наступні оновлення — через кнопку «Оновити», добровільно.","releaseNotice":"Експериментальний автоматичний переклад вебчату використовуй лише після уточнення правил та отримання дозволу адміністрації сервера. Сервіси перекладу мають власні ліміти й умови оплати. Старі версії залишаються на GitHub; повідомляй про помилки без ключів і приватних даних.","releaseAction":"Завантажити v1.21.5","upgradeAction":"Інструкція встановлення","whyTitle":"Менше ручних записів.<br><span>Більше часу на гру.</span>","whyLead":"Коли потрібні час респу, місце появи та маршрут до РБ, усе вже перед очима. Один інструмент для Lineage 2 High Five.","featureOcrTitle":"Таймери без секундомірів","featureOcrText":"Підтримувані повідомлення про появу чи смерть РБ автоматично запускають таймер. Достатньо налаштувати видиму область системного чату.","featureOverlayTitle":"Таймери поверх гри","featureOverlayText":"Перевіряй час респу без перемикання вікон. Налаштуй розмір, колір і місце на екрані.","featureMapText":"Знайди РБ за назвою, переглянь координати та поточний стан таймера на спільній карті.","featureEpicTitle":"Епіки та особливі події","featureEpicText":"Переглядай підтримувані події, зокрема епік-босів і Lilith/Anakim, в одному інтерфейсі.","workflowTitle":"Налаштуй область чату<br><span>і відкрий таймери</span>","workflowLead":"Налаштуй видиму область системного чату один раз. Після цього монітор автоматично оновлює підтримувані таймери та карту.","step1Title":"Запусти гру та OBS","step1Text":"OBS передає зображення чату монітору. Стандартний порт WebSocket — 4455.","step2Title":"Вибери системний чат","step2Text":"Відкрий налаштування оверлею, познач зону системного чату та місце оверлею у візуальному редакторі й збережи.","step3Text":"Підтримувані таймери та карта оновлюються автоматично.","settingsKicker":"Налаштуй під себе","detail1Title":"Зручне розташування","detail1Text":"Вибери розмір та місце таймера, щоб він не перекривав потрібні елементи гри.","trustKicker":"ЯК ПРАЦЮЄ МОНІТОР · ПРАВИЛА СЕРВЕРА","trustTitle":"Інформаційний інструмент для гравця","trustText":"Таймери автоматично розпізнають підтримувані системні повідомлення на видимому зображенні чату через OBS/OCR. Окрема функція автоматично перекладає видимий вебчат через розширення браузера; вона експериментальна. Монітор не керує персонажем і не змінює пам’ять гри. Це не гарантує відсутності санкцій і не означає схвалення адміністрацією. Перевір правила свого сервера; використовуй функції лише там, де їх дозволено.","trustPillOne":"Таймери на основі OBS/OCR","trustPillTwo":"Експериментальний автопереклад","trustPillThree":"Без керування персонажем","faq5Q":"Чи дозволено використовувати монітор?","faq5A":"Yura RB Monitor — незалежний сторонній продукт. Таймери автоматично розпізнають системний чат із зображення OBS/OCR, а експериментальна функція перекладає вебчат автоматично. Правила серверів та рішення античіта можуть різнитися. Перевір правила й отримай дозвіл адміністрації перед використанням; відсутність блокування не гарантується.","faq1A":"Так, для таймерів РБ потрібен OBS: він передає зображення системного чату через WebSocket.","ctaText":"Налаштуй монітор і тримай час респу, маршрути та карту РБ під рукою."},"ru":{"title":"YURA RB Monitor — таймер РБ и карта Lineage 2 High Five","desc":"Таймер респа рейд-боссов Lineage 2 High Five, общая онлайн-карта РБ, гайды по маршрутам и игровой оверлей. Скачать для Windows.","heroTitle":"Таймеры РБ и карта<br><span>Lineage 2 High Five</span>","heroLead":"Найди нужного рейд-босса, посмотри маршрут и следи за временем респа. Монитор автоматически отслеживает поддерживаемые сообщения системного чата и показывает таймеры на экране и общей карте.","previewBadge":"YURA RB MONITOR · WINDOWS · LINEAGE II","heroPrimary":"Скачать v1.21.5","download":"Как это работает","releaseNav":"Обновления","releaseBadge":"НОВАЯ ВЕРСИЯ · v1.21.5","releaseTitle":"Больше удобства.<br><span>Меньше лишних действий.</span>","releaseLead":"v1.21.5: новый встроенный обновлятор и автоматический выбор источника OBS. Проверены чистый запуск и реальное обновление v1.21.4 → v1.21.5.","release1":"Надёжное обновление","release1Text":"Лаунчер проверяет архив, сохраняет резервную копию и запускает новую версию. Проверены успешная замена и аварийный откат.","release2":"Единый визуальный редактор","release2Text":"Выбери область чата и оверлей в одном окне. OBS находит единственный источник Lineage II независимо от языка и названия.","release3":"Перевод общения · эксперимент","release3Text":"Автоматический перевод видимого веб-чата на выбранный язык в отдельном оверлее. Словарь L2 помогает с игровыми терминами. Нужны Chrome, расширение с разрешением пользователя, личный аккаунт, ключ сервиса перевода и активная лицензия.","release4":"Обновление клиента","release4Text":"Для v1.20–v1.21.3 один раз скачай полный ZIP v1.21.5, распакуй отдельно и запусти YuraRB_Launcher.exe. Сохрани старую папку. Далее обновления — через кнопку «Обновить», добровольно.","releaseNotice":"Экспериментальный автоматический перевод веб-чата используй только после уточнения правил и получения разрешения администрации сервера. Сервисы перевода имеют свои лимиты и условия оплаты. Старые версии остаются на GitHub; сообщай об ошибках без ключей и личных данных.","releaseAction":"Скачать v1.21.5","upgradeAction":"Инструкция установки","whyTitle":"Меньше ручных записей.<br><span>Больше времени на игру.</span>","whyLead":"Когда нужны время респа, место появления и маршрут до РБ, всё уже перед глазами. Один инструмент для Lineage 2 High Five.","featureOcrTitle":"Таймеры без секундомеров","featureOcrText":"Поддерживаемые сообщения о появлении или смерти РБ автоматически запускают таймер. Достаточно настроить видимую область системного чата.","featureOverlayTitle":"Таймеры поверх игры","featureOverlayText":"Проверяй время респа без переключения окон. Настрой размер, цвет и положение на экране.","featureMapText":"Найди РБ по названию, посмотри координаты и текущее состояние таймера на общей карте.","featureEpicTitle":"Эпики и особые события","featureEpicText":"Просматривай поддерживаемые события, включая эпик-боссов и Lilith/Anakim, в одном интерфейсе.","workflowTitle":"Настрой область чата<br><span>и открой таймеры</span>","workflowLead":"Настрой видимую область системного чата один раз. После этого монитор автоматически обновляет поддерживаемые таймеры и карту.","step1Title":"Запусти игру и OBS","step1Text":"OBS передаёт изображение чата монитору. Стандартный порт WebSocket — 4455.","step2Title":"Выбери системный чат","step2Text":"Открой настройки оверлея, обозначь область системного чата и положение оверлея в визуальном редакторе, сохрани.","step3Text":"Поддерживаемые таймеры и карта обновляются автоматически.","settingsKicker":"Настрой под себя","detail1Title":"Удобное расположение","detail1Text":"Выбери размер и положение таймера, чтобы он не перекрывал нужные элементы игры.","trustKicker":"КАК РАБОТАЕТ МОНИТОР · ПРАВИЛА СЕРВЕРА","trustTitle":"Информационный инструмент для игрока","trustText":"Таймеры автоматически распознают поддерживаемые системные сообщения на видимом изображении чата через OBS/OCR. Отдельная функция автоматически переводит видимый веб-чат через расширение браузера; она экспериментальная. Монитор не управляет персонажем и не изменяет память игры. Это не гарантирует отсутствие санкций и не означает одобрения администрацией. Проверь правила своего сервера; используй функции только там, где это разрешено.","trustPillOne":"Таймеры на основе OBS/OCR","trustPillTwo":"Экспериментальный автоперевод","trustPillThree":"Без управления персонажем","faq5Q":"Разрешено ли использовать монитор?","faq5A":"Yura RB Monitor — независимый сторонний продукт. Таймеры автоматически распознают системный чат с изображения OBS/OCR, а экспериментальная функция автоматически переводит веб-чат. Правила серверов и решения античита могут различаться. Проверь правила и получи разрешение администрации перед использованием; отсутствие блокировки не гарантируется.","faq1A":"Да, для таймеров РБ нужен OBS: он передаёт изображение системного чата через WebSocket.","ctaText":"Настрой монитор и держи время респа, маршруты и карту РБ под рукой."},"en":{"title":"YURA RB Monitor — Lineage 2 High Five Raid Boss Timer & Map","desc":"Lineage 2 High Five raid boss respawn timers, a shared online RB map, route guides and an in-game overlay. Download for Windows.","heroTitle":"Raid Boss timers & map<br><span>Lineage 2 High Five</span>","heroLead":"Find the raid boss, check the route and track respawn time. The monitor automatically recognizes supported system-chat messages and shows timers on screen and on the shared map.","previewBadge":"YURA RB MONITOR · WINDOWS · LINEAGE II","heroPrimary":"Download v1.21.5","download":"See how it works","releaseNav":"Updates","releaseBadge":"NEW RELEASE · v1.21.5","releaseTitle":"More convenience.<br><span>Fewer steps.</span>","releaseLead":"v1.21.5 brings a native updater and multilingual OBS source detection. Clean startup and a real in-app update from v1.21.4 to v1.21.5 were verified.","release1":"Reliable in-app updater","release1Text":"The launcher verifies the archive, preserves a full backup and starts the new version. Successful replacement and recovery after startup failure were tested.","release2":"Unified visual editor","release2Text":"Select the chat area and overlay in one window. OBS detects the unique Lineage II capture source regardless of its language or name.","release3":"Chat across languages · experimental","release3Text":"Automatically translates visible web chat into your selected language in a separate overlay. An L2 glossary helps with game terminology. Requires Chrome, a user-approved extension, your own account and translation service key, and an active license.","release4":"Updating your client","release4Text":"For v1.20–v1.21.3, download the full v1.21.5 ZIP once, extract separately and run YuraRB_Launcher.exe. Keep your old folder. Future updates are optional through the Update button.","releaseNotice":"Use experimental automated browser-chat translation only after checking server rules and obtaining authorization from the administration. Translation providers have their own quotas and billing terms. Older releases remain on GitHub; report errors without credentials or private data.","releaseAction":"Download v1.21.5","upgradeAction":"Installation guide","whyTitle":"Less manual tracking.<br><span>More time to play.</span>","whyLead":"Respawn times, boss locations and routes are together in one place for Lineage 2 High Five.","featureOcrTitle":"Timers without stopwatches","featureOcrText":"Supported boss spawn or death messages automatically start the relevant timer once the visible system-chat area is configured.","featureOverlayTitle":"Timers on screen","featureOverlayText":"Check respawn times without switching windows. Adjust the size, colour and screen position.","featureMapText":"Find an RB by name, see coordinates and check the current timer status on the shared map.","featureEpicTitle":"Epics and special events","featureEpicText":"See supported events, including epic bosses and Lilith/Anakim, in one interface.","workflowTitle":"Select the chat area<br><span>and open your timers</span>","workflowLead":"Set the visible system-chat area once. The monitor then automatically updates supported timers and the map.","step1Title":"Open the game and OBS","step1Text":"OBS sends the chat image to the monitor. The default WebSocket port is 4455.","step2Title":"Select system chat","step2Text":"Open overlay settings, mark the system chat area and overlay position in the visual editor, then save.","step3Text":"Supported timers and the map update automatically.","settingsKicker":"Make it yours","detail1Title":"A comfortable layout","detail1Text":"Set the size and position so the timer does not cover important game elements.","trustKicker":"HOW IT WORKS · SERVER RULES","trustTitle":"An information tool for players","trustText":"Timers automatically recognize supported system messages in visible chat images through OBS/OCR. A separate experimental feature automatically translates visible web chat via a browser extension. The monitor does not control your character or modify game memory. This does not guarantee protection from sanctions or imply approval by the administration. Check your server rules and use features only where permitted.","trustPillOne":"OBS/OCR-based timers","trustPillTwo":"Experimental automatic translation","trustPillThree":"No character control","faq5Q":"Is the monitor permitted?","faq5A":"Yura RB Monitor is an independent third-party tool. Timers automatically recognize system chat from OBS/OCR images, and the experimental feature automatically translates web chat. Server rules and anti-cheat decisions may differ. Check the rules and obtain administration approval before use; protection from bans is not guaranteed.","faq1A":"Yes, OBS is required for RB timers: it sends the system-chat image through WebSocket.","ctaText":"Set up the monitor and keep respawn times, routes and the RB map at hand."}}).forEach(([lang, strings]) => Object.assign(translations[lang], strings));
const seoMeta = {
  uk: {
    title:"YURA RB Monitor — таймер РБ і карта Lineage 2 High Five",
    description:"Таймер респу рейд-босів Lineage 2 High Five, спільна онлайн-карта РБ, довідник маршрутів та ігровий оверлей. Завантаження для Windows.",
    canonical:"https://lineage-script.com/",
    image:"https://lineage-script.com/assets/launcher-v1211-demo.webp"
  },
  ru: {
    title:"YURA RB Monitor — таймер РБ и карта Lineage 2 High Five",
    description:"Таймер респа рейд-боссов Lineage 2 High Five, общая онлайн-карта РБ, гайды по маршрутам и игровой оверлей. Скачать для Windows.",
    canonical:"https://lineage-script.com/ru.html",
    image:"https://lineage-script.com/assets/launcher-v1211-demo.webp"
  },
  en: {
    title:"YURA RB Monitor — Lineage 2 High Five Raid Boss Timer & Map",
    description:"Lineage 2 High Five raid boss respawn timers, a shared online RB map, route guides and an in-game overlay. Download for Windows.",
    canonical:"https://lineage-script.com/en.html",
    image:"https://lineage-script.com/assets/launcher-v1211-demo.webp"
  }
};

const imageSets = {
  launcher: {
    uk: "./assets/launcher-uk.webp",
    ru: "./assets/launcher-ru.webp",
    en: "./assets/launcher-en.webp"
  },
  settings: {
    uk: "./assets/settings-uk.webp",
    ru: "./assets/settings-ru.webp",
    en: "./assets/settings-en.webp"
  },
  map: {
    uk: "./assets/map-ru.webp",
    ru: "./assets/map-ru.webp",
    en: "./assets/map-en.webp"
  }
};

const langButtons = document.querySelectorAll("[data-lang]");
const html = document.documentElement;

function ensureMeta(selector, attrs = {}) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(selector.startsWith("link") ? "link" : "meta");
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  return el;
}

function setSeoMeta(lang) {
  const meta = seoMeta[lang] || seoMeta.uk;
  document.title = meta.title;

  const description = ensureMeta('meta[name="description"]', {name:"description"});
  description.setAttribute("content", meta.description);

  const robots = ensureMeta('meta[name="robots"]', {name:"robots"});
  robots.setAttribute("content", "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1");

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = meta.canonical;

  const alternates = {
    uk:"https://lineage-script.com/",
    ru:"https://lineage-script.com/ru.html",
    en:"https://lineage-script.com/en.html",
    "x-default":"https://lineage-script.com/"
  };
  Object.entries(alternates).forEach(([hreflang, href]) => {
    let link = document.head.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`);
    if (!link) {
      link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = hreflang;
      document.head.appendChild(link);
    }
    link.href = href;
  });

  const social = {
    'meta[property="og:type"]': ["property", "og:type", "website"],
    'meta[property="og:site_name"]': ["property", "og:site_name", "Yura RB Monitor"],
    'meta[property="og:title"]': ["property", "og:title", meta.title],
    'meta[property="og:description"]': ["property", "og:description", meta.description],
    'meta[property="og:url"]': ["property", "og:url", meta.canonical],
    'meta[property="og:image"]': ["property", "og:image", meta.image],
    'meta[name="twitter:card"]': ["name", "twitter:card", "summary_large_image"],
    'meta[name="twitter:title"]': ["name", "twitter:title", meta.title],
    'meta[name="twitter:description"]': ["name", "twitter:description", meta.description],
    'meta[name="twitter:image"]': ["name", "twitter:image", meta.image]
  };
  Object.entries(social).forEach(([selector, values]) => {
    const [attr, key, value] = values;
    const node = ensureMeta(selector, {[attr]:key});
    node.setAttribute("content", value);
  });

  let jsonLd = document.getElementById("yura-software-jsonld");
  if (!jsonLd) {
    jsonLd = document.createElement("script");
    jsonLd.type = "application/ld+json";
    jsonLd.id = "yura-software-jsonld";
    document.head.appendChild(jsonLd);
  }
  jsonLd.textContent = JSON.stringify({
    "@context":"https://schema.org",
    "@type":"SoftwareApplication",
    "name":"Yura RB Monitor",
    "applicationCategory":"UtilitiesApplication",
    "operatingSystem":"Windows 10, Windows 11",
    "url":meta.canonical,
    "downloadUrl":DOWNLOAD_LATEST,
    "image":meta.image,
    "description":meta.description,
    "keywords":[
      "карта РБ Л2",
      "таймер РБ Л2",
      "Lineage 2 High Five map",
      "Lineage 2 raid boss timer",
      "raid boss respawn timer",
      "BohPts x500",
      "Lineage 2 RB map",
      "OBS OCR"
    ]
  });
}

function installSeoSection() {
  if (document.getElementById("seo-lineage2")) return;
  const faq = document.getElementById("faq");
  if (!faq) return;

  const section = document.createElement("section");
  section.className = "section compact";
  section.id = "seo-lineage2";
  section.innerHTML = `
    <div class="shell">
      <div class="section-heading reveal">
        <p class="kicker" data-i18n="seoKicker">BohPts x500 • High Five</p>
        <h2 data-i18n="seoTitle">Raid Boss Timer та карта РБ для Lineage 2</h2>
        <p data-i18n="seoLead">Карта РБ Л2, raid boss timer, Lineage 2 High Five map та BohPts x500 в одному Windows-інструменті.</p>
      </div>
      <div class="feature-grid">
        <article class="feature-card reveal tilt">
          <div class="icon-shell">⌖</div>
          <h3 data-i18n="seoCard1Title">Карта РБ Л2</h3>
          <p data-i18n="seoCard1Text">Онлайн-карта рейд-босів Lineage 2 High Five.</p>
          <span class="feature-index">RB</span>
        </article>
        <article class="feature-card reveal delay-1 tilt">
          <div class="icon-shell">×500</div>
          <h3 data-i18n="seoCard2Title">BohPts x500</h3>
          <p data-i18n="seoCard2Text">Конфігурація під High Five та BohPts x500.</p>
          <span class="feature-index">L2</span>
        </article>
        <article class="feature-card reveal delay-2 tilt">
          <div class="icon-shell">⏱</div>
          <h3 data-i18n="seoCard3Title">Raid Boss Timer</h3>
          <p data-i18n="seoCard3Text">Автоматичний таймер респу після OCR-події.</p>
          <span class="feature-index">T</span>
        </article>
      </div>
    </div>`;
  faq.parentNode.insertBefore(section, faq);
}

function setLanguage(lang) {
  const dict = translations[lang] || translations.uk;
  html.lang = lang;
  localStorage.setItem("yura-site-lang", lang);

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.dataset.i18nHtml;
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  document.querySelectorAll("[data-lang-image]").forEach(button => {
    const type = button.dataset.langImage;
    const img = button.querySelector("img");
    if (img && imageSets[type]) img.src = imageSets[type][lang];
  });

  langButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.lang === lang));
  setSeoMeta(lang);
}

// Permanent version-independent download URL.
document.querySelectorAll('a[href*="/releases/latest/download/YuraRBMonitor_Client_"]').forEach(a => {
  a.href = DOWNLOAD_LATEST;
});

installSeoSection();

(function installLandingLinks() {
  const section = document.getElementById("seo-lineage2");
  if (!section || document.getElementById("seoLandingLinks")) return;

  const grid = section.querySelector(".feature-grid");
  if (!grid) return;

  const cards = grid.querySelectorAll(".feature-card");

  const links = [
    {
      href: "/lineage2-rb-map.html",
      label: "Карта РБ Л2 →"
    },
    {
      href: "/bohpts-x500-rb-timer.html",
      label: "BohPts x500 →"
    },
    {
      href: "/lineage2-rb-map.html",
      label: "Raid Boss Map →"
    }
  ];

  cards.forEach((card, index) => {
    const info = links[index];
    if (!info) return;

    card.classList.add("seo-link-card");

    const a = document.createElement("a");
    a.href = info.href;
    a.className = "seo-more";
    a.textContent = info.label;

    card.appendChild(a);
  });

  const row = document.createElement("div");
  row.id = "seoLandingLinks";
  row.className = "seo-landing-links";

  row.innerHTML = `
    <a href="/lineage2-rb-map.html">
      Lineage 2 High Five RB Map
    </a>

    <a href="/bohpts-x500-rb-timer.html">
      BohPts x500 Raid Boss Timer
    </a>
  `;

  grid.after(row);
})();

// Language links navigate to server-rendered localized pages.
const queryLang = new URLSearchParams(window.location.search).get("lang");
const path = window.location.pathname.toLowerCase();
const pathLang = path.endsWith("/ru.html")
  ? "ru"
  : path.endsWith("/en.html")
    ? "en"
    : null;
const initialLang = pathLang || "uk";
setLanguage(initialLang);

const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 18), {passive:true});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
});
mainNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  mainNav.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {threshold:.14});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll("[data-lightbox]").forEach(btn => {
  btn.addEventListener("click", () => {
    const img = btn.querySelector("img");
    lightboxImage.src = img.currentSrc || img.src;
    lightboxImage.alt = img.alt || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

const finePointer = matchMedia("(pointer:fine)").matches;
if (finePointer && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
  document.querySelectorAll(".tilt").forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      const base = card.classList.contains("frame-hero") ? "rotateY(-5deg) rotateX(2deg) " : "";
      card.style.transform = `${base}rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-2px)`;
    });
    card.addEventListener("pointerleave", () => card.style.transform = "");
  });
}

const sparks = document.getElementById("sparks");
for (let i = 0; i < 26; i++) {
  const s = document.createElement("span");
  s.className = "spark";
  s.style.left = `${Math.random() * 100}%`;
  s.style.setProperty("--duration", `${8 + Math.random() * 12}s`);
  s.style.setProperty("--delay", `${-Math.random() * 18}s`);
  s.style.setProperty("--drift", `${-40 + Math.random() * 80}px`);
  s.style.width = s.style.height = `${1 + Math.random() * 2.4}px`;
  sparks.appendChild(s);
}


/* Accessible Raid Boss atlas tabs — read-only marketing preview, no game or Firebase access. */
(function initRaidBossAtlas() {
  const tabs = [...document.querySelectorAll('[data-rb-atlas-tab]')];
  const panels = [...document.querySelectorAll('[data-rb-atlas-panel]')];
  if (!tabs.length || tabs.length !== panels.length) return;
  function activate(tab, moveFocus = false) {
    const id = tab.dataset.rbAtlasTab;
    for (const btn of tabs) {
      const active = btn === tab;
      btn.setAttribute("aria-selected", String(active));
      btn.tabIndex = active ? 0 : -1;
    }
    for (const panel of panels) panel.hidden = panel.dataset.rbAtlasPanel !== id;
    if (moveFocus) tab.focus();
  }
  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", event => {
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (index + tabs.length - 1) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      activate(tabs[next], true);
    });
  }
  activate(tabs.find(tab => tab.getAttribute("aria-selected") === "true") || tabs[0]);
})();
