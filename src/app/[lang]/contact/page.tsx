/*
  لازمة الفايل ده:
  - الصفحة دي مسؤولة عن عرض صفحة "تواصل معنا" على موقع ميديور.
  - بتعرض المكون المناسب حسب اللغة (عربي أو انجليزي) اللي المستخدم اختارها من اللينك.
  - بتحط كل حاجة مهمة لـ SEO زي العنوان والوصف والكلمات المفتاحية وصور المشاركة.
  - بتحط داتا structured data للموقع لمحركات البحث (Breadcrumb + ContactPage).
  - فيها كل مكونات الصفحة: النافبار, قسم التواصل, الفوتر, وسكريبتات الـ json-ld.

  شرح مبسط لكل سطر:

  1.  import { Metadata } from 'next';
      // بيستورد نوع ميتاداتا لتهيئة معلومات السيو للصفحة.
  2.  import Script from 'next/script';
      // عشان نقدر نحط سكريبتات جافاسكريبت (زي json-ld) جوه الصفحة.
  3.  import UnifiedNavbar ... FooterEn;
      // بيستورد مكونات الواجهة: النافبار وقسم التواصل (عربي/انجليزي) والفوتر حسب اللغة.
  4.  import { getTranslations } from '../../../lib/locales';
      // بيستورد وظيفة الترجمات حسب اللغة.

  5.  type Props = { params: { lang: 'ar' | 'en' } };
      // بيعرف نوع البراميتر اللي بيوصل للصفحة وهو اللغة اللي المستخدم اختارها.

  6.  export async function generateMetadata({ params }: Props): Promise<Metadata> {
      // دي فانكشن بتجهز بيانات السيو (العنوان، الوصف، ... إلخ) وبتتحكم فيها حسب اللغة.
         - بتاخد اللغة من البراميتر.
         - بتستخدم دالة getTranslations تجيب الترجمات.
         - بتحدد العنوان والوصف والكلمات المفتاحية حسب اللغة.
         - بتحط داتا OpenGraph و Twitter عشان المشاركة على فيسبوك وتويتر تكون مظبوطة.
         - بتحط لينكات الصفحات البديلة لكل لغة.
         - بتظبط إعدادات محركات البحث (robots).
      }

  7.  export default function ContactPage({ params }: Props) {
      // الكومبوننت الأساسي للصفحة - بيعرض كل مكونات الصفحة بناءً على اللغة.
        - بيحدد إذا اللغة عربية ولا انجليزي.
        - بيحدد لينك الموقع الأساسي ورابط البادئة حسب اللغة.
        - بيحضر داتا الـ breadcrumb (مسار الصفحات) عشان SEO كمصفوفة عناصر.
        - بيجهز داتا ContactPage الخاصة بمحركات البحث (json-ld).

        - بيرجع (JSX):
           * UnifiedNavbar: شريط التنقل بالصفحة على حسب اللغة.
           * main: فيه إما قسم التواصل العربي أو الانجليزي بناءً على اللغة.
           * Footer: الفوتر المناسب للغة.
           * Script: يحط داتا breadcrumb و ContactPage structered data.
      }

  8.  export const dynamic = 'force-static';
      // بيحدد أن الصفحة تبني بشكل static مش سيرفر سايد في كل مرة.
*/

// الكود نفسه:
import { Metadata } from 'next';
import Script from 'next/script';
import UnifiedNavbar from '../../components/layout/UnifiedNavbar';
import ContactSectionAr from '../../components/sections/ar/contact/contact';
import ContactSectionEn from '../../components/sections/en/contact/contact';
import FooterAr from '../../components/sections/ar/footer/FooterAr';
import FooterEn from '../../components/sections/en/footer/FooterEn';
import { getTranslations } from '../../../lib/locales';

type Props = {
  params: { lang: 'ar' | 'en' };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = params;
  const t = getTranslations(lang);
  const baseUrl = 'https://www.medyour.com';
  const base = lang === 'en' ? '/en' : '';

  return {
    title: t.contact.seo?.title || (lang === 'ar' ? 'تواصل معنا | ميديور' : 'Contact Us | Medyour'),
    description: t.contact.seo?.description || (lang === 'ar' ? 'تواصل مع فريق ميديور للرعاية الصحية الذكية لأي استفسار أو دعم.' : 'Contact Medyour smart healthcare team for any inquiries or support.'),
    keywords: lang === 'ar'
      ? ['تواصل معنا','دعم','ميديور','رعاية صحية رقمية','اتصال','البريد الإلكتروني','الهاتف']
      : ['contact us','support','Medyour','digital healthcare','contact','email','phone'],
    openGraph: {
      title: t.contact.seo?.title || (lang === 'ar' ? 'تواصل معنا | ميديور' : 'Contact Us | Medyour'),
      url: `${baseUrl}${base}/contact`,
      images: [{ url: `${baseUrl}/images/logo-medyour.png` }],
      locale: lang === 'ar' ? 'ar_SA' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: t.contact.seo?.title || (lang === 'ar' ? 'تواصل معنا | ميديور' : 'Contact Us | Medyour'),
      description: t.contact.seo?.description || (lang === 'ar' ? 'تواصل مع فريق ميديور.' : 'Contact the Medyour team.'),
      images: [`${baseUrl}/images/logo-medyour.png`],
    },
    alternates: {
      canonical: `${baseUrl}${base}/contact`,
      languages: {
        'ar': `${baseUrl}/contact`,
        'en': `${baseUrl}/en/contact`,
        'x-default': `${baseUrl}/contact`,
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

export default function ContactPage({ params }: Props) {
  const { lang } = params;
  const isArabic = lang === 'ar';
  const baseUrl = 'https://www.medyour.com';
  const base = lang === 'en' ? '/en' : '/ar';
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: isArabic ? 'الرئيسية' : 'Home', item: `${baseUrl}${base}` },
      { '@type': 'ListItem', position: 2, name: isArabic ? 'تواصل معنا' : 'Contact Us', item: `${baseUrl}${base}/contact` },
    ],
  };
  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: isArabic ? 'تواصل معنا' : 'Contact Us',
    url: `${baseUrl}${base}/contact`,
  };

  return (
    <>
      <UnifiedNavbar lang={lang} />
      <main>
        {isArabic ? <ContactSectionAr /> : <ContactSectionEn />}
      </main>
      {isArabic ? <FooterAr /> : <FooterEn />}
      <Script id="jsonld-breadcrumb-contact" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Script id="jsonld-contactpage" type="application/ld+json" strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }} />
    </>
  );
}

export const dynamic = 'force-static';

