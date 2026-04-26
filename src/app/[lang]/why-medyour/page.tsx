/*
  ملف صفحة "لماذا ميديور - why-medyour": 
  - الملف ده مسؤول عن صفحة توضح ليه ميديور الأفضل في الرعاية الصحية الرقمية، وبيظهر المحتوى حسب اللغة (عربي أو انجليزي)
  - كل سطر مشروح ببساطة عشان تسهل المناقشة ويكون الموضوع واضح

  الشرح سطر بسطر:
  - import { Metadata } from 'next'; 
    // استيراد نوع بيانات Metadata من نكست عشان اقدر أبني بيانات السيو للصفحة.
  - import Script from 'next/script'; 
    // استيراد مكون Script لتضمين أكواد جافاسكريبت زي بيانات الـBreadcrumbs بشكل منظم.
  - import UnifiedNavbar from '../../components/layout/UnifiedNavbar';
    // استيراد شريط التصفح الموحد (Navbar) اللي بيظهر في أعلى الصفحة.
  - import HeroHeader from '../../components/common/HeroHeader';
    // استيراد رأس الصفحة (Hero Header) اللي فيه عنوان وتسمة وخلفية الصفحة.
  - import { getTranslations } from '../../../lib/locales';
    // استيراد دالة الترجمة اللي بتجيب النصوص حسب اللغة (عربي/انجليزي).
  - import WhyMedyourSectionAr from '../../components/sections/ar/why-medyour/WhyMedyourSection';
    // استيراد قسم "لماذا ميديور" المكتوب بالعربي.
  - import WhyMedyourSectionEn from '../../components/sections/en/why-medyour/WhyMedyourSectionEn';
    // استيراد القسم نفسه بس بالانجليزي.
  - import FooterAr from '../../components/sections/ar/footer/FooterAr';
    // استيراد الفوتر (Footer) المكتوب بالعربي.
  - import FooterEn from '../../components/sections/en/footer/FooterEn';
    // استيراد الفوتر للانجليزي.

  - type Props = { params: { lang: 'ar' | 'en' }; };
    // تحديد نوع البراميترز اللي بتدخل، واللغة إما ar أو en.

  - export async function generateMetadata({ params }: Props): Promise<Metadata> { ... }
    // دالة بتتولد وقت البناء وبتجهز بيانات SEO للصفحة حسب اللغة.
    // بتستخدم getTranslations للترجمة،
    // بتحط عنوان ووصف وكلمات مفتاحية وصورة للصفحة وكل شغل السيو ديناميك.
    // وكمان بتحط بيانات OpenGraph وTwitter عشان المشاركة على السوشيال تبقى كويسة.
    // alternates بتحدد روابط جميع اللغات.
    // robots بتحدد لمحركات البحث إن الصفحة تتأرشف وتظهر في النتائج.

  - export default function WhyMedyourPage({ params }: Props) { ... }
    // دي الدالة الرئيسية اللي بترندر الصفحة على حسب اللغة.
    // بتاخد البراميترز وبتحدد اللغة وبتجيب الترجمة.
    // بتحدد إذا كانت الصفحة عربية ولا انجليزية علشان تظهر مكونات مناسبة.
    // بتحضر بيانات breadcrumb للصفحة (مسار التنقل) عشان تظهر لمحركات البحث.
    // الجزء الجوه return:
       - <UnifiedNavbar lang={lang} />        // يعرض الشريط العلوي حسب اللغة
       - <main> ... </main>                  // قلب الصفحة: هيدر مع عنوان وسطر وصف وخلفية
       - {isArabic ? ... : ...}              // يعرض القسم المناسب ومحتوى WhyMedyour حسب اللغة
       - {isArabic ? ... : ...}              // يعرض الفوتر المناسب حسب اللغة
       - <Script ...>                        // يضيف بيانات breadcrumb بصيغة JSON-LD لمحركات البحث

  - export const dynamic = 'force-static';
    // ده بيحدد لنكست إنه يبني الصفحة استاتيك مش سيرفر سايد عشان يكون تحميلها أسرع.

  // الخلاصة:
  // الملف ده هو صفحة "لماذا ميديور" متعددة اللغات، مسؤول عن:
  // تجهيز بيانات السيو تلقائي حسب اللغة،
  // وعرض أجزاء الصفحة الموحدة بلغة المستخدم،
  // وإضافة بيانات SEO و Breadcrumbs لمحركات البحث،
  // وكل حاجة مترتبة بالتصدير الصحيح مع الحفاظ على شكل الصفحة وسرعتها.
*/

// الكود الأصلي:
import { Metadata } from 'next';
import Script from 'next/script';
import UnifiedNavbar from '../../components/layout/UnifiedNavbar';
import HeroHeader from '../../components/common/HeroHeader';
import { getTranslations } from '../../../lib/locales';
import WhyMedyourSectionAr from '../../components/sections/ar/why-medyour/WhyMedyourSection';
import WhyMedyourSectionEn from '../../components/sections/en/why-medyour/WhyMedyourSectionEn';
import FooterAr from '../../components/sections/ar/footer/FooterAr';
import FooterEn from '../../components/sections/en/footer/FooterEn';

type Props = {
  params: { lang: 'ar' | 'en' };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = params;
  const t = getTranslations(lang);
  const baseUrl = 'https://www.medyour.com';
  const base = lang === 'en' ? '/en' : '';

  return {
    title: t.whyMedyour.seo?.title || (lang === 'ar' ? 'لماذا ميديور؟ | ميديور' : 'Why Medyour? | Medyour'),
    description: t.whyMedyour.seo?.description || (lang === 'ar' ? 'تعرف على الأسباب التي تجعل ميديور خيارك الأفضل للرعاية الصحية الرقمية.' : 'Discover why Medyour is your best choice for digital healthcare.'),
    keywords: lang === 'ar'
      ? ['لماذا ميديور','مميزات','رعاية صحية رقمية','شبكة مزودين','تغطية صحية']
      : ['why Medyour','benefits','digital healthcare','provider network','health coverage'],
    openGraph: {
      title: t.whyMedyour.seo?.title || (lang === 'ar' ? 'لماذا ميديور؟ | ميديور' : 'Why Medyour? | Medyour'),
      url: `${baseUrl}${base}/why-medyour`,
      images: [{ url: `${baseUrl}/images/logo-medyour.png` }],
      locale: lang === 'ar' ? 'ar_SA' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: t.whyMedyour.seo?.title || (lang === 'ar' ? 'لماذا ميديور؟ | ميديور' : 'Why Medyour? | Medyour'),
      description: t.whyMedyour.seo?.description || (lang === 'ar' ? 'تعرف على مميزات ميديور.' : 'Learn about Medyour\'s benefits.'),
      images: [`${baseUrl}/images/logo-medyour.png`],
    },
    alternates: {
      canonical: `${baseUrl}${base}/why-medyour`,
      languages: {
        'ar': `${baseUrl}/why-medyour`,
        'en': `${baseUrl}/en/why-medyour`,
        'x-default': `${baseUrl}/why-medyour`,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  };
}

export default function WhyMedyourPage({ params }: Props) {
  const { lang } = params;
  const t = getTranslations(lang);
  const isArabic = lang === 'ar';
  const baseUrl = 'https://www.medyour.com';
  const base = lang === 'en' ? '/en' : '/ar';
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: isArabic ? 'الرئيسية' : 'Home', item: `${baseUrl}${base}` },
      { '@type': 'ListItem', position: 2, name: t.whyMedyour.title, item: `${baseUrl}${base}/why-medyour` },
    ],
  };

  return (
    <>
      <UnifiedNavbar lang={lang} />
      <main>
        <HeroHeader
          title={t.whyMedyour.title}
          subtitle={t.whyMedyour.subtitle}
          backgroundImage={t.whyMedyour.backgroundImage}
          dir={isArabic ? 'rtl' : 'ltr'}
        />
        {isArabic ? <WhyMedyourSectionAr /> : <WhyMedyourSectionEn />}
      </main>
      {isArabic ? <FooterAr /> : <FooterEn />}
      <Script id="jsonld-breadcrumb-why" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  );
}

export const dynamic = 'force-static';

