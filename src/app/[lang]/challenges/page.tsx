/*
  لازمة الفايل ده:
  - الصفحة دي مخصصة لعرض "تحديات الرعاية الصحية" على موقع ميديور، وبتدعم اللغتين عربي وانجليزي حسب اختيار المستخدم في رابط الصفحة.
  - بتستخدم كل المكونات الرئيسية بتاعة التصميم زي النافبار (UnifiedNavbar) والهيدر والفوتر وقسم التحديات، وبتغيرهم حسب اللغة.
  - بتجهز معلومات الـ SEO (العنوان والوصف والكلمات المفتاحية وصور المشاركة وغيرها) تلقائي حسب اللغة.
  - بتضيف سكريبت JSON-LD خاص ببريدكرامب لمحركات البحث.

  شرح كل سطر في الكود:

  1.  import { Metadata } from 'next';
      // بيستورد نوع Metadata اللي بنستخدمه لتجهيز معلومات الصفحة لمحركات البحث.
  2.  import Script from 'next/script';
      // بيتيح إضافة جافاسكريبت للصفحة بطريقة آمنة.
  3.  import UnifiedNavbar من ...;
  4.  import HeroHeader من ...;
      // بيستوردوا مكونات النافبار والهيدر لعرضهم أعلى الصفحة.
  5.  import { getTranslations } ...;
      // بيستورد دالة جلب الترجمات حسب اللغة.
  6.  import ChallengesSectionAr ... ChallengesSectionEn ...;
      // بيستورد قسم التحديات عربي و انجليزي حسب اللغة المختارة.
  7.  import FooterAr ... FooterEn ...;
      // بيستورد الفوتر عربي و انجليزي حسب اللغة.
  8.  type Props = { params: { lang: 'ar' | 'en' } };
      // بيعرف البراميتر اللي هيتم استخدمه في الصفحة وهو اللغة.
  9.  export async function generateMetadata({ params }: Props): Promise<Metadata> {}
      // دي فانكشن بتجهز معلومات السيو حسب اللغة المختارة.
      // أ- بتحدد العنوان والوصف والكلمات المفتاحية بتاعة الصفحة (حسب اللغة).
      // ب- بتجهز كمان بيانات OpenGraph (للفيسبوك وغيره) و Twitter Card.
      // ج- بتحدد الروابط البديلة للغات (ar/en).
      // د- بتحدد خصائص Robots الخاصة بمحركات البحث.
  10. export default function ChallengesPage({ params }: Props) {}
      // ده الكومبوننت الرئيسي (للصفحة نفسها) اللي هيظهر للمستخدم.
      // أ- بيجيب اللغة من البراميتر.
      // ب- بينادي دالة getTranslations علشان يجيب الترجمات الصح.
      // ج- isArabic: متغير بيحدد لو اللغة عربية.
      // د- baseUrl, base: بيضبط رابط الموقع بناءً على اللغة.
      // هـ- breadcrumb: بيجهز داتا بريدكرامب عشان SEO.
      // و- بيرجع (JSX):
          // - UnifiedNavbar بلغة الصفحة فوق.
          // - HeroHeader (عنوان كبير وصورة) 
          // - ChallengesSection المناسب للغة.
          // - Footer المناسب للغة.
          // - Script يحط بيانات ال breadcrumb كـ JSON-LD عشان محركات البحث.
  11. export const dynamic = 'force-static';
      // بيخلي الصفحة تتبني مرة واحدة (Static) ومش سيرفر سايد لكل طلب.

*/

// الكود نفسه:
import { Metadata } from 'next';
import Script from 'next/script';
import UnifiedNavbar from '../../components/layout/UnifiedNavbar';
import HeroHeader from '../../components/common/HeroHeader';
import { getTranslations } from '../../../lib/locales';
import ChallengesSectionAr from '../../components/sections/ar/challenges/ChallengesSection';
import ChallengesSectionEn from '../../components/sections/en/challenges/ChallengesSectionEn';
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
    title: t.challenges.seo?.title || (lang === 'ar' ? 'التحديات | ميديور' : 'Challenges | Medyour'),
    description: t.challenges.seo?.description || (lang === 'ar' ? 'نواجه تحديات الرعاية الصحية بحلول مبتكرة في ميديور.' : 'Medyour addresses healthcare challenges with innovative solutions.'),
    keywords: lang === 'ar'
      ? ['تحديات الرعاية الصحية','تكاليف الرعاية','إتاحة الخدمات','إجراءات إدارية','ميديور','حلول رقمية']
      : ['healthcare challenges','care costs','accessibility','administrative processes','Medyour','digital solutions'],
    openGraph: {
      title: t.challenges.seo?.title || (lang === 'ar' ? 'التحديات | ميديور' : 'Challenges | Medyour'),
      url: `${baseUrl}${base}/challenges`,
      images: [{ url: `${baseUrl}/images/logo-medyour.png` }],
      locale: lang === 'ar' ? 'ar_SA' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: t.challenges.seo?.title || (lang === 'ar' ? 'التحديات | ميديور' : 'Challenges | Medyour'),
      description: t.challenges.seo?.description || (lang === 'ar' ? 'نواجه تحديات الرعاية الصحية بحلول مبتكرة.' : 'Addressing healthcare challenges with innovation.'),
      images: [`${baseUrl}/images/logo-medyour.png`],
    },
    alternates: {
      canonical: `${baseUrl}${base}/challenges`,
      languages: {
        'ar': `${baseUrl}/challenges`,
        'en': `${baseUrl}/en/challenges`,
        'x-default': `${baseUrl}/challenges`,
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

export default function ChallengesPage({ params }: Props) {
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
      { '@type': 'ListItem', position: 2, name: t.challenges.title, item: `${baseUrl}${base}/challenges` },
    ],
  };

  return (
    <>
      <UnifiedNavbar lang={lang} />
      <main>
        <HeroHeader
          title={t.challenges.title}
          subtitle={t.challenges.subtitle}
          backgroundImage={t.challenges.backgroundImage}
          dir={isArabic ? 'rtl' : 'ltr'}
        />
        {isArabic ? <ChallengesSectionAr /> : <ChallengesSectionEn />}
      </main>
      {isArabic ? <FooterAr /> : <FooterEn />}
      <Script id="jsonld-breadcrumb-challenges" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  );
}

export const dynamic = 'force-static';
