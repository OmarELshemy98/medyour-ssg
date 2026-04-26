/*
  ملف الصفحة دي اسمه: page.tsx وده خاص بعرض صفحة الشروط والأحكام (Terms & Conditions) للموقع Medyour.
  الكود هنا مسؤول عن: 
    1. تجهيز البيانات والمكونات اللي هتظهر حسب اللغة المختارة (عربي أو إنجليزي).
    2. إضافة المعلومات اللي بتحسن ظهور الصفحة في محركات البحث والسوشيال ميديا (SEO & MetaData).
    3. عرض العناصر الرئيسية للصفحة زي الهيدر والفوتر والمحتوى.
    4. تجهيز شريط التنقل (breadcrumb) عشان يظهر في محركات البحث بشكل منظم.

  شرح مبسط للكود سطر بسطر:
  ======================================================
  - import { Metadata } from 'next';
        => بيسحب نوع البيانات Metadata اللي بتستخدم في تهيئة بيانات الميتا للصفحات.
  - import Script from 'next/script';
        => عشان أقدر أضيف سكريبتات في الصفحة زي JSON-LD الخاص بالbreadcrumb.
  - import UnifiedNavbar ...
        => بيسحب كمبوننت شريط التنقل الرئيسي اللي هيظهر فوق الصفحة.
  - import HeroHeader ...
        => بيسحب كمبوننت الهيدر الكبير (العنوان الرئيسي والصورة الخلفية).
  - import { getTranslations } ...
        => بيسحب دالة بتجيب الترجمة حسب اللغة المختارة.
  - import TermsContentAr ...
        => يستورد محتوى الشروط والأحكام باللغة العربية.
  - import TermsContentEn ...
        => يستورد محتوى الشروط والأحكام باللغة الإنجليزية.
  - import FooterAr ...
        => يستورد الفوتر (ذيل الصفحة) بالعربي.
  - import FooterEn ...
        => يستورد الفوتر بالإنجليزي.

  - type Props = ...
        => تعريف نوع البراميترز اللي الصفحة هتستقبلها (هنا اللغة ar أو en).

  - export async function generateMetadata ...
        => دالة بتحدد معلومات الميتا (العنوان، الوصف، كلمات مفتاحية، بيانات السوشيال) حسب اللغة وبتظهر في <head> بتاعة الصفحة، وده مهم للسيو.
        => كل القيم هنا بتتغير بين العربي والإنجليزي تلقائي حسب لغة الصفحة.

  - export default function TermsPage({ params }: Props)
        => دا الكمبوننت الرئيسي للصفحة اللي بيرندر كل حاجة عليها حسب اللغة.
        => أهم المتغيرات:
            - lang: بتجيب اللغة الحالية (ar/en).
            - t: بتجيب الترانسليشن (النصوص المترجمة).
            - isArabic: بتحدد لو اللغة عربي ولا لأ (true/false).
            - baseUrl/base: بتحدد رابط الصفحة الرئيسي حسب اللغة.
            - breadcrumb: دا كائن بيحدد طريقة ظهور شريط التنقل لمحركات البحث.

  - return (
      <>
        ...
      </>
    )
      => هنا بيتم ترتيب وعرض مكونات الصفحة:
        - UnifiedNavbar: شريط تنقل الموقع.
        - HeroHeader: العنوان الرئيسي مع صورة وخلفية، نصه بيتغير على حسب اللغة.
        - TermsContentAr/TermsContentEn: محتوى الشروط بالعربي أو الإنجليزي حسب اللغة.
        - FooterAr/FooterEn: الفوتر المناسب للغة.
        - Script: لإضافة كود breadcrumb بتاع جوجل لرفع تحسين الـSEO للصفحة.

  - export const dynamic = 'force-static';
      => بيقول لنكست جي اس إن الصفحة دي دايمًا تتعمل static من غير ما تتجدد تلقائي (لأسباب السرعة والأداء).

  =====================================
  الكومنت دا مش بيأثر على الكود بأي شكل وممكن تشيله في أي وقت.
  اتمنى يكون الشرح واضح وجاهز لأي مناقشة مع فريق المشروع!
*/


import { Metadata } from 'next';
import Script from 'next/script';
import UnifiedNavbar from '../../components/layout/UnifiedNavbar';
import HeroHeader from '../../components/common/HeroHeader';
import { getTranslations } from '../../../lib/locales';
import TermsContentAr from '../../components/sections/ar/legal/TermsContent';
import TermsContentEn from '../../components/sections/en/legal/TermsContentSectionEn';
import FooterAr from '../../components/sections/ar/footer/FooterAr';
import FooterEn from '../../components/sections/en/footer/FooterEn';

type Props = {
  params: { lang: 'ar' | 'en' };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = params;
  const baseUrl = 'https://www.medyour.com';
  const base = lang === 'en' ? '/en' : '';

  return {
    title: lang === 'ar' 
      ? 'الشروط والأحكام | ميديور'
      : 'Terms & Conditions | Medyour',
    description: lang === 'ar'
      ? 'الشروط والأحكام لاستخدام منصة ميديور للرعاية الصحية'
      : 'Terms and conditions for using Medyour healthcare platform',
    keywords: lang === 'ar'
      ? ['الشروط والأحكام','سياسات','ميديور','الاستخدام','منصة','رعاية صحية']
      : ['terms and conditions','policies','Medyour','usage','platform','healthcare'],
    openGraph: {
      title: lang === 'ar' ? 'الشروط والأحكام | ميديور' : 'Terms & Conditions | Medyour',
      url: `${baseUrl}${base}/terms`,
      images: [{ url: `${baseUrl}/images/logo-medyour.png` }],
      locale: lang === 'ar' ? 'ar_SA' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: lang === 'ar' ? 'الشروط والأحكام | ميديور' : 'Terms & Conditions | Medyour',
      description: lang === 'ar'
        ? 'الشروط والأحكام لاستخدام منصة ميديور.'
        : 'Terms and conditions for using Medyour platform.',
      images: [`${baseUrl}/images/logo-medyour.png`],
    },
    alternates: {
      canonical: `${baseUrl}${base}/terms`,
      languages: {
        'ar': `${baseUrl}/terms`,
        'en': `${baseUrl}/en/terms`,
        'x-default': `${baseUrl}/terms`,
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

export default function TermsPage({ params }: Props) {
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
      { '@type': 'ListItem', position: 2, name: t.footer.terms, item: `${baseUrl}${base}/terms` },
    ],
  };

  return (
    <>
      <UnifiedNavbar lang={lang} />
      <main>
        <HeroHeader
          title={t.footer.terms}
          subtitle={isArabic
            ? 'الشروط والأحكام لاستخدام منصة ميديور'
            : 'Terms and conditions for using Medyour platform'}
          backgroundImage="/images/background-img.png"
          dir={isArabic ? 'rtl' : 'ltr'}
        />
        {isArabic ? <TermsContentAr /> : <TermsContentEn />}
      </main>
      {isArabic ? <FooterAr /> : <FooterEn />}
      <Script id="jsonld-breadcrumb-terms" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  );
}

export const dynamic = 'force-static';

