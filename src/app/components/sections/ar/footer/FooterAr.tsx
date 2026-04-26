/*
===============================================
شرح مبسط بالعربي لفايدة ملف FooterAr.tsx
===============================================
- الملف ده مسؤول عن عرض الفوتر (footer) أو تذييل الصفحة في النسخة العربية من الموقع.
- الفوتر الجزء اللي بيظهر في آخر كل صفحة وبيكون فيه روابط مهمة زي "من نحن"، "خدماتنا"، "الأسئلة الشائعة"، "تواصل معنا"، وكمان فيه حقوق النشر وروابط سياسة الخصوصية والشروط.
- التصميم بيدعم العرض على الموبايل والديسكتوب (responsive – يعني متجاوب مع كل الشاشات).

-----
شرح كل سطر أو كل بلوك سطر بسطر:

1. export default function FooterAr() { ... }
   // تعريف كمبوننت React اسمه FooterAr – ده الأساسي اللي بيترندر.
2. return (...): 
   // بيرجع بناء JSX الخاص بالفوتر.
3. <footer className="bg-[#003439] text-white py-6" dir="rtl">
   // عنصر الفوتر بخلفية خضراء غامقة، ولونه أبيض، واتجاه النص من اليمين لليسار (عربي).
4. <div className="max-w-7xl mx-auto px-4">
   // علبة (container) بعرض أقصى وتنصيف أفقي ومسافة يمين وشمال.
5. <div className="hidden md:flex md:flex-row md:items-center md:justify-between">
   // جزء الديسكتوب: يظهر فقط على الشاشات المتوسطة وأكبر، مخفي في الموبايل.
6. <div className="flex items-center space-x-6">...
   // روابط التنقل الرئيسية: من نحن، خدماتنا، الأسئلة الشائعة، تواصل معنا.
   // جعلهم في جملة وحدة مع مسافة بينهم.
   // كل رابط <a> بيروح لصفحة بلينك ثابت ويه شكل وتنسيق موحد.
7. <div className="text-sm"> ... </div>
   // حقوق النشر وجنبها روابط الشروط وسياسة الخصوصية + فاصل بايب.
8. <div className="flex flex-col items-center md:hidden">...
   // ده الجزء للموبايل (بيظهر فقط لما الديسكتوب يكون مخفي)، ترتيب العناصر راسي.
9. <p className="text-sm text-center">...</p>
   // سطر بيعرض حقوق النشر بشكل سنتر.
10. <div className="text-sm flex items-center gap-2"> ... </div>
    // روابط الشروط وسياسة الخصوصية في صف واحد مع فاصل بينهم.
11. كل حاجة متقفله بالترتيب (div، footer، function) في الآخر.

-----
- ملحوظة: الكومنت ده (الشرح) مش هيأثر على الكود ولا على شكل أو أداء الصفحه، هو بس لمساعدة التيم أو المناقشة مع العميل.
===============================================
*/


export default function FooterAr() {
  return (
    <footer className="bg-[#003439] text-white py-6" dir="rtl">
      <div className="max-w-7xl mx-auto px-4">
        {/* Desktop Layout */}
        <div className="hidden md:flex md:flex-row md:items-center md:justify-between">
          {/* Navigation Links */}
          <div className="flex items-center space-x-6">
            <a
              href="/ar/about-us"
              className="text-[#FFF] text-right  text-[1rem] font-normal leading-[1.5rem] ml-6"
            >
              من نحن
            </a>
            <a
              href="/ar/services"
              className="text-[#FFF] text-right  text-[1rem] font-normal leading-[1.5rem]"
            >
              خدماتنا
            </a>
            <a
              href="/ar/faqs"
              className="text-[#FFF] text-right text-[1rem] font-normal leading-[1.5rem]"
            >
              الأسئلة الشائعة
            </a>
            <a
              href="/ar/contact"
              className="text-[#FFF] text-right text-[1rem] font-normal leading-[1.5rem]"
            >
              تواصل معنا
            </a>
          </div>

          {/* Copyright for Desktop */}
          <div className="text-sm">
            جميع الحقوق محفوظة © ٢٠٢٥.
            <a
              href="/ar/terms"
              className="hover:text-gray-300 ml-1 underline"
            >
              الشروط والأحكام
            </a>
            <span className="mx-1">|</span>
            <a
              href="/ar/privacy"
              className="hover:text-gray-300 underline"
            >
              سياسة الخصوصية
            </a>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="flex flex-col items-center md:hidden">
          <p className="text-sm text-center">جميع الحقوق محفوظة © 2025</p>
          <div className="text-sm flex items-center gap-2">
            <a
              href="/ar/terms"
              className="hover:text-gray-300 underline"
            >
              الشروط والأحكام
            </a>
            <span>|</span>
            <a
              href="/ar/privacy"
              className="hover:text-gray-300 underline"
            >
              سياسة الخصوصية
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
