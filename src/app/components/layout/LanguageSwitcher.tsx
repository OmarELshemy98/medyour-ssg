/*
  لازمة الفايل ده:
  - الفايل ده اسمه LanguageSwitcher وبيستخدم علشان يسمح للمستخدم يغير اللغة بين "AR" (العربية) و "EN" (الإنجليزية) في واجهة الموقع.

  شرح كل سطر:
  1. import React from "react";
     - يستورد مكتبة React اللي بنستخدمها في بناء واجهة المستخدم.
  
  2. type Props = { lang?: "ar" | "en" };
     - بيعرف نوع البراميتر اللي اسمه lang، وبيقول إنه ممكن يكون "ar" أو "en"، وممكن كمان ميتبعثش خالص (اختياري).
  
  3. const LanguageSwitcher: React.FC<Props> = ({ lang = "ar" }) => {
     - بينشئ كومبوننت (مكون) اسمه LanguageSwitcher بياخد prop اسمه lang، ولو محددتش اللغة بتكون افتراضيًا "ar".

  4. return (
    <div className="flex items-center gap-2">
      ... 
    </div>
    );
     - بيرجع (يعرض) عنصر div فيه لينكين (ar و en) وبينهم "/"، ومنسقهم بفليكس ويزود فراغ بينهم.
  
  5. <a href="/" ...> AR </a>
     - ده لينك للصفحة الرئيسية (النسخة العربية)، ولما تكون اللغة الحالية "ar" بيظهر باللون السماوي، غير كده رمادي ولو وقفت عليه يتغير لسماوي.
     - aria-current بيحدد إذا كانت الصفحة الحالية ولا لأ علشان يتحسن التصفح لذوي الاحتياجات الخاصة.

  6. <span className="text-gray-400">/</span>
     - ده خط مائل (/) للفصل بين الرابطين، ولونه رمادي فاتح.
  
  7. <a href="/en" ...> EN </a>
     - ده لينك للصفحة الإنجليزية، ولو اللغة الحالية "en" بيظهر باللون السماوي برضه، وغير كده رمادي ويتغير لسماوي عند الـ hover.
     - aria-current شغله زي الرابط الأول.

  8. export default LanguageSwitcher;
     - بيصدر الكومبوننت علشان تقدر تستخدمه في ملفات تانية في المشروع.
*/

// كود الكومبوننت
import React from "react";

type Props = { lang?: "ar" | "en" };

const LanguageSwitcher: React.FC<Props> = ({ lang = "ar" }) => {
  return (
    <div className="flex items-center gap-2">
      <a
        href="/"
        className={`font-semibold ${lang === "ar" ? "text-[#00CFC5]" : "text-gray-700 hover:text-[#00CFC5]"}`}
        aria-current={lang === "ar" ? "page" : undefined}
      >
        AR
      </a>
      <span className="text-gray-400">/</span>
      <a
        href="/en"
        className={`font-semibold ${lang === "en" ? "text-[#00CFC5]" : "text-gray-700 hover:text-[#00CFC5]"}`}
        aria-current={lang === "en" ? "page" : undefined}
      >
        EN
      </a>
    </div>
  );
};

export default LanguageSwitcher;