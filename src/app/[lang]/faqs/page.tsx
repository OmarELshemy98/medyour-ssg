/*
  لازمة الفايل ده:
  - الصفحة دي خاصة بعرض صفحة "الأسئلة الشائعة" (FAQs) في موقع ميديور، وبتدعم اللغتين عربي وإنجليزي حسب اختيار المستخدم في لينك الصفحة.
  - بتظهر مجموعة الأسئلة الشائعة وإجاباتها وكمان بتضيف ميتاداتا وتعريفات خاصة لمحركات البحث (SEO) وبيانات هيكلية (schema) للموقع.
  - الكود منظم عشان يغير محتوى الصفحة بالكامل (عربي/إنجليزي) بشكل أوتوماتيكي بناءً على اللغة.

  شرح كل سطر (بالعربي المبسط):

  1.  import { Metadata } from 'next';
      // يستورد نوع بيانات الميتاداتا من نكست علشان نستخدمه مع SEO.

  2.  import Script from 'next/script';
      // لإضافة أكواد السكريبت (زي تعريفات schema.org) بشكل ديناميكي في الصفحة.

  3.  import UnifiedNavbar ... FooterEn;
      // بيستورد كل المكونات الأساسية: النافبار، الهيدر، قسم الأسئلة الشائعة عربي وإنجليزي، الفوتر عربي وإنجليزي.

  4.  type Props = { params: { lang: 'ar' | 'en' } };
      // بيعرف نوع البراميتر اللي بيستلمه الكومبوننت، وهو اللغة (ar/en).

  5.  export async function generateMetadata ...
      // فانكشن بتجهز كل تعريفات الميتاداتا الخاصة بصفحة الأسئلة الشائعة عشان SEO، وبتتغير حسب اللغة.
  6.    const { lang } = params;
        // بتطلع اللغة من البراميتر.
      const t = getTranslations(lang);
        // تجيب النصوص المترجمة للغة دي.
      const baseUrl ...
        // بتحدد الرابط الأساسي للموقع.
      const base ...
        // بتشوف لو انجليزي تحط '/en'، لو عربي تسيبها فاضية.

  7.    return { ... }
      // برجع كل البيانات الخاصة بـ SEO (العنوان، الوصف، الكلمات المفتاحية، تعريفات OpenGraph وتويتر، الروابط البديلة، إعدادات روبوتس جوجل).

  8.  export default function FAQsPage ({params}: Props) { ... }
      // الكومبوننت الرئيسي للصفحة، بياخد اللغة ويمشي باقي الخطوات عشان يعرض الصح للمستخدم.
      - const { lang } = params;  // يطلع اللغة.
      - const t = getTranslations(lang); // يجيب الترجمات.
      - const isArabic = ...  // يعرف إذا كانت عربي.
      - const baseUrl, base ...   // يحدد اللينكات الصح حسب اللغة.

  9.    const breadcrumb = { ... }
      // بيعمل بيانات الـ Breadcrumb كـ JSON-LD عشان محركات البحث (يعرفوا تسلسل الروابط).

  10.   const faqJsonLd = { ... }
      // بيعمل بيانات الأسئلة الشائعة (FAQ schema) عشان تظهر كـ rich results في محركات البحث.

  11.   return ( ... )
      // بيرجع مكونات الصفحة الأساسية بالترتيب:
      // - UnifiedNavbar: النافبار بلغة الصفحة
      // - main فيه: HeroHeader (العنوان والوصف وخلفية)، ثم قسم الأسئلة الشائعة حسب اللغة
      // - Footer: الفوتر المناسب
      // - سكريبتات schema.org لل breadcrumb وال FAQ

  12. export const dynamic = 'force-static';
      // بيخلي الصفحة ستاتيك (مش سيـرفر سايد) ويتم توليدها مرة واحدة.

  // الشرح ده كله في الكومنت ومش بيأثر على الكود إطلاقاً.
*/

import { Metadata } from 'next';
import Script from 'next/script';
import UnifiedNavbar from '../../components/layout/UnifiedNavbar';
import HeroHeader from '../../components/common/HeroHeader';
import { getTranslations } from '../../../lib/locales';
import FAQSectionAr from '../../components/sections/ar/faqs/FAQSection';
import FAQSectionEn from '../../components/sections/en/faqs/FAQSectionEn';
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
    title: t.faqs.seo?.title || (lang === 'ar' ? 'الأسئلة الشائعة | ميديور' : 'FAQs | Medyour'),
    description: t.faqs.seo?.description || (lang === 'ar' ? 'ابحث عن إجابات لأكثر الأسئلة شيوعًا حول خدمات ميديور.' : 'Find answers to frequently asked questions about Medyour services.'),
    keywords: lang === 'ar'
      ? ['الأسئلة الشائعة','معلومات','ميديور','تغطية صحية','تطبيق','سجلات طبية']
      : ['FAQs','information','Medyour','health coverage','app','medical records'],
    openGraph: {
      title: t.faqs.seo?.title || (lang === 'ar' ? 'الأسئلة الشائعة | ميديور' : 'FAQs | Medyour'),
      url: `${baseUrl}${base}/faqs`,
      images: [{ url: `${baseUrl}/images/logo-medyour.png` }],
      locale: lang === 'ar' ? 'ar_SA' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: t.faqs.seo?.title || (lang === 'ar' ? 'الأسئلة الشائعة | ميديور' : 'FAQs | Medyour'),
      description: t.faqs.seo?.description || (lang === 'ar' ? 'أجوبة لأكثر الأسئلة شيوعًا.' : 'Answers to common questions.'),
      images: [`${baseUrl}/images/logo-medyour.png`],
    },
    alternates: {
      canonical: `${baseUrl}${base}/faqs`,
      languages: {
        'ar': `${baseUrl}/faqs`,
        'en': `${baseUrl}/en/faqs`,
        'x-default': `${baseUrl}/faqs`,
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

export default function FAQsPage({ params }: Props) {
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
      { '@type': 'ListItem', position: 2, name: t.faqs.title, item: `${baseUrl}${base}/faqs` },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (t.faqsSection?.faqs || []).map((f: { question: string; answer: string }) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      <UnifiedNavbar lang={lang} />
      <main>
        <HeroHeader
          title={t.faqs.title}
          subtitle={t.faqs.subtitle}
          backgroundImage={t.faqs.backgroundImage}
          dir={isArabic ? 'rtl' : 'ltr'}
        />
        {isArabic ? <FAQSectionAr /> : <FAQSectionEn />}
      </main>
      {isArabic ? <FooterAr /> : <FooterEn />}
      <Script id="jsonld-breadcrumb-faqs" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Script id="jsonld-faqpage" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}

export const dynamic = 'force-static';

