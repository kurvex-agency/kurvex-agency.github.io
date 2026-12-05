import type { Lang } from '../i18n/ui';

// Showcase builds from the studio. Replace or extend with client projects as they launch:
// add an entry here and a mock (or screenshots) and the Work pages update in all languages.

export type ProjectText = {
  name: string;
  kind: string;
  summary: string;
  overview: string[];
  features: string[];
};

export type Project = {
  slug: string;
  year: string;
  mock: 'erp' | 'shop' | 'app';
  tech: string[];
  text: Record<Lang, ProjectText>;
};

export const projects: Project[] = [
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
