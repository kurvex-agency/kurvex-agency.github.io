import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';

// Our own product first, then showcase builds from the studio. Extend with client projects as they
// launch: add an entry here with a mock or screenshots, and the Work pages update in all languages.

// Screenshots live in src/assets/work/<slug>/<lang>/<name>.webp, one set per language, so each
// language's page shows the product in that language. Astro resizes them at build time.
const images = import.meta.glob<ImageMetadata>('../assets/work/*/*/*.{webp,png,jpg}', { eager: true, import: 'default' });

export const shot = (slug: string, lang: Lang, name: string): ImageMetadata => {
  const hit = Object.entries(images).find(([path]) => path.startsWith(`../assets/work/${slug}/${lang}/${name}.`));
  if (!hit) throw new Error(`Missing screenshot src/assets/work/${slug}/${lang}/${name}`);
  return hit[1];
};

export type Caption = { title: string; text: string };

export type ProjectText = {
  name: string;
  kind: string;
  summary: string;
  overview: string[];
  features: string[];
  /** Captions for media.screens, in the same order. */
  screens?: Caption[];
  /** Caption for the row of phone screenshots. */
  phones?: Caption;
  /** Alt text for the cover and the phone screenshots, by screenshot name. */
  alt?: Record<string, string>;
};

export type Project = {
  slug: string;
  year: string;
  /** Our own product rather than a showcase build: tagged as such, with a demo button. */
  product?: boolean;
  /** A drawn sample screen, for showcase builds. */
  mock?: 'erp' | 'shop' | 'app';
  /** Real screenshots by name (see shot()): the cover and a phone for the card, then the Screens section. */
  media?: { cover: string; phone: string; screens: string[]; phones: string[] };
  tech: string[];
  text: Record<Lang, ProjectText>;
};

export const projects: Project[] = [
  {
    slug: 'kurvex-mobile',
    year: '2026',
    product: true,
    media: {
      cover: 'dashboard',
      phone: 'phone-pos',
      screens: ['pos', 'units', 'debts', 'reports'],
      phones: ['phone-home', 'phone-pos', 'phone-dark'],
    },
    tech: ['Bun', 'TypeScript', 'Elysia', 'Drizzle', 'PostgreSQL'],
    text: {
      en: {
        name: 'Kurvex Mobile',
        kind: 'Point of sale for phone shops',
        summary: 'The till, stock, debts and cash box of a phone shop in one system, with every phone tracked by its IMEI.',
        overview: [
          'In a phone shop no two handsets are the same. Each has its own IMEI, its own cost and its own warranty. It is often bought in dollars and sold in dinars, and sometimes sold on credit. A notebook cannot tell the owner which phone went to whom, what it really earned, or who still owes for it.',
          'Kurvex Mobile is our own system for phone shops. The till takes a phone by its IMEI and an accessory by its barcode, and prices the sale in dinars with the dollar amount beside it, at the day’s market rate. Behind the till sit stock, deliveries, suppliers, repairs, debts, the cash box and reports, in Kurdish, Arabic and English.',
          'The owner decides who sees what. Each member of staff gets only the screens ticked for them, and cost prices and profit stay hidden unless the owner allows them.',
        ],
        features: [
          'Every phone tracked by IMEI and serial, from delivery to sale',
          'Prices in dinars and dollars at the day’s market rate',
          'Sales on credit, with the day each customer promised to pay',
          'Warranty, returns, exchanges and repairs',
          'A cash box with shifts, in dinars and dollar notes',
          'Staff see only the screens the owner ticks for them',
          'Kurdish, Arabic and English, a dark theme and a phone layout',
        ],
        screens: [
          { title: 'The till', text: 'Scan a phone’s IMEI or an accessory’s barcode. The owner sees the cost and profit of each line, and the total reads in dinars and dollars.' },
          { title: 'Phones by IMEI', text: 'Every handset one by one: where it is, which delivery brought it, what it cost and its condition.' },
          { title: 'Debts', text: 'Who owes the shop, for how long, and the day they promised to pay. A missed promise is marked late.' },
          { title: 'Reports', text: 'Sales, profit, returns and money taken for any period, day by day.' },
        ],
        phones: {
          title: 'On a phone',
          text: 'The same system laid out for a phone, with the screens used most in a bar at the foot. Here: the home screen, the till, and the dashboard in the dark theme.',
        },
        alt: {
          dashboard: 'The Kurvex Mobile dashboard: today’s sales, profit, money taken, debts and stock, with the last 14 days in a chart',
          'phone-home': 'Kurvex Mobile on a phone: the home screen, with a tile for each part of the shop',
          'phone-pos': 'The till on a phone, with two items in the basket',
          'phone-dark': 'The dashboard on a phone in the dark theme',
        },
      },
      ar: {
        name: 'Kurvex Mobile',
        kind: 'نظام نقطة بيع لمحلات الهواتف',
        summary: 'الكاشير والمخزون والديون وصندوق النقد لمحل الهواتف في نظام واحد، مع تتبّع كل هاتف برقم IMEI الخاص به.',
        overview: [
          'في محل الهواتف لا يتشابه جهازان. لكل جهاز رقم IMEI خاص وتكلفة خاصة وضمان خاص، وغالبًا ما يُشترى بالدولار ويُباع بالدينار، وأحيانًا يُباع بالدَّين. الدفتر لا يستطيع أن يخبر المالك أي هاتف ذهب لمن، وكم ربح فعلًا، ومن لا يزال مدينًا بثمنه.',
          'Kurvex Mobile هو نظامنا الخاص لمحلات الهواتف. يستقبل الكاشير الهاتف برقم IMEI والإكسسوار بالباركود، ويسعّر البيع بالدينار مع المبلغ بالدولار بجانبه حسب سعر السوق لليوم. وخلف الكاشير: المخزون والشحنات والموردون والصيانة والديون وصندوق النقد والتقارير، بالكردية والعربية والإنجليزية.',
          'المالك يقرر من يرى ماذا. لا يحصل كل موظف إلا على الشاشات المؤشَّرة له، وتبقى أسعار التكلفة والأرباح مخفية ما لم يسمح بها المالك.',
        ],
        features: [
          'تتبّع كل هاتف برقم IMEI والرقم التسلسلي، من الاستلام حتى البيع',
          'الأسعار بالدينار والدولار حسب سعر السوق لليوم',
          'البيع بالدَّين، مع اليوم الذي وعد فيه كل زبون بالدفع',
          'الضمان والمرتجعات والاستبدال والصيانة',
          'صندوق نقد بالورديات، بالدينار وأوراق الدولار',
          'لا يرى الموظف إلا الشاشات التي يؤشّرها له المالك',
          'الكردية والعربية والإنجليزية، ووضع داكن، وتصميم للهاتف',
        ],
        screens: [
          { title: 'الكاشير', text: 'امسح رقم IMEI للهاتف أو باركود الإكسسوار. يرى المالك تكلفة كل سطر وربحه، ويظهر الإجمالي بالدينار والدولار.' },
          { title: 'الهواتف برقم IMEI', text: 'كل جهاز على حدة: أين هو، وأي شحنة جاء بها، وكم كلّف، وما حالته.' },
          { title: 'الديون', text: 'من يدين للمحل، ومنذ متى، واليوم الذي وعد فيه بالدفع. الوعد الفائت يُعلَّم متأخرًا.' },
          { title: 'التقارير', text: 'المبيعات والأرباح والمرتجعات والمال المستلم لأي فترة، يومًا بيوم.' },
        ],
        phones: {
          title: 'على الهاتف',
          text: 'النظام نفسه بتصميم للهاتف، والشاشات الأكثر استخدامًا في شريط أسفل الشاشة. هنا: الشاشة الرئيسية والكاشير ولوحة التحكم في الوضع الداكن.',
        },
        alt: {
          dashboard: 'لوحة تحكم Kurvex Mobile: مبيعات اليوم وأرباحه والمال المستلم والديون والمخزون، مع آخر 14 يومًا في رسم بياني',
          'phone-home': 'Kurvex Mobile على الهاتف: الشاشة الرئيسية مع مربع لكل قسم من المحل',
          'phone-pos': 'الكاشير على الهاتف وفي السلة صنفان',
          'phone-dark': 'لوحة التحكم على الهاتف في الوضع الداكن',
        },
      },
      ku: {
        name: 'Kurvex Mobile',
        kind: 'سیستەمی کاشێر بۆ دوکانی مۆبایل',
        summary: 'کاشێر، کۆگا، قەرز و قاصەی دوکانی مۆبایل لە یەک سیستەمدا، کە هەر مۆبایلێک بە ژمارەی IMEI ی خۆی دەناسێتەوە.',
        overview: [
          'لە دوکانی مۆبایلدا هیچ دوو ئامێرێک وەک یەک نین. هەر یەکەیان ژمارەی IMEI ی خۆی، تێچووی خۆی و گەرەنتی خۆی هەیە. زۆرجار بە دۆلار دەکڕدرێت و بە دینار دەفرۆشرێت، و هەندێک جار بە قەرز دەفرۆشرێت. دەفتەر ناتوانێت بە خاوەنکار بڵێت کام مۆبایل بۆ کێ چووە، بە ڕاستی چەند قازانجی کردووە، یان کێ هێشتا قەرزارە.',
          'Kurvex Mobile سیستەمی خۆمانە بۆ دوکانی مۆبایل. کاشێر مۆبایل بە IMEI و ئێکسسوار بە بارکۆد وەردەگرێت، و فرۆشتنەکە بە دینار نرخ دەکات و بڕە دۆلارەکەی لە تەنیشتیەوە بە نرخی بازاڕی ئەمڕۆ پیشان دەدات. لە پشت کاشێرەوە کۆگا، بارەکان، دابینکەرەکان، چاککردنەوە، قەرزەکان، قاصە و ڕاپۆرتەکان هەن، بە کوردی، عەرەبی و ئینگلیزی.',
          'خاوەنکار بڕیار دەدات کێ چی ببینێت. هەر کارمەندێک تەنها ئەو شاشانە وەردەگرێت کە بۆی دیاری کراون، و نرخی تێچوو و قازانج شاراوە دەمێننەوە مەگەر خاوەنکار ڕێگە بدات.',
        ],
        features: [
          'هەر مۆبایلێک بە IMEI و ژمارەی سیریاڵ، لە گەیشتنەوە تا فرۆشتن',
          'نرخەکان بە دینار و دۆلار بە نرخی بازاڕی ئەمڕۆ',
          'فرۆشتن بە قەرز، لەگەڵ ئەو ڕۆژەی هەر کڕیارێک بەڵێنی داوە پارەکە بداتەوە',
          'گەرەنتی، گەڕاندنەوە، گۆڕینەوە و چاککردنەوە',
          'قاصە بە شەفت، بە دینار و پارەی دۆلار',
          'کارمەندان تەنها ئەو شاشانە دەبینن کە خاوەنکار بۆیانی دیاری دەکات',
          'کوردی، عەرەبی و ئینگلیزی، ڕووکاری تاریک و دیزاین بۆ مۆبایل',
        ],
        screens: [
          { title: 'کاشێر', text: 'IMEI ی مۆبایل یان بارکۆدی ئێکسسوار سکان بکە. خاوەنکار تێچوو و قازانجی هەر دێڕێک دەبینێت، و کۆی گشتی بە دینار و دۆلار پیشان دەدرێت.' },
          { title: 'مۆبایلەکان بە IMEI', text: 'هەر ئامێرێک بە جیا: لە کوێیە، بە کام بار هاتووە، چەندی تێچووە و لە چ بارودۆخێکدایە.' },
          { title: 'قەرزەکان', text: 'کێ قەرزاری دوکانە، لە کەیەوە، و ئەو ڕۆژەی بەڵێنی داوە پارەکە بداتەوە. بەڵێنی بەسەرچوو وەک دواکەوتوو نیشان دەکرێت.' },
          { title: 'ڕاپۆرتەکان', text: 'فرۆشتن، قازانج، گەڕاندنەوە و پارەی وەرگیراو بۆ هەر ماوەیەک، ڕۆژ بە ڕۆژ.' },
        ],
        phones: {
          title: 'لەسەر مۆبایل',
          text: 'هەمان سیستەم بە دیزاینێک بۆ مۆبایل، و ئەو شاشانەی زۆرتر بەکاردێن لە شریتێکی خوارەوەدان. لێرەدا: شاشەی سەرەکی، کاشێر، و داشبۆرد بە ڕووکاری تاریک.',
        },
        alt: {
          dashboard: 'داشبۆردی Kurvex Mobile: فرۆشتن، قازانج و پارەی وەرگیراوی ئەمڕۆ، قەرز و کۆگا، لەگەڵ ١٤ ڕۆژی ڕابردوو لە هێڵکارییەکدا',
          'phone-home': 'Kurvex Mobile لەسەر مۆبایل: شاشەی سەرەکی، بە خانەیەک بۆ هەر بەشێکی دوکان',
          'phone-pos': 'کاشێر لەسەر مۆبایل، دوو کاڵا لە سەبەتەدان',
          'phone-dark': 'داشبۆرد لەسەر مۆبایل بە ڕووکاری تاریک',
        },
      },
    },
  },
  {
    slug: 'kurvex-erp',
    year: '2026',
    mock: 'erp',
    tech: ['Laravel', 'PostgreSQL', 'Vue.js', 'Docker'],
    text: {
      en: {
        name: 'Kurvex ERP',
        kind: 'Distribution ERP',
        summary: 'Sales, inventory and accounting for a wholesale distributor with three branches.',
        overview: [
          'A distributor selling to pharmacies, markets and cafés across Sulaymaniyah was running sales on paper invoices and stock on three separate spreadsheets. Nobody knew the real stock level or who owed what until the end of the month.',
          'Kurvex ERP puts sales, inventory, purchasing and accounting on one database. A sale at any branch updates stock, the customer balance and the owner’s dashboard at the same moment, in Kurdish, Arabic or English.',
        ],
        features: [
          'Invoices, returns and customer credit limits',
          'Stock by branch and warehouse with expiry dates',
          'Accounting in IQD and USD side by side',
          'Mobile stock counts that work offline',
          'Owner’s daily summary on the phone',
          'Roles and audit log for every change',
        ],
      },
      ar: {
        name: 'Kurvex ERP',
        kind: 'نظام ERP للتوزيع',
        summary: 'المبيعات والمخزون والمحاسبة لموزّع جملة بثلاثة فروع.',
        overview: [
          'موزّع يبيع للصيدليات والأسواق والمقاهي في أنحاء السليمانية كان يدير مبيعاته بفواتير ورقية ومخزونه في ثلاثة جداول منفصلة. لم يكن أحد يعرف مستوى المخزون الحقيقي أو من يدين بماذا حتى نهاية الشهر.',
          'يضع Kurvex ERP المبيعات والمخزون والمشتريات والمحاسبة في قاعدة بيانات واحدة. أي عملية بيع في أي فرع تحدّث المخزون ورصيد العميل ولوحة المالك في اللحظة نفسها، بالكردية أو العربية أو الإنجليزية.',
        ],
        features: [
          'الفواتير والمرتجعات وحدود الائتمان للعملاء',
          'المخزون حسب الفرع والمستودع مع تواريخ الانتهاء',
          'المحاسبة بالدينار والدولار جنبًا إلى جنب',
          'جرد المخزون من الموبايل مع العمل دون اتصال',
          'ملخص يومي للمالك على الهاتف',
          'صلاحيات وسجل تدقيق لكل تغيير',
        ],
      },
      ku: {
        name: 'Kurvex ERP',
        kind: 'سیستەمی ERP ی دابەشکردن',
        summary: 'فرۆشتن، کۆگا و ژمێریاری بۆ دابەشکەرێکی کۆ بە سێ لق.',
        overview: [
          'دابەشکەرێک کە بۆ دەرمانخانە، مارکێت و کافێکان لە سەرتاسەری سلێمانی دەفرۆشێت، فرۆشتنی بە پسووڵەی کاغەز و کۆگای بە سێ ئێکسڵی جیاواز بەڕێوە دەبرد. کەس نەیدەزانی ئاستی ڕاستەقینەی کۆگا چەندە یان کێ چی قەرزارە تا کۆتایی مانگ.',
          'Kurvex ERP فرۆشتن، کۆگا، کڕین و ژمێریاری دەخاتە سەر یەک بنکەی داتا. فرۆشتنێک لە هەر لقێک لە هەمان ساتدا کۆگا، باڵانسی کڕیار و داشبۆردی خاوەنکار نوێ دەکاتەوە، بە کوردی، عەرەبی یان ئینگلیزی.',
        ],
        features: [
          'پسووڵە، گەڕاندنەوە و سنووری قەرزی کڕیاران',
          'کۆگا بەپێی لق و عەمبار لەگەڵ بەرواری بەسەرچوون',
          'ژمێریاری بە دینار و دۆلار شان بە شان',
          'ژماردنی کۆگا لە مۆبایلەوە کە بێ ئینتەرنێت کار دەکات',
          'پوختەی ڕۆژانەی خاوەنکار لەسەر مۆبایل',
          'ڕۆڵەکان و تۆماری وردبینی بۆ هەر گۆڕانکارییەک',
        ],
      },
    },
  },
  {
    slug: 'kurvex-commerce',
    year: '2026',
    mock: 'shop',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Cloudflare'],
    text: {
      en: {
        name: 'Kurvex Commerce',
        kind: 'E-commerce storefront',
        summary: 'A trilingual online shop with cash on delivery, FIB and ZainCash.',
        overview: [
          'A home-goods retailer wanted to sell beyond its two shops without losing the way customers already buy: by phone, with cash on delivery, in whichever language they prefer.',
          'Kurvex Commerce is a fast storefront in Kurdish, Arabic and English with a right-to-left layout that is designed, not mirrored. Orders flow into a simple back office; delivery and payment options match how Sulaymaniyah actually shops.',
        ],
        features: [
          'Kurdish, Arabic and English storefront',
          'Cash on delivery, FIB and ZainCash at checkout',
          'Stock shared with the physical shops',
          'Order updates to the customer on WhatsApp',
          'Products and pages edited by the shop staff',
          'Loads in under two seconds on mobile data',
        ],
      },
      ar: {
        name: 'Kurvex Commerce',
        kind: 'متجر إلكتروني',
        summary: 'متجر إلكتروني بثلاث لغات مع الدفع عند الاستلام وFIB وزين كاش.',
        overview: [
          'متجر لمستلزمات المنزل أراد البيع خارج فرعيه دون أن يفقد الطريقة التي يشتري بها عملاؤه فعلًا: عبر الهاتف، بالدفع عند الاستلام، وباللغة التي يفضلونها.',
          'Kurvex Commerce واجهة متجر سريعة بالكردية والعربية والإنجليزية بتخطيط من اليمين إلى اليسار مصمَّم لا معكوس. تتدفق الطلبات إلى مكتب خلفي بسيط، وخيارات التوصيل والدفع تطابق الطريقة التي تتسوق بها السليمانية فعلًا.',
        ],
        features: [
          'واجهة متجر بالكردية والعربية والإنجليزية',
          'الدفع عند الاستلام وFIB وزين كاش عند إتمام الطلب',
          'مخزون مشترك مع الفروع الفعلية',
          'تحديثات الطلب للعميل عبر واتساب',
          'المنتجات والصفحات يعدّلها موظفو المتجر',
          'يُحمَّل في أقل من ثانيتين على بيانات الموبايل',
        ],
      },
      ku: {
        name: 'Kurvex Commerce',
        kind: 'فرۆشگای ئۆنلاین',
        summary: 'فرۆشگایەکی ئۆنلاینی سێ زمانە بە پارەدان لە کاتی گەیاندن، FIB و زەین کاش.',
        overview: [
          'فرۆشیارێکی کەلوپەلی ماڵ دەیویست لە دەرەوەی دوو دوکانەکەی بفرۆشێت بەبێ ئەوەی ئەو شێوازە لەدەست بدات کە کڕیارەکانی پێی دەکڕن: بە تەلەفۆن، بە پارەدان لە کاتی گەیاندن، بە هەر زمانێک کە پێیان باشە.',
          'Kurvex Commerce فرۆشگایەکی خێرایە بە کوردی، عەرەبی و ئینگلیزی بە ڕێکخستنی ڕاست بۆ چەپ کە دیزاین کراوە، نەک ئاوێنەکراو. داواکارییەکان دەچنە ناو ئۆفیسێکی سادەی پشتەوە؛ هەڵبژاردەکانی گەیاندن و پارەدان لەگەڵ شێوازی کڕینی ڕاستەقینەی سلێمانی دەگونجێن.',
        ],
        features: [
          'فرۆشگا بە کوردی، عەرەبی و ئینگلیزی',
          'پارەدان لە کاتی گەیاندن، FIB و زەین کاش لە کاتی کڕین',
          'کۆگای هاوبەش لەگەڵ دوکانە ڕاستەقینەکان',
          'نوێکردنەوەی داواکاری بۆ کڕیار لە واتسئاپ',
          'بەرهەم و لاپەڕەکان لەلایەن کارمەندانی دوکانەوە دەستکاری دەکرێن',
          'لە کەمتر لە دوو چرکەدا لەسەر داتای مۆبایل دەکرێتەوە',
        ],
      },
    },
  },
  {
    slug: 'kurvex-field',
    year: '2026',
    mock: 'app',
    tech: ['Flutter', 'Dart', 'Node.js', 'PostgreSQL'],
    text: {
      en: {
        name: 'Kurvex Field',
        kind: 'Field sales app',
        summary: 'Routes, orders and payments for delivery drivers, working offline.',
        overview: [
          'Field sales reps and drivers spend the day between warehouses, shops and dead zones with no signal. Orders taken on paper reached the office hours later, and collections were reconciled from memory.',
          'Kurvex Field gives each driver the day’s route, the customer’s balance and a one-tap way to take an order or a payment. Everything is saved on the phone and synced the moment a connection returns.',
        ],
        features: [
          'Daily routes with stops in order',
          'Orders and collections without a connection',
          'Customer balance and history before the visit',
          'Receipt sent to the customer on WhatsApp',
          'Live map of the fleet for the office',
          'One codebase for iOS and Android',
        ],
      },
      ar: {
        name: 'Kurvex Field',
        kind: 'تطبيق مبيعات ميدانية',
        summary: 'المسارات والطلبات والمدفوعات لسائقي التوصيل، مع العمل دون اتصال.',
        overview: [
          'يقضي مندوبو المبيعات والسائقون يومهم بين المستودعات والمحلات ومناطق لا تغطية فيها. الطلبات المكتوبة على الورق كانت تصل المكتب بعد ساعات، والتحصيلات تُسوّى من الذاكرة.',
          'يمنح Kurvex Field كل سائق مسار اليوم ورصيد العميل وطريقة بنقرة واحدة لتسجيل طلب أو دفعة. يُحفظ كل شيء على الهاتف ويُزامَن لحظة عودة الاتصال.',
        ],
        features: [
          'مسارات يومية بمحطات مرتبة',
          'الطلبات والتحصيلات دون اتصال',
          'رصيد العميل وسجله قبل الزيارة',
          'إيصال يُرسل للعميل عبر واتساب',
          'خريطة حية للأسطول للمكتب',
          'كود واحد لنظامي iOS وأندرويد',
        ],
      },
      ku: {
        name: 'Kurvex Field',
        kind: 'ئەپی فرۆشتنی مەیدانی',
        summary: 'ڕێڕەو، داواکاری و پارەدان بۆ شۆفێرانی گەیاندن، بێ ئینتەرنێت کار دەکات.',
        overview: [
          'نوێنەرانی فرۆشتن و شۆفێرەکان ڕۆژەکە لە نێوان عەمبار، دوکان و ناوچەی بێ تۆڕدا بەسەر دەبەن. داواکاری نووسراو لەسەر کاغەز چەند کاتژمێر دواتر دەگەیشتە ئۆفیس، و پارەی وەرگیراو لە بیرەوەرییەوە یەکلا دەکرایەوە.',
          'Kurvex Field بە هەر شۆفێرێک ڕێڕەوی ڕۆژەکە، باڵانسی کڕیار و ڕێگایەکی یەک کلیک دەدات بۆ وەرگرتنی داواکاری یان پارە. هەموو شتێک لەسەر مۆبایلەکە هەڵدەگیرێت و لەو ساتەدا کە ئینتەرنێت دەگەڕێتەوە هاوکات دەکرێت.',
        ],
        features: [
          'ڕێڕەوی ڕۆژانە بە وێستگەی ڕیزکراو',
          'داواکاری و وەرگرتنی پارە بەبێ ئینتەرنێت',
          'باڵانس و مێژووی کڕیار پێش سەردان',
          'وەسڵ بۆ کڕیار لە واتسئاپ دەنێردرێت',
          'نەخشەی زیندووی ئۆتۆمبێلەکان بۆ ئۆفیس',
          'یەک کۆد بۆ iOS و ئەندرۆید',
        ],
      },
    },
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
