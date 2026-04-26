/*
  ----------------------------------------------------------------------
  شرح ملف src/app/[lang]/services/page.tsx

  - ده ملف مسئول عن صفحة "الخدمات" في موقع Medyour باللغتين العربي والانجليزي.
  - الملف بيحدد الميتاداتا (بيانات الصفحة زي الوصف، والكلمات المفتاحية) وبيديك شكل ومحتوى الصفحة كله.
  - الكود مكتوب ب React (Next.js)

  شرح كل جزء في الملف:

  1. import { Metadata } from 'next';
      - استيراد نوع البيانات الخاصة بالـ Metadata من Next.js علشان تستخدمها لما تحط بيانات الصفحة لمحركات البحث.

  2. import Script from 'next/script';
      - استيراد Script component من Next.js علشان تقدر تضيف سكريبت تاغز (زي JSON-LD) في الهيدر او البودي.

  3. import UnifiedNavbar ...
      - استيراد شريط التنقل (navbar) الموحد علشان يظهر فوق في الصفحة.

  4. import HeroHeader ...
      - استيراد قسم الهيرو (الهيدر الكبير في أول الصفحة) اللي بيظهر فيه عنوان وصف قصير وصورة خلفية.

  5. import { getTranslations } ...
      - استيراد دالة بتجيب النصوص المترجمة حسب اللغة اللي المستخدم اختارها (عربي ولا انجليزي).

  6. import ServicesSectionAr ...
      - استيراد جزء الخدمات العربية (لو المستخدم اختار عربي).
  
  7. import ServiceSectionEn ...
      - استيراد جزء الخدمات الإنجليزي (لو المستخدم اختار انجليزي).

  8. import FooterAr ...
      - استيراد فوتر الموقع بالعربي.

  9. import FooterEn ...
      - استيراد فوتر الموقع بالإنجليزي.

  ---------------------------------------------------
  type Props = { params: { lang: 'ar' | 'en' } };
      - تعريف نوع البراميترز اللي هتتبعث للصفحة (يا عربي يا انجليزي).

  ---------------------------------------------------
  دالة generateMetadata
      - دي دالة بتستخدمها Next js عشان تولد بيانات ميتاداتا خاصة بالصفحة (SEO) بناءً على اللغة.
      - بتحدد العنوان، الوصف، الكلمات المفتاحية، الـ openGraph (للسوشيال ميديا)، بيانات تويتر، بدائل اللغات، والروبوتس (إعدادات Crawlers).
      - كل الحاجات دي بتخلي الصفحة تظهر كويس في جوجل والسوشيال ميديا وبتزود الأوبتمايز للبحث.

  -----------------------------------------------------
  الدالة الرئيسية: ServicesPage
      - دي الدالة اللي بترجع الصفحة نفسها.
      - اول حاجة بتحدد اللغة من البراميترز.
      - بتجيب النصوص المترجمة حسب اللغة.
      - بتحدد لو المستخدم بالعربي ولا بالانجليزي.
      - بتحضر لينكات الصفحة ولينك المسار الخاص بالخدمات (للبريدكرامب).
      - بتحضر هيكل البريدكرامب (Breadcrumb) عشان تحسين تجربة المستخدم وتحسن الـ SEO.

  - في الreturn:
    - بيعرض شريط التنقل في الاعلى.
    - بيعرض الـ HeroHeader (عنوان القسم الرئيسي).
    - لو المستخدم بالعربي، يعرض قسم الخدمات بالعربي، ولو انجليزي يعرضه بالإنجليزي.
    - بيعرض الفوتر المناسب حسب اللغة.
    - بيدمج كمان اسكريبت خاص بالبريدكرامب في الصفحة (schema.org) لتحسين الـ SEO.

  -------------------------------------------------------
  export const dynamic = 'force-static';
      - ده بيخلي الصفحة تتحمل Static (تتولد مرة واحدة اثناء البناء) ومش بتحتاج تتولد من جديد في كل مرة فيه زيارات.

  ----------------------------------------------------------------------
  الكومنت ده للشرح فقط و مش هيأثر نهائي على عمل الكود
  ----------------------------------------------------------------------
*/

// الكود نفسه بلا أي تغيير

import { Metadata } from 'next';
import Script from 'next/script';
import UnifiedNavbar from '../../components/layout/UnifiedNavbar';
import HeroHeader from '../../components/common/HeroHeader';
import { getTranslations } from '../../../lib/locales';
import ServicesSectionAr from '../../components/sections/ar/services/services';
import ServiceSectionEn from '../../components/sections/en/services/ServiceSectionEn';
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
    title: t.services.seo?.title || (lang === 'ar' ? 'خدماتنا | ميديور' : 'Our Services | Medyour'),
    description: t.services.seo?.description || (lang === 'ar' ? 'اكتشف مجموعة خدمات الرعاية الصحية الرقمية المتكاملة التي تقدمها ميديور.' : 'Discover Medyour\'s comprehensive range of digital healthcare services.'),
    keywords: lang === 'ar'
      ? ['ميديور','خدماتنا','خدمات صحية','رعاية صحية رقمية','اشتراك سنوي','شبكة مزودين','مصر','الشرق الأوسط']
      : ['Medyour','services','health services','digital healthcare','annual subscription','provider network','Egypt','Middle East'],
    openGraph: {
      title: t.services.seo?.title || (lang === 'ar' ? 'خدماتنا | ميديور' : 'Our Services | Medyour'),
      url: `${baseUrl}${base}/services`,
      images: [{ url: `${baseUrl}/images/logo-medyour.png` }],
      locale: lang === 'ar' ? 'ar_SA' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: t.services.seo?.title || (lang === 'ar' ? 'خدماتنا | ميديور' : 'Our Services | Medyour'),
      description: t.services.seo?.description || (lang === 'ar' ? 'اكتشف خدمات ميديور للرعاية الصحية الرقمية.' : 'Explore Medyour\'s digital healthcare services.'),
      images: [`${baseUrl}/images/logo-medyour.png`],
    },
    alternates: {
      canonical: `${baseUrl}${base}/services`,
      languages: {
        'ar': `${baseUrl}/services`,
        'en': `${baseUrl}/en/services`,
        'x-default': `${baseUrl}/services`,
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

export default function ServicesPage({ params }: Props) {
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
      { '@type': 'ListItem', position: 2, name: t.services.title, item: `${baseUrl}${base}/services` },
    ],
  };

  return (
    <>
      <UnifiedNavbar lang={lang} />
      <main>
        <HeroHeader
          title={t.services.title}
          subtitle={t.services.subtitle}
          backgroundImage={t.services.backgroundImage}
          dir={isArabic ? 'rtl' : 'ltr'}
        />
        {isArabic ? <ServicesSectionAr /> : <ServiceSectionEn />}
      </main>
      {isArabic ? <FooterAr /> : <FooterEn />}
      <Script id="jsonld-breadcrumb-services" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  );
}

export const dynamic = 'force-static';

