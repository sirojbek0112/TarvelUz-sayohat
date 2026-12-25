import type { LocalizedText } from '@/src/types';
import { IMG } from './mockData';

export interface TravelEvent {
  id: string;
  slug: string;
  title: LocalizedText;
  category: 'festival' | 'concert' | 'exhibition' | 'tradition' | 'sport';
  city: LocalizedText;
  regionSlug: string;
  dateLabel: LocalizedText;
  month: string;
  venue: LocalizedText;
  description: LocalizedText;
  priceNote: LocalizedText;
  image: string;
  featured?: boolean;
}

export interface TransportOption {
  id: string;
  type: 'rail' | 'flight' | 'transfer' | 'metro' | 'mountain';
  title: LocalizedText;
  corridor: LocalizedText;
  durationLabel: LocalizedText;
  sampleFareUzs: number;
  frequency: LocalizedText;
  notes: LocalizedText;
  coordinates?: [number, number][];
}

export interface CultureTopic {
  id: string;
  slug: string;
  title: LocalizedText;
  category: LocalizedText;
  region: LocalizedText;
  excerpt: LocalizedText;
  story: LocalizedText;
  image: string;
}

export interface AdventureExperience {
  id: string;
  slug: string;
  title: LocalizedText;
  type: 'mountain' | 'desert' | 'lake' | 'trek';
  difficulty: LocalizedText;
  durationLabel: LocalizedText;
  season: LocalizedText;
  region: LocalizedText;
  description: LocalizedText;
  estimateUzs: number;
  image: string;
}

export interface FamilyRecommendation {
  id: string;
  title: LocalizedText;
  city: LocalizedText;
  ageGroup: LocalizedText;
  summary: LocalizedText;
  tip: LocalizedText;
  href: string;
  image: string;
}

export interface BusinessVenue {
  id: string;
  name: string;
  city: LocalizedText;
  capacity: number;
  spacesCount: number;
  category: LocalizedText;
  description: LocalizedText;
  amenities: LocalizedText[];
  image: string;
}

export interface RewardOffer {
  id: string;
  title: LocalizedText;
  pointsCost: number;
  category: LocalizedText;
  description: LocalizedText;
}

export interface LiveAdvisory {
  id: string;
  region: LocalizedText;
  status: 'normal' | 'seasonal' | 'info';
  title: LocalizedText;
  detail: LocalizedText;
  sourceLabel: string;
}

export const EVENTS: TravelEvent[] = [
  {
    id: 'evt-sharq',
    slug: 'sharq-taronalari-samarkand',
    title: {
      uz: 'Sharq Taronalari xalqaro musiqa festivali',
      ru: 'Международный музыкальный фестиваль «Шарк Тароналари»',
      en: 'Sharq Taronalari International Music Festival',
    },
    category: 'festival',
    city: { uz: 'Samarqand', ru: 'Самарканд', en: 'Samarkand' },
    regionSlug: 'samarkand',
    dateLabel: { uz: 'Avgust (har ikki yilda · namuna)', ru: 'Август (раз в два года · пример)', en: 'August (Biennial · sample schedule)' },
    month: 'Aug',
    venue: { uz: 'Registon maydoni', ru: 'Площадь Регистан', en: 'Registan Square' },
    description: {
      uz: 'YUNESKO shafeligida o‘tkaziladigan, dunyoning o‘nlab mamlakatlaridan musiqachilarni Registon sahnasida birlashtiruvchi yirik madaniy bayram.',
      ru: 'Крупнейший праздник музыки под эгидой ЮНЕСКО, собирающий ансамбли со всего мира на сцене площади Регистан.',
      en: 'Held beneath the illuminated arches of Registan Square, uniting folk ensembles and classical musicians from across the globe.',
    },
    priceNote: { uz: 'Rasmiy jadval va chiptalar e’lon qilinganda yangilanadi', ru: 'Билеты уточняются при официальном анонсе', en: 'Verify official ticket release ahead of travel' },
    image: IMG.registan,
    featured: true,
  },
  {
    id: 'evt-silk-spices',
    slug: 'silk-and-spices-bukhara',
    title: {
      uz: 'Ipak va Ziravorlar festivali',
      ru: 'Фестиваль «Шелк и специи»',
      en: 'Silk & Spices Festival',
    },
    category: 'tradition',
    city: { uz: 'Buxoro', ru: 'Бухара', en: 'Bukhara' },
    regionSlug: 'bukhara',
    dateLabel: { uz: 'May oxiri (namuna)', ru: 'Конец мая (пример)', en: 'Late May (annual · sample)' },
    month: 'May',
    venue: { uz: 'Ark – Labi Hovuz yo‘nalishi', ru: 'Маршрут Арк – Ляби-Хауз', en: 'Ark to Lyabi-Hauz' },
    description: {
      uz: 'Buxoroning tarixiy ko‘chalarida ipak matolar, kulolchilik, ziravorlar, milliy o‘yinlar va osh tanlovlari bilan o‘tadigan yorqin bahor festivali.',
      ru: 'Яркий весенний фестиваль ремесел, пряностей, шелка, народных шествий и конкурса плова в старой Бухаре.',
      en: 'Bukhara’s old town bursts with artisan processions, handwoven ikat markets, spice stalls, and courtyard music.',
    },
    priceNote: { uz: 'Ko‘cha dasturlari odatda bepul', ru: 'Уличные мероприятия обычно бесплатны', en: 'Street parades typically free to attend' },
    image: IMG.bukhara,
    featured: true,
  },
  {
    id: 'evt-navruz',
    slug: 'navruz-celebration-uzbekistan',
    title: {
      uz: 'Navro‘z umumxalq bayrami va Sumalak sayli',
      ru: 'Праздник Навруз и традиционный сумаляк',
      en: 'Navruz Spring Equinox Celebrations',
    },
    category: 'tradition',
    city: { uz: 'Toshkent va barcha hududlar', ru: 'Ташкент и все регионы', en: 'Nationwide' },
    regionSlug: 'tashkent',
    dateLabel: { uz: '21-mart', ru: '21 марта', en: 'March 21 (Annual)' },
    month: 'Mar',
    venue: { uz: 'Xiyobonlar va mahallalar', ru: 'Парки и махалли', en: 'Public parks & historic squares' },
    description: {
      uz: 'Yangi kun va bahor bayrami — sumalak, ko‘k somsa, xalq sayllari, kurash va milliy musiqalar bilan nishonlanadi.',
      ru: 'Праздник весны с сумаляком, зеленой самсой, народными гуляниями, курашом и живой музыкой.',
      en: 'Uzbekistan welcomes spring with overnight sumalak cauldrons, spring herb pastries, concerts, and folk hospitality.',
    },
    priceNote: { uz: 'Bepul ochiq tadbir', ru: 'Свободный вход', en: 'Open public celebration' },
    image: IMG.plov,
    featured: true,
  },
  {
    id: 'evt-lazgi',
    slug: 'lazgi-dance-festival-khiva',
    title: {
      uz: 'Lazgi xalqaro raqs festivali',
      ru: 'Международный фестиваль танца «Лазги»',
      en: 'Lazgi International Dance Festival',
    },
    category: 'concert',
    city: { uz: 'Xiva', ru: 'Хива', en: 'Khiva' },
    regionSlug: 'khorezm',
    dateLabel: { uz: 'Aprel (namuna)', ru: 'Апрель (пример)', en: 'April (Biennial · sample)' },
    month: 'Apr',
    venue: { uz: 'Ichan Qal’a', ru: 'Ичан-Кала', en: 'Itchan Kala' },
    description: {
      uz: 'YUNESKO nomoddiy merosi ro‘yxatidagi Xorazm Lazgi raqsiga bag‘ishlangan sahna tomoshalari va ijodiy uchrashuvlar.',
      ru: 'Сценические выступления и мастер-классы, посвященные хорезмскому танцу лазги из списка ЮНЕСКО.',
      en: 'Celebrates the UNESCO-inscribed Khorezmian dance tradition inside the dramatic earthen walls of Khiva.',
    },
    priceNote: { uz: 'Rasmiy jadvalga qarang', ru: 'Уточняется по программе', en: 'Check official festival calendar' },
    image: IMG.khiva,
  },
  {
    id: 'evt-charvak-summer',
    slug: 'charvak-mountain-gathering',
    title: {
      uz: 'Chorvoq yozgi tog‘ va musiqa uchrashuvi',
      ru: 'Летняя горная встреча на Чарваке',
      en: 'Charvak Summer Alpine Weekend',
    },
    category: 'sport',
    city: { uz: 'Chorvoq', ru: 'Чарвак', en: 'Charvak' },
    regionSlug: 'tashkent',
    dateLabel: { uz: 'Iyul (namuna)', ru: 'Июль (пример)', en: 'July (Sample listing)' },
    month: 'Jul',
    venue: { uz: 'Chorvoq qirg‘og‘i', ru: 'Побережье Чарвака', en: 'Charvak Shoreline' },
    description: {
      uz: 'Ochiq osmon ostidagi akustik kechalar, tog‘da piyoda sayrlar va oilaviy sport o‘yinlari.',
      ru: 'Акустические вечера у воды, легкие горные маршруты и семейные активности.',
      en: 'Open-air acoustic evenings, morning trail walks, and lakeside outdoor gatherings in the Tian Shan.',
    },
    priceNote: { uz: 'Ro‘yxatdan o‘tish talab etiladi (demo)', ru: 'Требуется регистрация (демо)', en: 'Registration varies by organizer (sample)' },
    image: IMG.charvak,
  },
];

export const TRANSPORT_OPTIONS: TransportOption[] = [
  {
    id: 'tr-afrosiyob-sam',
    type: 'rail',
    title: { uz: 'Afrosiyob: Toshkent — Samarqand', ru: 'Афросиаб: Ташкент — Самарканд', en: 'Afrosiyob: Tashkent — Samarkand' },
    corridor: { uz: 'Tezyurar temir yo‘l', ru: 'Скоростной поезд', en: 'High-speed rail' },
    durationLabel: { uz: '2 soat 10 daqiqa', ru: '2 ч 10 мин', en: '2h 10m' },
    sampleFareUzs: 250000,
    frequency: { uz: 'Kuniga bir necha reys (namuna)', ru: 'Несколько рейсов в день (пример)', en: 'Multiple daily departures (sample)' },
    notes: {
      uz: 'Chiptalarni rasmiy temir yo‘l platformasi orqali 30–45 kun oldin olish tavsiya etiladi.',
      ru: 'Рекомендуется покупать билеты за 30–45 дней на официальном сайте.',
      en: 'Reserve via the official rail portal 30–45 days ahead in spring and autumn.',
    },
    coordinates: [
      [41.2995, 69.2401],
      [39.6547, 66.9756],
    ],
  },
  {
    id: 'tr-afrosiyob-buk',
    type: 'rail',
    title: { uz: 'Afrosiyob: Samarqand — Buxoro', ru: 'Афросиаб: Самарканд — Бухара', en: 'Afrosiyob: Samarkand — Bukhara' },
    corridor: { uz: 'Tezyurar temir yo‘l', ru: 'Скоростной поезд', en: 'High-speed rail' },
    durationLabel: { uz: '1 soat 35 daqiqa', ru: '1 ч 35 мин', en: '1h 35m' },
    sampleFareUzs: 190000,
    frequency: { uz: 'Kunlik qatnov (namuna)', ru: 'Ежедневно (пример)', en: 'Daily service (sample)' },
    notes: {
      uz: 'Kogon vokzali Buxoro markazidan 15–20 daqiqalik taksi masofasida joylashgan.',
      ru: 'Станция Каган находится в 15–20 минутах на такси от центра Бухары.',
      en: 'Bukhara station (Kagan) is a 15–20 minute taxi ride from the historic center.',
    },
    coordinates: [
      [39.6547, 66.9756],
      [39.7758, 64.4150],
    ],
  },
  {
    id: 'tr-flight-urgench',
    type: 'flight',
    title: { uz: 'Ichki reys: Toshkent — Urganch (Xiva)', ru: 'Внутренний рейс: Ташкент — Ургенч (Хива)', en: 'Domestic Flight: Tashkent — Urgench (Khiva)' },
    corridor: { uz: 'Avia qatnov', ru: 'Авиаперелет', en: 'Domestic air' },
    durationLabel: { uz: '1 soat 30 daqiqa', ru: '1 ч 30 мин', en: '1h 30m' },
    sampleFareUzs: 950000,
    frequency: { uz: 'Kunlik reyslar (namuna)', ru: 'Ежедневные рейсы (пример)', en: 'Daily flights (sample)' },
    notes: {
      uz: 'Urganch aeroportidan Xiva Ichan Qal’aga mashinada 35 daqiqa.',
      ru: 'От аэропорта Ургенча до Ичан-Калы около 35 минут на авто.',
      en: 'A scenic 35-minute drive connects Urgench Airport to Khiva’s walled city.',
    },
    coordinates: [
      [41.2995, 69.2401],
      [41.3783, 60.3596],
    ],
  },
  {
    id: 'tr-mountain-charvak',
    type: 'mountain',
    title: { uz: 'Shaxsiy transfer: Toshkent — Chorvoq / Chimyon', ru: 'Трансфер: Ташкент — Чарвак / Чимган', en: 'Private Transfer: Tashkent — Charvak' },
    corridor: { uz: 'Tog‘ yo‘nalishi', ru: 'Горная дорога', en: 'Alpine road' },
    durationLabel: { uz: '1 soat 20 daqiqa', ru: '1 ч 20 мин', en: '1h 20m' },
    sampleFareUzs: 420000,
    frequency: { uz: 'So‘rov bo‘yicha', ru: 'По запросу', en: 'On demand' },
    notes: {
      uz: 'Yangi elektr poyezd yoki litsenziyali haydovchi bilan borish qulay.',
      ru: 'Удобно добираться с лицензированным водителем или пригородным поездом.',
      en: 'Comfortable year-round highway; winter tires recommended during snowy weekends.',
    },
    coordinates: [
      [41.2995, 69.2401],
      [41.6167, 69.9833],
    ],
  },
  {
    id: 'tr-tashkent-metro',
    type: 'metro',
    title: { uz: 'Toshkent metrosi va shahar transporti', ru: 'Ташкентское метро и городской транспорт', en: 'Tashkent Metro & City Mobility' },
    corridor: { uz: 'Shahar ichi', ru: 'По городу', en: 'Urban rail' },
    durationLabel: { uz: '10–25 daqiqa', ru: '10–25 мин', en: '10–25 min' },
    sampleFareUzs: 2000,
    frequency: { uz: 'Har 3–5 daqiqada', ru: 'Каждые 3–5 мин', en: 'Every 3–5 min' },
    notes: {
      uz: 'Alisher Navoiy, Paxtakor va Kosmonavtlar bekatlari o‘z me’morchiligi bilan mashhur.',
      ru: 'Станции «Алишер Навои» и «Космонавтов» — настоящие подземные галереи.',
      en: 'Contactless payment accepted at gates; stations double as architectural galleries.',
    },
  },
];

export const CULTURE_TOPICS: CultureTopic[] = [
  {
    id: 'cul-plov',
    slug: 'cuisine-and-hospitality',
    title: { uz: 'Milliy osh va mehmondo‘stlik dasturxoni', ru: 'Плов и культура гостеприимства', en: 'Plov & The Art of Hospitality' },
    category: { uz: 'Gastronomiya', ru: 'Гастрономия', en: 'Cuisine' },
    region: { uz: 'Butun O‘zbekiston', ru: 'Весь Узбекистан', en: 'Nationwide' },
    excerpt: {
      uz: 'YUNESKO merosi ro‘yxatiga kiritilgan palov madaniyati, tandir non va ko‘k choy marosimlari.',
      ru: 'Культура плова в списке ЮНЕСКО, ароматные лепешки из тандыра и чайные традиции.',
      en: 'Explore regional variations of UNESCO-listed plov alongside clay-oven flatbread rituals.',
    },
    story: {
      uz: 'Har bir hududda palov o‘zgacha uslubda tayyorlanadi: Samarqandda qatlamlab, Toshkentda bayramona, Farg‘onada esa devzira guruchidan.',
      ru: 'В каждом регионе свой рецепт: слоеный самаркандский, праздничный ташкентский и насыщенный ферганский на рисе девзира.',
      en: 'Meals anchor community life across Uzbekistan, always opening with freshly baked non placed respectfully on the table and poured green tea.',
    },
    image: IMG.plov,
  },
  {
    id: 'cul-ceramics',
    slug: 'timurid-tilework-ceramics',
    title: { uz: 'Moviy koshinlar va Rishton kulolchiligi', ru: 'Бирюзовые изразцы и риштанская керамика', en: 'Glazed Tilework & Rishtan Ceramics' },
    category: { uz: 'Hunarmandchilik', ru: 'Ремесла', en: 'Handicrafts' },
    region: { uz: 'Farg‘ona / Samarqand', ru: 'Фергана / Самарканд', en: 'Fergana & Samarkand' },
    excerpt: {
      uz: 'Ishqor tabiiy bo‘yog‘i bilan yaratiladigan moviy va ko‘k sopol buyumlar tarixi.',
      ru: 'Секреты природной щелочной глазури и ручной росписи керамических блюд.',
      en: 'Discover how natural plant-ash glazes produce Uzbekistan’s unmistakable lapis and turquoise brilliance.',
    },
    story: {
      uz: 'Rishton va G‘ijduvon ustaxonalarida avloddan-avlodga o‘tib kelayotgan kulolchilik maktablari bugun ham jonli.',
      ru: 'Династии мастеров в Риштане и Гиждуване сохраняют ручную роспись на протяжении веков.',
      en: 'Master ceramic families welcome visitors to observe wheel throwing, botanical pigment mixing, and kiln firing.',
    },
    image: IMG.registan,
  },
  {
    id: 'cul-architecture',
    slug: 'silk-road-architecture',
    title: { uz: 'Ipak yo‘li me’morchiligi va yog‘och o‘ymakorligi', ru: 'Зодчество Шелкового пути и резьба по дереву', en: 'Silk Road Architecture & Woodcarving' },
    category: { uz: 'Me’morchilik', ru: 'Архитектура', en: 'Architecture' },
    region: { uz: 'Buxoro / Xiva', ru: 'Бухара / Хива', en: 'Bukhara & Khiva' },
    excerpt: {
      uz: 'Soya-salqin hovlilar, baland minoralar va yuzlab qayrag‘och ustunli masjidlar.',
      ru: 'Прохладные айваны, минареты и мечети с сотнями резных деревянных колонн.',
      en: 'Passive desert cooling, sculpted brickwork, and centuries-old carved elm columns.',
    },
    story: {
      uz: 'Xiva Juma masjididagi 213 ta yog‘och ustun va Buxoro ganchkorlik san’ati tarixiy muhandislikning noyob namunasidir.',
      ru: '213 резных колонн мечети Джума в Хиве и бухарский ганч объединяют красоту и инженерию.',
      en: 'From Khiva’s Juma Mosque forest of columns to Bukhara’s brick domes, geometry serves both beauty and climate comfort.',
    },
    image: IMG.khiva,
  },
  {
    id: 'cul-bazaars',
    slug: 'bazaars-and-textiles',
    title: { uz: 'Bozorlar, atlas va zardo‘zlik san’ati', ru: 'Базары, икат и золотое шитье', en: 'Living Bazaars & Ikat Silk' },
    category: { uz: 'An’analar', ru: 'Традиции', en: 'Traditions' },
    region: { uz: 'Toshkent / Buxoro / Marg‘ilon', ru: 'Ташкент / Бухара / Маргилан', en: 'Tashkent, Bukhara & Margilan' },
    excerpt: {
      uz: 'Chorsudan Buxoro savdo gumbazlarigacha — matolar, ziravorlar va hunarmandlar dunyosi.',
      ru: 'От купола Чорсу до торговых куполов Бухары: шелк, пряности и узоры.',
      en: 'Step beneath historic domes to meet silk dyers, spice merchants, and gold-thread embroiderers.',
    },
    story: {
      uz: 'Qo‘lda bo‘yalgan abrbandi (ikat) matolari zamonaviy moda uylari e’tiborini ham tortmoqda.',
      ru: 'Ткани абра (икат), окрашенные вручную, вдохновляют дизайнеров по всему миру.',
      en: 'Cloud-dyed ikat silks woven in Margilan remain prized across international fashion and interior studios.',
    },
    image: IMG.tashkent,
  },
];

export const ADVENTURE_EXPERIENCES: AdventureExperience[] = [
  {
    id: 'adv-charvak',
    slug: 'charvak-chimgan-alpine-trail',
    title: { uz: 'Chorvoq va Chimyon tog‘ sayri', ru: 'Горный трек: Чарвак и Чимган', en: 'Charvak & Chimgan Ridge Hike' },
    type: 'mountain',
    difficulty: { uz: 'O‘rta', ru: 'Средний', en: 'Moderate' },
    durationLabel: { uz: '1–2 kun', ru: '1–2 дня', en: '1–2 days' },
    season: { uz: 'May – Oktyabr', ru: 'Май – Октябрь', en: 'May – October' },
    region: { uz: 'Toshkent viloyati', ru: 'Ташкентская область', en: 'Tashkent Region' },
    description: {
      uz: 'G‘arbiy Tyan-Shan tizmalari bo‘ylab panoramali yurish va ko‘l qirg‘og‘ida dam olish.',
      ru: 'Панорамные тропы Западного Тянь-Шаня и отдых у бирюзового озера.',
      en: 'Guided ridge trails overlooking turquoise alpine waters with optional overnight timber chalets.',
    },
    estimateUzs: 890000,
    image: IMG.charvak,
  },
  {
    id: 'adv-desert-yurt',
    slug: 'kyzylkum-yurt-stargazing',
    title: { uz: 'Qizilqum cho‘li va yurt lageri kechasi', ru: 'Юртовый лагерь в пустыне Кызылкум', en: 'Kyzylkum Desert Yurt & Stargazing' },
    type: 'desert',
    difficulty: { uz: 'Oson', ru: 'Легкий', en: 'Easy' },
    durationLabel: { uz: '2 kun / 1 kecha', ru: '2 дня / 1 ночь', en: '2 days / 1 night' },
    season: { uz: 'Aprel – May, Sentyabr', ru: 'Апрель – Май, Сентябрь', en: 'April – May, September' },
    region: { uz: 'Navoiy / Aydarko‘l', ru: 'Навои / Айдаркуль', en: 'Navoi & Aydarkul' },
    description: {
      uz: 'Gulxan atrofida baxshi qo‘shiqlari, yulduzli osmon va Aydarko‘l bo‘yida tong.',
      ru: 'Ночь под звездами в традиционной юрте, ужин у костра и рассвет у озера Айдаркуль.',
      en: 'Experience nomadic hospitality, dusk horizons across Aydarkul Lake, and crystal-clear desert skies.',
    },
    estimateUzs: 1450000,
    image: IMG.bukhara,
  },
  {
    id: 'adv-desert-forts',
    slug: 'khorezm-desert-fortresses',
    title: { uz: 'Qadimiy Xorazm sahro qal’alari ekspeditsiyasi', ru: 'Экспедиция к пустынным крепостям Хорезма', en: 'Ancient Khorezm Desert Citadels' },
    type: 'trek',
    difficulty: { uz: 'O‘rta', ru: 'Средний', en: 'Moderate' },
    durationLabel: { uz: '1 kun', ru: '1 день', en: 'Full day' },
    season: { uz: 'Mart – May, Sentyabr – Oktyabr', ru: 'Март – Май, Сентябрь – Октябрь', en: 'Spring & Autumn' },
    region: { uz: 'Xorazm / Qoraqalpog‘iston', ru: 'Хорезм / Каракалпакстан', en: 'Khorezm & Karakalpakstan' },
    description: {
      uz: 'Ayoz Qal’a va Tuproq Qal’a xarobalari bo‘ylab tarixiy sarguzasht sayohat.',
      ru: 'Поездка к легендарным глиняным цитаделям Аяз-Кала и Топрак-Кала.',
      en: 'Venture beyond Khiva to climb wind-carved ruins of Ayaz Kala and Toprak Kala.',
    },
    estimateUzs: 980000,
    image: IMG.khiva,
  },
];

export const FAMILY_RECOMMENDATIONS: FamilyRecommendation[] = [
  {
    id: 'fam-charvak',
    title: { uz: 'Chorvoq ko‘l bo‘yi oilaviy dam olish', ru: 'Семейный уикенд на Чарваке', en: 'Charvak Lakeside Family Retreat' },
    city: { uz: 'Chorvoq', ru: 'Чарвак', en: 'Charvak' },
    ageGroup: { uz: 'Barcha yoshdagilar', ru: 'Для всех возрастов', en: 'All ages' },
    summary: { uz: 'Keng kottejlar, toza havo va bolalar uchun xavfsiz qirg‘oq sayrlari.', ru: 'Просторные коттеджи, свежий воздух и спокойные прогулки у озера.', en: 'Spacious family chalets, gentle shoreline paths, and crisp mountain air away from city heat.' },
    tip: { uz: 'Yozda kechqurun uchun yengil kiyim oling.', ru: 'Возьмите легкую ветровку на вечер.', en: 'Bring light layers for cooler mountain evenings.' },
    href: '/hotels/charvak-ridge-lodges',
    image: IMG.charvak,
  },
  {
    id: 'fam-tashkent',
    title: { uz: 'Toshkent: Chorsu va metro sarguzashti', ru: 'Ташкент: Чорсу и красивое метро', en: 'Tashkent Bazaar & Metro Discovery' },
    city: { uz: 'Toshkent', ru: 'Ташкент', en: 'Tashkent' },
    ageGroup: { uz: '5+ yosh', ru: '5+ лет', en: 'Ages 5+' },
    summary: { uz: 'Quritilgan mevalar tatish, keng yashil bog‘lar va ertaknamo metro bekatlari.', ru: 'Дегустация сухофруктов, тенистые парки и впечатляющие станции метро.', en: 'Stroller-friendly avenues, dried fruit tasting stalls, and art-filled subway stations.' },
    tip: { uz: 'Bozorga ertalabki salqinda boring.', ru: 'Посетите рынок утром, пока не жарко.', en: 'Visit Chorsu in the morning before midday warmth.' },
    href: '/destinations/chorsu-bazaar',
    image: IMG.tashkent,
  },
  {
    id: 'fam-samarkand',
    title: { uz: 'Samarqand: Qog‘oz ustaxonasi va Registon', ru: 'Самарканд: бумажная мастерская и Регистан', en: 'Samarkand Heritage & Craft Workshop' },
    city: { uz: 'Samarqand', ru: 'Самарканд', en: 'Samarkand' },
    ageGroup: { uz: '6+ yosh', ru: '6+ лет', en: 'Ages 6+' },
    summary: { uz: 'Bolalar uchun qiziqarli qog‘oz yasash jarayoni va keng Registon maydoni.', ru: 'Интерактивное знакомство с ремеслом и просторная площадь Регистан.', en: 'Hands-on mulberry paper crafting paired with open courtyards and high-speed Afrosiyob rail.' },
    tip: { uz: 'Afrosiyob poyezdi sayohatni juda qulay qiladi.', ru: 'Скоростной поезд делает дорогу легкой для детей.', en: 'The 2-hour bullet train keeps travel stress-free for kids.' },
    href: '/destinations/registan-square',
    image: IMG.registan,
  },
];

export const BUSINESS_VENUES: BusinessVenue[] = [
  {
    id: 'biz-tash-grand',
    name: 'Tashkent Boulevard Grand — Executive Center',
    city: { uz: 'Toshkent', ru: 'Ташкент', en: 'Tashkent' },
    capacity: 420,
    spacesCount: 8,
    category: { uz: 'Biznes mehmonxona va konferens-zal', ru: 'Бизнес-отель и конференц-центр', en: 'Conference Hotel' },
    description: {
      uz: 'Xalqaro sammitlar, kengash xonalari va aeroportdan tez yetib borish imkoniyati.',
      ru: 'Залы для международных форумов, переговорные и удобный трансфер из аэропорта.',
      en: 'Executive boardrooms, translation booths, and full-service banquet catering in central Tashkent.',
    },
    amenities: [
      { uz: 'Tezkor Wi-Fi', ru: 'Высокоскоростной Wi-Fi', en: 'Dedicated fiber Wi-Fi' },
      { uz: 'Tarjima kabinalari', ru: 'Кабины синхронного перевода', en: 'Interpretation booths' },
      { uz: 'VIP transfer', ru: 'VIP-трансфер', en: 'Executive transfers' },
    ],
    image: IMG.tashkent,
  },
  {
    id: 'biz-sam-forum',
    name: 'Samarkand Heritage Forum Suites',
    city: { uz: 'Samarqand', ru: 'Самарканд', en: 'Samarkand' },
    capacity: 260,
    spacesCount: 5,
    category: { uz: 'Tarixiy muhitdagi korporativ maskan', ru: 'Корпоративные встречи в Самарканде', en: 'Retreat & Forum Venue' },
    description: {
      uz: 'Strategik uchrashuvlar, madaniy kechki ovqatlar va jamoaviy sayohat dasturlari.',
      ru: 'Стратегические сессии, гала-ужины и культурная программа для делегаций.',
      en: 'Pairs modern seminar infrastructure with private evening heritage walks across Samarkand.',
    },
    amenities: [
      { uz: 'Plenum zali', ru: 'Пленарный зал', en: 'Plenary hall' },
      { uz: 'Gala ovqatlanish', ru: 'Гала-ужины', en: 'Private gala dining' },
      { uz: 'Gid hamrohligi', ru: 'Сопровождение гидов', en: 'Multilingual hosts' },
    ],
    image: IMG.registan,
  },
];

export const REWARD_OFFERS: RewardOffer[] = [
  {
    id: 'rw-plov-tasting',
    title: { uz: 'Milliy palov degustatsiyasi vaucheri (namuna)', ru: 'Ваучер на дегустацию плова (демо)', en: 'Samarkand Plov Tasting Voucher (Demo)' },
    pointsCost: 400,
    category: { uz: 'Gastronomiya', ru: 'Гастрономия', en: 'Dining' },
    description: { uz: 'Hamkor restoranlarda bir martalik chegirma taklifi namunasi.', ru: 'Демонстрационная скидка у ресторанов-партнеров.', en: 'Sample partner redemption demonstrating loyalty tier mechanics.' },
  },
  {
    id: 'rw-guide-10',
    title: { uz: 'Shaxsiy gid xizmatiga 10% chegirma (namuna)', ru: 'Скидка 10% на личного гида (демо)', en: '10% Off Private Licensed Guide (Demo)' },
    pointsCost: 750,
    category: { uz: 'Ekskursiyalar', ru: 'Экскурсии', en: 'Guides' },
    description: { uz: 'Istalgan shahardagi 1 kunlik gidlik uchun demo kupon.', ru: 'Демо-купон на дневную экскурсию в любом городе.', en: 'Applicable toward simulated guide requests inside the booking flow.' },
  },
  {
    id: 'rw-lounge',
    title: { uz: 'Butik mehmonxonada kechki chiqish (namuna)', ru: 'Поздний выезд в бутик-отеле (демо)', en: 'Late Checkout Privilege (Demo)' },
    pointsCost: 1100,
    category: { uz: 'Mehmonxona', ru: 'Отели', en: 'Stays' },
    description: { uz: 'Hamkor mehmonxonalarda mavjudlikka qarab imtiyoz namunasi.', ru: 'Пример привилегии при наличии свободных номеров.', en: 'Subject to live property availability upon backend integration.' },
  },
];

export const LIVE_ADVISORIES: LiveAdvisory[] = [
  {
    id: 'live-1',
    region: { uz: 'Samarqand', ru: 'Самарканд', en: 'Samarkand' },
    status: 'seasonal',
    title: { uz: 'Yuqori talab: kuzgi Afrosiyob chiptalari', ru: 'Высокий спрос: билеты на Афросиаб осенью', en: 'Seasonal note: Autumn Afrosiyob rail demand' },
    detail: { uz: 'Bu ma’lumot namuna sifatida keltirilgan. Jonli jadval va bo‘sh o‘rinlar uchun rasmiy temir yo‘l saytini tekshiring.', ru: 'Справочная демо-заметка. Проверяйте актуальное расписание на официальном сайте железных дорог.', en: 'Reference sample note. Always confirm live schedules and seat inventory on official rail channels.' },
    sourceLabel: 'Sample Reference',
  },
  {
    id: 'live-2',
    region: { uz: 'Toshkent / Chorvoq', ru: 'Ташкент / Чарвак', en: 'Tashkent & Charvak' },
    status: 'normal',
    title: { uz: 'Tog‘ yo‘llari va mavsumiy tayyorgarlik', ru: 'Горные трассы и сезонные рекомендации', en: 'Mountain corridor guidance' },
    detail: { uz: 'Jonli ob-havo va yo‘l holati tashqi API ulangandan so‘ng avtomatik yangilanadi.', ru: 'Живые данные о погоде и дорогах появятся после подключения внешнего API.', en: 'Live road conditions and weather feeds are not connected yet; check local forecasts before mountain departures.' },
    sourceLabel: 'Sample Reference',
  },
  {
    id: 'live-3',
    region: { uz: 'Buxoro va Xiva', ru: 'Бухара и Хива', en: 'Bukhara & Khiva' },
    status: 'info',
    title: { uz: 'Yozgi kunduzgi issiqlik bo‘yicha maslahat', ru: 'Совет по летней прогулке в жару', en: 'Desert oasis pacing tip' },
    detail: { uz: 'Issiq oylarda ekskursiyalarni 08:00–11:00 va 17:30 dan keyingi vaqtga rejalashtirish qulay.', ru: 'В теплые месяцы удобнее планировать прогулки утром до 11:00 и после 17:30.', en: 'During warmer months, schedule outdoor monument walks before 11:00 and after 17:30.' },
    sourceLabel: 'Editorial Guidance',
  },
];
