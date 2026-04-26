/**
 * ---------------------------------------------------------------
 * شرح و هدف الملف: src/app/[lang]/privacy/page.tsx
 * ---------------------------------------------------------------
 * 
 * الملف ده مخصص لصفحة سياسة الخصوصية لموقع Medyour و بيتغير حسب اللغة (عربي/انجليزي).
 * الكود مسئول عن عرض الصفحة و الميتاداتا الخاصة بيها (SEO)، و بيعرض المحتوى و الفوتر الخاص بكل لغة.
 * 
 * شرح مبسط لكل سطر:
 * 
 * import { Metadata } from 'next';
 *     => بيستورد نوع بيانات الميتاداتا من next علشان يعرف نوع البيانات اللى راجع من الدالة generateMetadata.
 * import Script from 'next/script';
 *     => بيستورد مكون بيخليك تضيف سكريبتات جوا الصفحة بسهولة.
 * import UnifiedNavbar from '../../components/layout/UnifiedNavbar';
 *     => بيستورد شريط التنقل الرئيسي اللى بيظهر فوق الصفحة.
 * import HeroHeader from '../../components/common/HeroHeader';
 *     => بيستورد الهيدر الرئيسي (العنوان الكبير والصورة).
 * import { getTranslations } from '../../../lib/locales';
 *     => بيستورد دالة المسئولة عن ترجمة الكلمات حسب اللغة.
 * import PrivacyContentAr from '../../components/sections/ar/legal/PrivacyContent';
 *     => بيستورد محتوى سياسة الخصوصية بالعربي.
 * import PrivacyContentEn from '../../components/sections/en/legal/PrivacyContentSectionEn';
 *     => بيستورد محتوى سياسة الخصوصية بالانجليزي.
 * import FooterAr from '../../components/sections/ar/footer/FooterAr';
 *     => بيستورد الفوتر بالعربي.
 * import FooterEn from '../../components/sections/en/footer/FooterEn';
 *     => بيستورد الفوتر بالانجليزي.
 * 
 * type Props = { params: { lang: 'ar' | 'en' }; };
 *     => بيعرف نوع البراميتر اللى الصفحة بتستقبله (لغة عربي أو انجليزي).
 * 
 * export async function generateMetadata({ params }: Props): Promise<Metadata> {...}
 *     => دالة بتجهز ميتاداتا الصفحة (العنوان والوصف والصور إلخ) حسب اللغة.
 *     => بتستخدم lang عشان تحدد هتستخدم ايه من بيانات الميتاداتا (عربي أو انجليزي).
 *     => بتحط معلومات عن الصفحة تساعد محركات البحث (SEO, Open Graph, Twitter إلخ).
 * 
 * export default function PrivacyPage({ params }: Props) {...}
 *     => الدالة الرئيسية اللي بتعرض محتوى الصفحة نفسه.
 *     => بتجيب اللغة من البراميتر.
 *     => بتجيب الترجمات المناسبة باستخدام getTranslations.
 *     => isArabic: متغير بيساعد يعرف إذا كانت اللغة عربي.
 *     => baseUrl: العنوان الرئيسي للموقع.
 *     => base: بيحدد الباث الأساسي حسب اللغة (/en أو /ar).
 *     => breadcrumb: متغير بيستخدمه لتجهيز بيانات مساعدة للسيو (breadcrumb schema).
 * 
 * return ( ... )
 *     => بيرجع تركيبة الصفحة كاملة:
 *         - UnifiedNavbar: بيعرض النافبار أعلى الصفحة.
 *         - Main: فيه الهيرو هيدر و محتوى سياسة الخصوصية المناسب حسب اللغة.
 *         - الفوتر المناسب حسب اللغة.
 *         - Script: بيضيف بيانات الـ breadcrumb بداخل الصفحة في هيئة JSON-LD لمحركات البحث.
 * 
 * export const dynamic = 'force-static';
 *     => بيأكد إن الصفحة دي ستيتك وتتولد مرة واحدة (مش سيرفر سايد ولا دينامك وقت التشغيل).
 * 
 * ---------------------------------------------------------------
 * الشرح كله هنا في كومنت ومبيأثرش نهائي على الكود و جاهز لأي مناقشة في المشروع.
 * ---------------------------------------------------------------
 */

import { Metadata } from 'next';
import Script from 'next/script';
import UnifiedNavbar from '../../components/layout/UnifiedNavbar';
import HeroHeader from '../../components/common/HeroHeader';
import { getTranslations } from '../../../lib/locales';
import PrivacyContentAr from '../../components/sections/ar/legal/PrivacyContent';
import PrivacyContentEn from '../../components/sections/en/legal/PrivacyContentSectionEn';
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
      ? 'سياسة الخصوصية | ميديور'
      : 'Privacy Policy | Medyour',
    description: lang === 'ar'
      ? 'سياسة الخصوصية لاستخدام منصة ميديور للرعاية الصحية'
      : 'Privacy policy for using Medyour healthcare platform',
    keywords: lang === 'ar'
      ? ['سياسة الخصوصية','البيانات','حماية البيانات','ميديور','منصة','رعاية صحية']
      : ['privacy policy','data','data protection','Medyour','platform','healthcare'],
    openGraph: {
      title: lang === 'ar' ? 'سياسة الخصوصية | ميديور' : 'Privacy Policy | Medyour',
      url: `${baseUrl}${base}/privacy`,
      images: [{ url: `${baseUrl}/images/logo-medyour.png` }],
      locale: lang === 'ar' ? 'ar_SA' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: lang === 'ar' ? 'سياسة الخصوصية | ميديور' : 'Privacy Policy | Medyour',
      description: lang === 'ar'
        ? 'سياسة الخصوصية لاستخدام منصة ميديور.'
        : 'Privacy policy for using Medyour platform.',
      images: [`${baseUrl}/images/logo-medyour.png`],
    },
    alternates: {
      canonical: `${baseUrl}${base}/privacy`,
      languages: {
        'ar': `${baseUrl}/privacy`,
        'en': `${baseUrl}/en/privacy`,
        'x-default': `${baseUrl}/privacy`,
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

export default function PrivacyPage({ params }: Props) {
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
      { '@type': 'ListItem', position: 2, name: t.footer.privacy, item: `${baseUrl}${base}/privacy` },
    ],
  };

  return (
    <>
      <UnifiedNavbar lang={lang} />
      <main>
        <HeroHeader
          title={t.footer.privacy}
          subtitle={isArabic
            ? 'سياسة الخصوصية لاستخدام منصة ميديور'
            : 'Privacy policy for using Medyour platform'}
          backgroundImage="/images/background-img.png"
          dir={isArabic ? 'rtl' : 'ltr'}
        />
        {isArabic ? <PrivacyContentAr /> : <PrivacyContentEn />}
      </main>
      {isArabic ? <FooterAr /> : <FooterEn />}
      <Script id="jsonld-breadcrumb-privacy" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  );
}

export const dynamic = 'force-static';

