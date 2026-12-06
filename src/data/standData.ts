export type Lang = 'ru' | 'en';

export type LightingMode = 'expo' | 'evening' | 'dynamic';

export type ZoneId =
  | 'overview'
  | 'taif_group'
  | 'taif_nk'
  | 'tgc_16'
  | 'taif_azs'
  | 'utility_room'
  | 'refinery_model'
  | 'chp3_model';

export interface ZoneSpec {
  id: ZoneId;
  shortTitle: { ru: string; en: string };
  title: { ru: string; en: string };
  subtitle: { ru: string; en: string };
  areaBadge: string;
  accentHex: string;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  labelAnchor?: [number, number, number];
  description: { ru: string; en: string };
  specs: { ru: string[]; en: string[] };
  contacts?: {
    name: string;
    phone: string;
    email: string;
  }[];
}

export interface ProductSample {
  id: number;
  nameRu: string;
  nameEn: string;
  grade: string;
  colorHex: string;
  opacity: number;
}

export const BRAND_COLORS = {
  emerald: '#006854', // Pantone 3298 PC
  gold: '#B89763', // Pantone 465 C
  goldBright: '#D4B37A',
  burgundy: '#682B1F', // Pantone 483 C
  galleryWhite: '#F4F3EE',
  warmOak: '#C49A6C',
  darkWalnut: '#3A2820',
  warmLed: '#FFE3B3',
};

export const EXHIBITION_EVENTS = [
  {
    id: 'energoprom',
    datesRu: '31 марта – 2 апреля 2027',
    datesEn: 'March 31 – April 2, 2027',
    nameRu: 'Казанский международный электроэнергетический форум «ЭНЕРГОПРОМ»',
    nameEn: 'Kazan International Energy Forum "ENERGOPROM"',
    venue: 'МВЦ «Казань Экспо»',
  },
  {
    id: 'kazanforum',
    datesRu: '4 – 6 мая 2027',
    datesEn: 'May 4 – 6, 2027',
    nameRu: 'Международный экономический форум «Россия — Исламский мир: КАЗАНЬФОРУМ»',
    nameEn: 'International Economic Forum "Russia – Islamic World: KAZANFORUM"',
    venue: 'МВЦ «Казань Экспо»',
  },
  {
    id: 'oilgaschem',
    datesRu: '24 – 26 августа 2027',
    datesEn: 'August 24 – 26, 2027',
    nameRu: 'Татарстанский нефтегазохимический форум «Казань: нефть, газ, химия»',
    nameEn: 'Tatarstan Petrochemical Forum "Kazan: Oil, Gas, Chemistry"',
    venue: 'МВЦ «Казань Экспо»',
  },
];

export const ZONE_SPECS: Record<ZoneId, ZoneSpec> = {
  overview: {
    id: 'overview',
    shortTitle: { ru: 'Весь стенд', en: 'Full Stand' },
    title: {
      ru: 'Единый выставочный стенд ГК «ТАИФ»',
      en: 'Unified TAIF Group Exhibition Stand',
    },
    subtitle: {
      ru: 'Архитектурная концепция 2027 · 70 м² (10 × 7 м)',
      en: '2027 Exhibition Architecture · 70 m² (10 × 7 m)',
    },
    areaBadge: '70 м² · 80/20',
    accentHex: '#C5A267',
    cameraPos: [8.0, 5.3, 10.6],
    cameraTarget: [0, 1.45, -0.1],
    description: {
      ru: 'Открытый 1-этажный островной стенд европейской стилистики с доминирующим центральным ядром Группы компаний ТАИФ и тремя гармонично интегрированными зонами дочерних обществ: АО «ТАИФ-НК», АО «ТГК-16» и ООО «ТАИФ-НК АЗС».',
      en: 'Open single-level European-style exhibition pavilion anchored by the central TAIF Group core and three integrated subsidiary zones: TAIF-NK, TGC-16, and TAIF-NK AZS.',
    },
    specs: {
      ru: [
        'Площадь застройки 10 × 7 м (70 м²), высота стен до 4,0 м + подвес до 5,8 м',
        'Подиум с закругленными углами и контурной теплой LED-подсветкой',
        'Зонирование: 80% открытая экспозиция и переговоры, 20% закрытая подсобка (5,6 м²)',
        'Единая палитра: Pantone 3298 PC (изумруд), 465 C (золото), 483 C (бордо)',
      ],
      en: [
        '10 × 7 m footprint (70 m²), architectural walls up to 4.0 m + suspended rig at 5.8 m',
        'Rounded-corner raised podium with continuous warm perimeter LED lighting',
        'Zoning: 80% open exhibition & hospitality, 20% closed utility room (5.6 m²)',
        'Brand palette: Pantone 3298 PC (emerald), 465 C (gold), 483 C (burgundy)',
      ],
    },
  },
  taif_group: {
    id: 'taif_group',
    shortTitle: { ru: 'ГК «ТАИФ»', en: 'TAIF Group' },
    title: {
      ru: 'Главный элемент · Группа компаний ТАИФ',
      en: 'Central Anchor · TAIF Group of Companies',
    },
    subtitle: {
      ru: 'Центральная медиа-стена 5,2 × 3,1 м · Единый ресепшен · Подвесная конструкция',
      en: 'Central 5.2 × 3.1 m Seamless LED Wall · Main Reception · Overhead Canopy',
    },
    areaBadge: 'Центр · 3–5 чел.',
    accentHex: '#006854',
    cameraPos: [0.2, 2.75, 6.5],
    cameraTarget: [0, 1.85, -1.0],
    labelAnchor: [0.35, 4.35, -2.65],
    description: {
      ru: 'Доминанта стенда объединяет три компании под единым брендом. Бесшовный LED-экран 5,2 × 3,1 м на реечной стене из теплого дуба, объемный подсвеченный фриз и высокий подвес над павильоном формируют узнаваемый силуэт со всех проходов павильона.',
      en: 'The stand centerpiece unites all three subsidiaries under one umbrella. A seamless 5.2 × 3.1 m LED video wall framed by warm oak slats, volumetric backlit frieze, and high suspended canopy ensure visibility across the expo hall.',
    },
    specs: {
      ru: [
        'Бесшовная видеопанель 5,2 × 3,1 м (выше минимума ТЗ 5 × 3 м) с RU/EN контентом',
        'Подвесная конструкция 5,0 × 2,6 м на высоте 5,0–5,8 м с 4-сторонним логотипом',
        'Единая стойка-ресепшен выдвинута ближе к переднему краю с подсветкой, 4 логотипами и 4 барными стульями',
        'Просторная переговорная зона со свободными проходами: 3 дизайнерских стола и 9 кресел',
      ],
      en: [
        'Seamless 5.2 × 3.1 m LED panel (exceeding 5 × 3 m spec) with bilingual RU/EN media',
        'Suspended overhead canopy (5.0 × 2.6 m) at 5.0–5.8 m height with 4-sided branding',
        'Illuminated unified reception desk near the front edge featuring all 4 logos and 4 stools',
        'Airy open lounge zone with wide walkways, 3 meeting tables, and 9 armchairs',
      ],
    },
    contacts: [
      { name: 'Мухаметзянов И.Т.', phone: '(843) 277-94-48', email: 'MukhametzyanovIT@taif.ru' },
      { name: 'Уразов А.А.', phone: '(843) 277-94-48', email: 'UrazovAA@taif.ru' },
    ],
  },
  taif_nk: {
    id: 'taif_nk',
    shortTitle: { ru: 'ТАИФ-НК', en: 'TAIF-NK' },
    title: {
      ru: 'Зона 1 · АО «ТАИФ-НК» — нефтепереработка',
      en: 'Zone 1 · TAIF-NK — Oil Refining',
    },
    subtitle: {
      ru: 'Тач-экран на стойке (НПЗ) · 19 колб по краю после ТВ',
      en: 'Touchscreen Stand (Refinery) · 19 Edge Samples After TV',
    },
    areaBadge: '2 сотрудника · 19 колб',
    accentHex: '#B89763',
    cameraPos: [1.1, 2.55, 2.05],
    cameraTarget: [3.65, 1.35, -0.95],
    labelAnchor: [4.35, 4.25, -2.02],
    description: {
      ru: 'Технологическая экспозиция нефтеперерабатывающего комплекса: пилон с ТВ-панелью на краю стенда, следующая сразу за ним линия из 19 подсвеченных колб 0,5 л с кувертными карточками и наклонный интерактивный тач-экран на стойке с 3D-макетом завода (1150 × 800 мм).',
      en: 'Technological showcase of the refining complex featuring a perimeter TV pylon followed immediately along the stand edge by 19 illuminated 0.5 L sample vessels with place cards, plus an angled interactive touchscreen stand presenting the 1150 × 800 mm 3D refinery model.',
    },
    specs: {
      ru: [
        'Интерактивный наклонный тач-экран на стойке с 3D-макетом НПЗ (без стекла)',
        '19 цилиндрических емкостей 0,5 л с подсветкой и карточками по краю стенда после ТВ',
        'Пилон с объемным логотипом, подписью «нефтепереработка» и ТВ-панелью (>60 см)',
        'Компактная буклетница (RU/EN) по ТЗ и свободное пространство для 2 сотрудников',
      ],
      en: [
        'Angled interactive touchscreen stand displaying the 3D oil refinery model',
        '19 backlit 0.5 L cylindrical vessels + place cards placed along the edge after the TV',
        'Architectural pylon with volumetric logo, "oil refining" caption, and TV (>60 cm)',
        'Slim bilingual RU/EN brochure rack (per spec) and dedicated meeting space for 2 staff',
      ],
    },
    contacts: [
      { name: 'Нургалеев А.Ф.', phone: '(8555) 38-16-77', email: 'Nurgaleev_AF@taifnk.ru' },
      { name: 'Овчинникова А.Р.', phone: '(8555) 38-16-17', email: 'Ovchinnilova_ar@taifnk.ru' },
    ],
  },
  tgc_16: {
    id: 'tgc_16',
    shortTitle: { ru: 'ТГК-16', en: 'TGC-16' },
    title: {
      ru: 'Зона 2 · АО «ТГК-16» — энергетика',
      en: 'Zone 2 · TGC-16 — Power Generation',
    },
    subtitle: {
      ru: 'Тач-экран на стойке (ТЭЦ-3) · Белая стена · ТВ-экран',
      en: 'Touchscreen Stand (CHP-3) · White Wall · TV Display',
    },
    areaBadge: '2 сотрудника · ТЭЦ-3',
    accentHex: '#D4B37A',
    cameraPos: [-1.8, 2.5, 5.0],
    cameraTarget: [-3.55, 1.45, 0.35],
    labelAnchor: [-4.45, 4.35, 0.55],
    description: {
      ru: 'Светлая архитектурная зона генерации энергии выполнена по ТЗ: белая стена с золотистым логотипом в правом верхнем углу, центральной надписью «энергетика», встроенным ТВ-экраном и наклонным тач-экраном на стойке с интерактивным макетом Казанской ТЭЦ-3 — без лишних напольных стоек.',
      en: 'Bright architectural energy zone built to specification: crisp white feature wall with golden volumetric logo in the top-right corner, centered "энергетика" lettering, integrated TV screen, and an angled touchscreen stand presenting the Kazan CHP-3 model cleanly without extra floor clutter.',
    },
    specs: {
      ru: [
        'Наклонный интерактивный тач-экран на стойке с макетом Казанской ТЭЦ-3',
        'Белая стена с золотистым логотипом в правом верхнем углу и надписью «энергетика»',
        'Объемный фриз «ТГК-16» с внутренней подсветкой и ТВ-экран (RU/EN ролики)',
        'Открытый свободный подход к зоне без лишних напольных инфо-стоек',
      ],
      en: [
        'Angled interactive touchscreen stand presenting the Kazan CHP-3 power plant model',
        'White wall with golden top-right volumetric logo and centered "power generation" title',
        'Backlit volumetric "TGC-16" frieze and integrated TV screen (RU/EN corporate reels)',
        'Uncluttered open visitor approach free of non-essential floor info stands',
      ],
    },
    contacts: [
      { name: 'Ишмуратова Ф.Ф.', phone: '(843) 203-75-68', email: 'IshmuratovaFF@tgc16.ru' },
    ],
  },
  taif_azs: {
    id: 'taif_azs',
    shortTitle: { ru: 'ТАИФ-НК АЗС', en: 'TAIF-NK AZS' },
    title: {
      ru: 'Зона 3 · ООО «ТАИФ-НК АЗС» — автозаправочная сеть',
      en: 'Zone 3 · TAIF-NK AZS — Fuel Station Network',
    },
    subtitle: {
      ru: 'Глянцевая стойка-ресепшен · Переговорная (4 кресла + стол) · 2 буклетницы',
      en: 'Glossy Backlit Reception · 4-Seat Meeting Zone · 2 Brochure Stands',
    },
    areaBadge: '2–3 сотрудника · 4 кресла',
    accentHex: '#008C72',
    cameraPos: [1.55, 2.35, 4.55],
    cameraTarget: [3.65, 1.25, 1.85],
    labelAnchor: [4.45, 4.2, 1.85],
    description: {
      ru: 'Зона розничной сети автозаправочных станций сочетает глянцевую подсвеченную стойку-ресепшен с закрытыми внутренними полками, узнаваемый вертикальный световой пилон АЗС, переговорную группу на 4 кресла и две двуязычные буклетницы.',
      en: 'The retail fuel network wing combines a glossy backlit reception counter with lockable interior shelves, a signature emerald illuminated station pylon, a 4-armchair meeting area, and two bilingual brochure stands.',
    },
    specs: {
      ru: [
        'Глянцевая стойка-ресепшен с подсветкой и глухой дверцей для документов изнутри',
        'Открытая переговорная зона: 4 комфортных кресла и 1 круглый стол',
        '2 буклетницы для рекламных материалов на русском и английском языках',
        'Световой пилон с объемным фризом «ТАИФ-НК АЗС» и подписью «автозаправочная сеть»',
      ],
      en: [
        'Glossy backlit reception counter with lockable interior document shelves',
        'Open client negotiation set with 4 comfortable armchairs and 1 table',
        '2 brochure stands for Russian & English marketing catalogs',
        'Illuminated pylon with volumetric "TAIF-NK AZS" frieze and integrated TV display',
      ],
    },
    contacts: [
      { name: 'Бутенко М.В.', phone: '(843) 203-21-90', email: 'm.butenko@taifazs.ru' },
    ],
  },
  utility_room: {
    id: 'utility_room',
    shortTitle: { ru: 'Подсобка (20%)', en: 'Utility (20%)' },
    title: {
      ru: 'Закрытая зона · Подсобное помещение (5,6 м²)',
      en: 'Closed Zone · Backstage Utility Room (5.6 m²)',
    },
    subtitle: {
      ru: '20% площади стенда · Оборудовано для работы персонала',
      en: '20% Stand Footprint · Fully Equipped Staff Backstage',
    },
    areaBadge: '5,6 м² · 20%',
    accentHex: '#8A6B52',
    cameraPos: [-3.8, 4.1, 1.6],
    cameraTarget: [-3.24, 1.25, -1.97],
    labelAnchor: [-3.15, 3.95, -2.05],
    description: {
      ru: 'Функциональная закрытая кладовая площадью 5,6 м² интегрирована в архитектурный объем за стеной из темного ореха. Включает всю необходимую инфраструктуру по ТЗ для комфортной многодневной работы команды на форуме.',
      en: 'A 5.6 m² functional utility room seamlessly concealed behind the dark walnut architectural volume, equipped with all staff hospitality and storage amenities specified in the tender.',
    },
    specs: {
      ru: [
        'Холодильник, кулер с питьевой водой, кофемашина и микроволновая печь',
        'Зеркало в полный рост и вешалки для верхней одежды персонала',
        'Стеллаж для хранения запаса буклетов, сувениров и образцов',
        'Компактный стол со стульями для отдыха и подготовки к переговорам',
      ],
      en: [
        'Refrigerator, water cooler, espresso coffee machine, and microwave',
        'Full-length dressing mirror and coat racks for stand staff',
        'Heavy-duty storage shelving for brochures, corporate gifts, and supplies',
        'Compact staff table with chairs for breaks and meeting prep',
      ],
    },
  },
  refinery_model: {
    id: 'refinery_model',
    shortTitle: { ru: 'Макет завода', en: 'Refinery Model' },
    title: {
      ru: '3D-макет нефтеперерабатывающего комплекса АО «ТАИФ-НК»',
      en: 'TAIF-NK Oil Refinery 3D Scale Model',
    },
    subtitle: {
      ru: 'Наклонный интерактивный тач-экран на стойке',
      en: 'Angled Interactive Touchscreen Display Stand',
    },
    areaBadge: 'Тач-экран · НПЗ',
    accentHex: '#C5A267',
    cameraPos: [1.35, 2.0, 1.15],
    cameraTarget: [2.62, 1.02, -0.78],
    labelAnchor: [2.62, 1.58, -0.78],
    description: {
      ru: 'Лаконичная презентационная стойка с наклонным сенсорным экраном, отображающим интерактивную 3D-схему нефтеперерабатывающего комплекса АО «ТАИФ-НК» (ЭЛОУ-АВТ, КГПТО, резервуарный парк, СУГ и линейка из 19 продуктов).',
      en: 'Sleek architectural pedestal fitted with an angled capacitive touchscreen presenting the interactive 3D schema of the TAIF-NK Oil Refinery (CDU/VDU, hydrocracking, tank farm, LPG, and the 19-product lineup).',
    },
    specs: {
      ru: [
        'Наклонный сенсорный дисплей на брендированной стойке (без стеклянного короба)',
        'Интерактивный выбор узлов: ЭЛОУ-АВТ, КГПТО, СУГ и резервуарный парк',
        'Связка с 19 подсвеченными образцами продукции на боковом краю стенда',
        'Двуязычный интерфейс (RU/EN) и мягкая контурная подсветка цоколя',
      ],
      en: [
        'Ergonomic angled touchscreen mounted on an emerald-and-gold branded pedestal',
        'Interactive process unit explorer: CDU/VDU, Hydrocracking, LPG & Tank Farm',
        'Linked directly to the 19 illuminated product vessels along the stand edge',
        'Bilingual RU/EN touch UI with warm LED plinth illumination',
      ],
    },
  },
  chp3_model: {
    id: 'chp3_model',
    shortTitle: { ru: 'Экран ТЭЦ-3', en: 'CHP-3 Screen' },
    title: {
      ru: 'Интерактивный макет Казанской ТЭЦ-3 (АО «ТГК-16»)',
      en: 'Kazan CHP-3 Interactive Touchscreen (TGC-16)',
    },
    subtitle: {
      ru: 'Наклонный интерактивный тач-экран на стойке',
      en: 'Angled Interactive Touchscreen Display Stand',
    },
    areaBadge: 'Тач-экран · ТЭЦ-3',
    accentHex: '#D4B37A',
    cameraPos: [-1.75, 2.0, 3.05],
    cameraTarget: [-3.22, 1.02, 1.32],
    labelAnchor: [-3.22, 1.58, 1.32],
    description: {
      ru: 'Компактная стойка цвета теплой галереи с наклонным сенсорным экраном для интерактивного обзора Казанской ТЭЦ-3: градирни, турбинный цех, парогазовый блок ПГУ и открытое распределительное устройство 220 кВ.',
      en: 'Minimalist gallery-white pedestal with an angled capacitive touchscreen showcasing the interactive Kazan CHP-3 model: cooling towers, turbine hall, CCGT unit, and 220 kV outdoor switchyard.',
    },
    specs: {
      ru: [
        'Наклонный сенсорный экран на стойке вместо громоздкой стеклянной витрины',
        'Интерактивные схемы градирен, турбинного цеха, ПГУ-блока и ОРУ 220 кВ',
        'Развернута навстречу гостям для удобного обзора с открытого прохода',
        'Двуязычное управление (RU/EN) с высокой читаемостью под выставочным светом',
      ],
      en: [
        'Angled capacitive touchscreen pedestal replacing bulky glass showcases',
        'Interactive views of cooling towers, turbine hall, CCGT unit, and 220 kV grid',
        'Positioned facing visitors along the main open walkway for effortless access',
        'Bilingual RU/EN interface tuned for crisp legibility under expo hall lighting',
      ],
    },
  },
};

export const PRODUCT_SAMPLES: ProductSample[] = [
  { id: 1, nameRu: 'Автобензин АИ-95 Евро-6', nameEn: 'Gasoline AI-95 Euro-6', grade: 'ГОСТ 32513', colorHex: '#F3D27A', opacity: 0.85 },
  { id: 2, nameRu: 'Автобензин АИ-92 Евро-5', nameEn: 'Gasoline AI-92 Euro-5', grade: 'ТР ТС 013', colorHex: '#F7E39C', opacity: 0.82 },
  { id: 3, nameRu: 'Дизель Евро-5 летний', nameEn: 'Diesel Euro-5 Summer', grade: 'ДТ-Л-К5', colorHex: '#D9A84E', opacity: 0.88 },
  { id: 4, nameRu: 'Дизель Евро-5 зимний', nameEn: 'Diesel Euro-5 Winter', grade: 'ДТ-З-К5', colorHex: '#E5BA63', opacity: 0.84 },
  { id: 5, nameRu: 'Дизель арктический', nameEn: 'Arctic Diesel Fuel', grade: 'ДТ-А-К5', colorHex: '#F4DFAC', opacity: 0.78 },
  { id: 6, nameRu: 'Авиакеросин ТС-1', nameEn: 'Jet Fuel TS-1', grade: 'ГОСТ 10227', colorHex: '#E8F3F5', opacity: 0.65 },
  { id: 7, nameRu: 'Авиатопливо Джет А-1', nameEn: 'Aviation Fuel Jet A-1', grade: 'ASTM D1655', colorHex: '#DCF0EE', opacity: 0.68 },
  { id: 8, nameRu: 'Нафта прямогонная', nameEn: 'Straight-Run Naphtha', grade: 'ТУ 38.401', colorHex: '#EFEBD6', opacity: 0.72 },
  { id: 9, nameRu: 'Керосин осветительный', nameEn: 'Illuminating Kerosene', grade: 'КО-25', colorHex: '#EDE6C2', opacity: 0.74 },
  { id: 10, nameRu: 'Вакуумный газойль', nameEn: 'Vacuum Gas Oil (VGO)', grade: 'ВГО-2', colorHex: '#9E6B2E', opacity: 0.92 },
  { id: 11, nameRu: 'Прямогонный мазут', nameEn: 'Straight-Run Fuel Oil', grade: 'М-100', colorHex: '#332419', opacity: 0.96 },
  { id: 12, nameRu: 'Пропан-бутан тех. (СУГ)', nameEn: 'LPG Propane-Butane', grade: 'ПБТ', colorHex: '#D1ECE7', opacity: 0.58 },
  { id: 13, nameRu: 'Пропилен полимерный', nameEn: 'Polymer-Grade Propylene', grade: 'C3H6 99.8%', colorHex: '#CBE8E1', opacity: 0.6 },
  { id: 14, nameRu: 'Бутилен-изобутилен. фр.', nameEn: 'Butylene-Isobutylene Cut', grade: 'БИФ', colorHex: '#E0EDE6', opacity: 0.65 },
  { id: 15, nameRu: 'Бензол нефтяной', nameEn: 'Petroleum Benzene', grade: 'Высш. сорт', colorHex: '#F2F4EC', opacity: 0.66 },
  { id: 16, nameRu: 'Толуол нефтяной', nameEn: 'Petroleum Toluene', grade: 'ГОСТ 14710', colorHex: '#EDEFE2', opacity: 0.66 },
  { id: 17, nameRu: 'Ксилолы нефтяные', nameEn: 'Petroleum Xylenes', grade: 'ГОСТ 9410', colorHex: '#E6E9D8', opacity: 0.68 },
  { id: 18, nameRu: 'Битум дорожный БНД', nameEn: 'Road Bitumen BND 70/100', grade: 'ГОСТ 33133', colorHex: '#1E1A18', opacity: 0.98 },
  { id: 19, nameRu: 'Сера техническая гран.', nameEn: 'Granulated Technical Sulfur', grade: 'Сорт 9998', colorHex: '#E0C848', opacity: 0.94 },
];
