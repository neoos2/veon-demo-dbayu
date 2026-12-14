// Facts only from veon/client.json (BA-F001…BA-F017) and audit/facts.json. Nothing here is invented.

export const SOON = "Розділ у розробці";

export const phones = {
  free: { label: "0800 4000 65", href: "tel:0800400065", note: "безкоштовно" },
  mobile: [
    { label: "+380 50 100 00 65", href: "tel:+380501000065" },
    { label: "+380 97 105 00 65", href: "tel:+380971050065" },
  ],
} as const;

export const channels = {
  viber: "viber://chat?number=%2B380501000065",
  telegram: "https://t.me/+380501000065",
  direct: "https://ig.me/m/dbayu.mc",
  email: "dbayu.mc@gmail.com",
} as const;

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/dbayu.mc/" },
  { name: "Facebook", href: "https://www.facebook.com/dbayu.mc" },
  { name: "YouTube", href: "https://www.youtube.com/@dbayumc480" },
] as const;

export const address = {
  street: "вул. Петра Лінтура, 15/6",
  city: "м. Ужгород, Закарпатська область",
  map: "https://maps.app.goo.gl/BDkZWF3U8aCRfdoJ6",
} as const;

export const legal = {
  company: "ТОВ «ДБАЮ», код ЄДРПОУ 44990922",
  license: "Ліцензія на медичну практику: наказ МОЗ України № 1285 від 17.07.2023",
} as const;

/** BA-F002. Day index follows Date.getDay(): 0 = Sunday. */
export interface Day { key: number; short: string; name: string; open: string; close: string; }
export const week: Day[] = [
  { key: 1, short: "Пн", name: "Понеділок", open: "08:00", close: "19:00" },
  { key: 2, short: "Вт", name: "Вівторок", open: "08:00", close: "19:00" },
  { key: 3, short: "Ср", name: "Середа", open: "08:00", close: "19:00" },
  { key: 4, short: "Чт", name: "Четвер", open: "08:00", close: "19:00" },
  { key: 5, short: "Пт", name: "Пʼятниця", open: "08:00", close: "19:00" },
  { key: 6, short: "Сб", name: "Субота", open: "09:00", close: "16:00" },
  { key: 0, short: "Нд", name: "Неділя", open: "10:00", close: "16:00" },
];

/** Index of directions. Prices: BA-F008 (прайс, актуально на 04.12.2026) and audit/facts.json (description сторінок напрямів). */
export interface Direction { name: string; price?: string; }
export interface RouteGroup {
  id: string; tab: string; title: string; lead: string;
  img: { src: string; w: number; h: number; alt: string; srcset?: string };
  items: Direction[];
  extra?: string;
}

export const homeVisit = "Виклик лікаря додому в межах міста — 2500 грн";

export const routes: RouteGroup[] = [
  {
    id: "kids", tab: "Дітям", title: "Дітям",
    lead: "Від народження до повноліття: педіатр, грудне вигодовування, дитячі спеціалісти.",
    img: { src: "img/route-kids-345.webp", w: 345, h: 431, alt: "Маленька дівчинка біля столика з пробірками в кабінеті «Дбаю»" },
    items: [
      { name: "Педіатр", price: "первинний прийом 800 грн" },
      { name: "Вакцинація" },
      { name: "Дитячий кардіолог" },
      { name: "Консультант з грудного вигодовування" },
      { name: "Алерголог дитячий" },
      { name: "Імунолог дитячий" },
      { name: "Невролог дитячий" },
      { name: "Дієтолог дитячий" },
      { name: "Психіатр дитячий" },
      { name: "Психолог дитячий" },
    ],
    extra: homeVisit,
  },
  {
    id: "adults", tab: "Дорослим", title: "Дорослим",
    lead: "Сімейний лікар і вузькі спеціалісти, косметологія.",
    img: { src: "img/route-adults-800.webp", srcset: "img/route-adults-480.webp 480w, img/route-adults-800.webp 800w", w: 800, h: 1000, alt: "Лікарка в червоному робить щеплення пацієнтці" },
    items: [
      { name: "Сімейний лікар", price: "первинний прийом 800 грн" },
      { name: "Гінеколог", price: "прийом 900 грн" },
      { name: "Ендокринолог" },
      { name: "Гастроентеролог", price: "прийом 1000 грн" },
      { name: "Косметологія", price: "від 150 грн" },
      { name: "Дієтолог" },
      { name: "Імунолог" },
      { name: "Алерголог" },
      { name: "Пульмонолог" },
      { name: "Ревматолог" },
      { name: "Гематолог" },
      { name: "Дерматолог" },
      { name: "Трихолог" },
      { name: "Психіатр" },
      { name: "Психолог" },
      { name: "Лазерна епіляція" },
      { name: "Масаж" },
    ],
    extra: homeVisit,
  },
  {
    id: "diagnostics", tab: "Діагностика", title: "Діагностика",
    lead: "Обстеження на місці — дорослим і дітям.",
    img: { src: "img/route-diagnostics-800.webp", srcset: "img/route-diagnostics-480.webp 480w, img/route-diagnostics-800.webp 800w", w: 800, h: 1000, alt: "Холтер ЕКГ: лікарка в рукавичках налаштовує прилад" },
    items: [
      { name: "Ультразвукова діагностика", price: "УЗД черевної порожнини 800 грн" },
      { name: "Функціональна діагностика", price: "ЕКГ 250 грн" },
      { name: "Лабораторна діагностика" },
      { name: "Check-up пакети", price: "жінки 18–29 років 5075 грн" },
    ],
  },
  {
    id: "vaccination", tab: "Вакцинація", title: "Вакцинація",
    lead: "Щеплення дорослих і дітей. Вакцина від грипу Ваксігрип — в наявності.",
    img: { src: "img/route-vaccination-800.webp", srcset: "img/route-vaccination-480.webp 480w, img/route-vaccination-800.webp 800w", w: 800, h: 1000, alt: "Мама з донькою в кабінеті біля календаря щеплень" },
    items: [
      { name: "Вакцинація дітей" },
      { name: "Вакцинація дорослих" },
      { name: "Вакцина від грипу" },
    ],
  },
];

export interface Doctor { name: string; role: string; who: string; slug: string; }
/** Портрети і посади — з головної поточного сайту; «дорослим / дітям» — за списками лікарів у меню сайту. */
export const doctors: Doctor[] = [
  { slug: "dovhanych-iuliia", name: "Довганич Юлія Євгенівна", role: "Медичний директор, сімейний лікар, гастроентеролог", who: "дорослим" },
  { slug: "kalynych-myroslava", name: "Калинич Мирослава Юріївна", role: "Сімейний лікар", who: "дорослим" },
  { slug: "iakym-iryna", name: "Яким Ірина Юріївна", role: "Сімейний лікар, дорослий та дитячий дієтолог", who: "дорослим і дітям" },
  { slug: "mykyta-iryna", name: "Микита Ірина Володимирівна", role: "Сімейний лікар", who: "дорослим" },
  { slug: "lyhyrda-oleksandra", name: "Лигирда Олександра Вікторівна", role: "Сімейний лікар, дерматолог", who: "дорослим" },
  { slug: "shushman-ivanna", name: "Шушман Іванна Володимирівна", role: "Сімейний лікар, ендокринолог, PhD (к.м.н.)", who: "дорослим" },
  { slug: "pryslipska-sofiia", name: "Присліпська Софія Олегівна", role: "Сімейний лікар", who: "дорослим" },
  { slug: "ihnatko-olesia", name: "Ігнатко Олеся Іванівна", role: "Алерголог, імунолог, пульмонолог, сімейний лікар, к.м.н. (PhD)", who: "дорослим і дітям" },
];

export const news = [
  { date: "19 листопада 2026", iso: "2026-11-19", title: "Вже в наявності вакцина від грипу Ваксігрип", img: "img/news-flu-vaccine-320.webp", alt: "Вакцина Ваксігрип" },
  { date: "30 листопада 2026", iso: "2026-11-30", title: "Дбайливий курс з атопічного дерматиту", img: "img/news-atopic-school-320.webp", alt: "Обкладинка «Дбайливої школи атопічного дерматиту»" },
];
