/*
ملخص الفايل:
الملف ده اسمه layout.tsx وده بيتحط جوه مجلد اللغة [lang] في مشروع Next.js، وظيفته إنه بيرتب شكل الصفحة العام (layout) حسب اللغة (عربي أو إنجليزي) وبيظبط الاتجاه (يمين-شمال أو شمال-يمين) وبيضيف بعض الإعدادات والـmeta tags وبيجهز أكواد السيو الخاصة بالموقع.

شرح الكود سطر سطر:
1. import { ReactNode } from 'react';
    - بيستورد نوع ReactNode علشان يستخدمه في كتابة نوع البرومبس (props).

2. import Script from 'next/script';
    - بيستورد كومبوننت Script من Next.js علشان يضيف أكواد جافاسكريبت أو JSON-LD في الهيد أو البودي.

3. import '../globals.css';
    - بيستورد ملف الستايلات العام لكل الموقع.

4. type Props = {...}
    - بيعرف نوع البرومبس اللي الدالة الرئيسية لازم تستقبلها: الأطفال (children) والبرامتر بتاع اللغة (params).

5. export default function LangLayout({ children, params }: Props) { ... }
    - دي الدالة الأساسية اللي بتكون شكل الصفحة، وبتاخد الأطفال اللي هتتعرض في الصفحة والبرامتر بتاع اللغة.

6. const { lang } = params;
    - بيطلع قيمة اللغة الحالية من البرامترز.

7. const isRtl = lang === 'ar';
    - بيتأكد إذا كانت اللغة عربي علشان يحط الاتجاه يمين-شمال.

8. const baseUrl = 'https://www.medyour.com';
    - بيخزن رابط الموقع الأساسي في متغير.

9. const organizationJsonLd = {...}
    - بيجهز بيانات المؤسسة (organization) بصيغة JSON-LD علشان السيو (تعريف الموقع لمحركات البحث).

10. const websiteJsonLd = {...}
    - بيجهز بيانات الموقع بصيغة JSON-LD علشان السيو، وبيحدد اللغة الحالية.

11. return (
      <html lang={lang} dir={isRtl ? 'rtl' : 'ltr'}>
    )
    - بداية الصفحة HTML وبيحدد اللغة والاتجاه حسب اللغة المختارة.

12. <head> ... </head>
    - الهيد بتاع الصفحة فيه:
        * تحميل صور قبل الاستخدام (preload) لزيادة السرعة.
        * preconnect وdns-prefetch لأماكن تحميل الخطوط علشان تسريع تحميل الخطوط من جوجل.
        * meta theme-color لتحديد لون المتصفح.

13. <body className="antialiased">
    - الجسم الرئيسي للصفحة، وفيه كلاس لتحسين عرض الخطوط.

14. {children}
    - الأماكن اللي باقي الصفحات أو المكونات هتتعرض فيها داخل اللياوت.

15. <Script ... organizationJsonLd />
    - بيضيف كود JSON-LD بتاع المؤسسة للسيو في الصفحة.

16. <Script ... websiteJsonLd />
    - بيضيف كود JSON-LD بتاع الموقع نفسه للسيو.

17. <Script src="/js/script.js" strategy="afterInteractive" />
    - بيحمل ملف جافاسكريبت إضافي لما الصفحة تفتح.

18. export function generateStaticParams() { ... }
    - دالة بتحدد إن الصفحات هتتبني مسبقًا للغتين "ar" و"en" (Static Generation).

19. export const dynamic = 'force-static';
    - بيعلم Next.js إن كل الصفحات دي تتولد بشكل ثابت (static) مش ديناميكي.

*** الكومنت ده للشرح فقط ومش بيأثر على الكود خالص ***
*/

// الكود الأصلي كما هو بدون تغيير:
import { ReactNode } from 'react';
import Script from 'next/script';
import '../globals.css';

type Props = {
  children: ReactNode;
  params: { lang: 'ar' | 'en' };
};

export default function LangLayout({ children, params }: Props) {
  const { lang } = params;
  const isRtl = lang === 'ar';
  const baseUrl = 'https://www.medyour.com';

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Medyour Healthcare',
    url: baseUrl,
    logo: `${baseUrl}/images/logo-medyour.png`,
    sameAs: [
      'https://www.facebook.com/profile.php?id=61576602431934',
      'https://www.instagram.com/medyouregypt/',
      'https://www.linkedin.com/company/medyouregypt',
      'https://x.com/medyouregypt',
    ],
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url: baseUrl,
    name: 'Medyour',
    inLanguage: isRtl ? 'ar' : 'en',
  };

  return (
    <html lang={lang} dir={isRtl ? 'rtl' : 'ltr'}>
      <head>
        <link rel="preload" as="image" href="/images/background-img.png" />
        <link rel="preload" as="image" href="/images/navbar-background.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <meta name="theme-color" content="#001117" />
      </head>
      <body className="antialiased">
        {children}
        <Script id="jsonld-organization" type="application/ld+json" strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <Script id="jsonld-website" type="application/ld+json" strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <Script src="/js/script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}

export function generateStaticParams() {
  return [{ lang: 'ar' }, { lang: 'en' }];
}

export const dynamic = 'force-static';