/*
  لازمة الفايل ده:
  - الصفحة دي مخصصة لعرض "من نحن" (About Us) لموقع ميديور وتعتمد على اللغة (عربي أو انجليزي) حسب اختيار المستخدم في عنوان الرابط.
  - بتستخدم كل المكونات الرئيسية زي النافبار والفوتر، وكمان بتتحكم في الـ SEO (تعريفات الميتا والداتا لبريدكرامب وغيره).
  - كل حاجة في الصفحة بتتغير اوتوماتيك بالاعتماد على اللغة (ar/en).

  شرح كل سطر بيعمل ايه:
  1.  import { Metadata } from 'next';
      // بيستورد نوع بيانات ميتاداتا من نكست جي اس علشان نستخدمه في تعريف معلومات الصفحة لمحركات البحث.
  2.  import UnifiedNavbar ... FooterEn; 
      // بيستورد مكونات واجهة المستخدم: النافبار، الهيرو هيدر، أقسام الرؤية والرسالة (عربي وانجليزي)، والفوتر عربي/انجليزي.
  3.  import Script from 'next/script';
      // بيستورد طريقة إضافة سكريبتات (جافاسكريبت) بشكل ديناميكي في الصفحة.
  4.  type Props = { params: { lang: 'ar' | 'en' } };
      // بيعرف نوع البراميتر اللي جاي للصفحة واللي فيه اللغة المطلوبة (عربي/انجليزي).
  5.  export async function generateMetadata ... 
      // فانكشن بتحدد بيانات الصفحة لمحركات البحث والسوشيال (عنوان، وصف، كلمات مفتاحية إلخ) وبتتغير حسب اللغة.
      // - بيحسب عنوان الصفحة - description - الكلمات المفتاحية - بيانات أوبن جراف (للفيسبوك) - تويتر - الروبوتس - اللغات البديلة.
  6.  export default function AboutUsPage ({params}: Props) {
      // ده الكومبوننت الرئيسي للصفحة. بياخد البراميتر "params" اللي فيه اللغة.
  7.    const {lang} = params;
        // يستخرج قيمة اللغة (ar أو en).
      const t = getTranslations(lang);
        // بيجيب النصوص المترجمة على حسب اللغة.
      const isArabic = lang === 'ar';
        // متغير بيحدد لو اللغة العربية.
      const baseUrl ... base ...
        // بيزبط عنوان الموقع واللينك الأساسي حسب اختيار اللغة.
      const breadcrumb = ...
        // بينشئ بيانات الـ schema.org عشان بريديكرامب لمحركات البحث.
  8.    return ( <>
          ... كل مكونات الصفحة ...
        </> );
      // هنا بيرجع JSX فيه: 
      // - UnifiedNavbar (شريط التنقل الرئيسي) بلغة الصفحة
      // - Main فيه هيرو هيدر (العنوان والوصف وف صورة الخلفية حسب اللغة)
      // - قسم الرؤية والرسالة حسب اللغة
      // - الفوتر حسب اللغة 
      // - 2 سكريبت: واحد لتوليد بيانات breadcrumb للـ SEO، واحد ملف جافاسكريبت خارجي.
  9.  export const dynamic = 'force-static';
      // بيجبر نكست يدعم توليد الصفحة بشكل ثابت (Static) مش سيرفر سايد عند كل طلب.
*/

// الكود نفسه:
import { Metadata } from 'next';
import UnifiedNavbar from '../../components/layout/UnifiedNavbar';
import HeroHeader from '../../components/common/HeroHeader';
import { getTranslations } from '../../../lib/locales';
import VisionMissionAr from '../../components/sections/ar/about-us/VisionMission';
import VisionMissionEn from '../../components/sections/en/about-us/VisionMissionSectionEn';
import FooterAr from '../../components/sections/ar/footer/FooterAr';
import FooterEn from '../../components/sections/en/footer/FooterEn';
// Fix: import Script from next/script
import Script from 'next/script';

type Props = {
  params: { lang: 'ar' | 'en' };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = params;
  const baseUrl = 'https://www.medyour.com';
  const base = lang === 'en' ? '/en' : '';

  return {
    title: lang === 'ar' 
      ? 'ميديور: 15 عامًا من التميز'
      : 'About Us | Medyour',
    description: lang === 'ar'
      ? 'تعرف على ميديور ومنصتنا المتطورة للرعاية الصحية الرقمية في مصر والشرق الأوسط.'
      : 'Learn about Medyour and our advanced digital healthcare platform in Egypt and the Middle East.',
    keywords: lang === 'ar'
      ? ['ميديور','من نحن','رعاية صحية رقمية','منصة الرعاية الصحية','خدمات طبية','شبكة مزودين','مصر','الشرق الأوسط']
      : ['Medyour','About Us','digital healthcare','healthcare platform','medical services','provider network','Egypt','Middle East'],
    openGraph: {
      title: lang === 'ar' ? 'من نحن | ميديور' : 'About Us | Medyour',
      url: `${baseUrl}${base}/about-us`,
      images: [{ url: `${baseUrl}/images/logo-medyour.png` }],
      locale: lang === 'ar' ? 'ar_SA' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: lang === 'ar' ? 'من نحن | ميديور' : 'About Us | Medyour',
      description: lang === 'ar'
        ? 'تعرف على ميديور ومنصتنا المتطورة للرعاية الصحية الرقمية.'
        : 'Learn about Medyour and our advanced digital healthcare platform.',
      images: [`${baseUrl}/images/logo-medyour.png`],
    },
    alternates: {
      canonical: `${baseUrl}${base}/about-us`,
      languages: {
        'ar': `${baseUrl}/about-us`,
        'en': `${baseUrl}/en/about-us`,
        'x-default': `${baseUrl}/about-us`,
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

export default function AboutUsPage({ params }: Props) {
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
      { '@type': 'ListItem', position: 2, name: isArabic ? 'من نحن' : 'About Us', item: `${baseUrl}${base}/about-us` },
    ],
  };

  return (
    <>
      <UnifiedNavbar lang={lang} />
      <main>
        <HeroHeader
          title={t.nav.aboutUs}
          subtitle={isArabic
            ? 'نرتقي بتجربة الرعاية الصحية عبر دمج الحلول التقنية الذكية مع الخبرة لنقدم لك خدمة متميزة تضعك دائمًا في المقام الأول.'
            : 'Learn about Medyour and our advanced digital healthcare platform'}
          backgroundImage="/images/background-img.png"
          dir={isArabic ? 'rtl' : 'ltr'}
        />
        {isArabic ? <VisionMissionAr /> : <VisionMissionEn />}
      </main>
      {isArabic ? <FooterAr /> : <FooterEn />}
      <Script id="jsonld-breadcrumb-about" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Script src="/js/script.js" strategy="lazyOnload" />
    </>
  );
}

export const dynamic = 'force-static';

