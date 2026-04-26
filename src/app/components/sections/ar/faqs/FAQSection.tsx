/*
=============================================================
شرح و فايدة ملف FAQSection.tsx سطر بسطر | مشروع ميديور إيجيبت
=============================================================
* الهدف:
  - الملف ده مسؤول عن عرض جزء الأسئلة الشائعة (FAQs) في الصفحة العربية الخاص بالموقع أو التطبيق.

* شرح كل سطر مبسط بالعربي:
--------------------------------------------------------------------------------
1.  import React from "react";
    // استيراد مكتبة React علشان نقدر نكتب الكمبوننتس و JSX.
2.  import LineSeparator from "../../../common/LineSeparator";
    // استيراد خط فاصل بيظهر بين الأسئلة (عنصر ديكور).

3.  type FAQItemType = { question: string; answer: React.ReactNode; };
    // تعريف نوع بيانات السؤال: كل سؤال فيه نص السؤال ونص أو عناصر الجواب.

4.  const faqItems: FAQItemType[] = [...]
    // مصفوفة بتحتوي على كل الأسئلة الشائعة وإجاباتها.

5.  كل عنصر جوا المصفوفة له شكل:
      - question: نص السؤال يظهر فوق.
      - answer: الجواب (ممكن يبقى نص أو أكثر من عنصر <div> علشان تنسيق أكتر).

6.  const dir = "rtl";
    // متغير بيحدد اتجاه الكتابة (يمين ل شمال) لأن ده القسم العربي.

7.  تعريف كومبوننت FAQItem:
      - بياخد سؤال وجواب وكمان showSeparator (عشان يظهر خط فاصل بعده ولا لأ)
      - جواها:
        - <h3> لعنوان السؤال (بيدعم الخط العربي لو RTL).
        - <div> للجواب (برضه بيدعم الخط العربي).
        - لو showSeparator = true, بيظهر خط فاصل تحته.

8.  const FAQSection: React.FC = () => { ... }
    // الكومبوننت الرئيسي لجزء الأسئلة الشائعة:
      - فيه <main> للستايل وخلي الاتجاه RTL دايماً.
      - جواه div بيرتب الأسئلة بشكل رأسي وبينهم مسافات.
      - لكل سؤال في faqItems بيعمل render لكومبوننت FAQItem.
      - آخر سؤال بس مبيبقاش تحته خط فاصل.

9.  export default FAQSection;
    // تصدير الكومبوننت علشان تستخدمه أجزاء تانية من المشروع.

---------------------------------------------------------------
* ملخص:
- الجزء ده بيعرض الأسئلة الشائعة بشكل منظم وجذاب، كل سؤال عليه خطه العربي و الشرح تحته، وبينهم فواصل للوضوح.
- لو احتجت تضيف سؤال بس بتحطه في مصفوفة faqItems.
- الكود منظم وسهل يتعدل لو عاوز تضيف أو تغير أسئلة أو شكل العرض.
- كل حاجة RTL ومتوافقة مع العربي (فونت عربي واتجاه النص).
- الشرح فوق في الكومنت بس، مش بيأثر على الكود أو أداؤه.

---------------------------------------------------------------
*/

import React from "react";
import LineSeparator from "../../../common/LineSeparator";

type FAQItemType = {
  question: string;
  answer: React.ReactNode;
};

const faqItems: FAQItemType[] = [
  {
    question: "هل التغطية متاحة لجميع الأعمار؟",
    answer: (
      <>
        <div>
          نعم، خطط الرعاية الصحية مصممة لتناسب جميع الفئات العمرية بدون
          استثناء.
        </div>
      </>
    ),
  },
  {
    question: "ما الذي يميز ميديور عن مقدمي الرعاية الصحية التقليديين؟",
    answer: (
      <>
        <div>
          ميديور منصة رعاية صحية رقمية رائدة تعتمد على تقنيات متقدمة
          لتوفير وصول فوري إلى شبكة واسعة من أفضل مقدمي الخدمات الصحية،
        </div>
        <div>دون تعقيدات أو قيود، عبر منصات مبتكرة ومتطورة،</div>
        <div>مع دعم مستمر يعيد تعريف مفهوم الرعاية الصحية</div>
      </>
    ),
  },
  {
    question: "كيف يمكنني الوصول إلى سجلاتي الطبية؟",
    answer: (
      <>
        <div>
          يمكنك الوصول إلى سجلاتك الطبية بسهولة وأمان عبر منصتنا
          السحابية أو من خلال تطبيق ميديور على هاتفك.
        </div>
      </>
    ),
  },
];

const dir = "rtl"; // Since this is the Arabic section, dir is always 'rtl'

const FAQItem: React.FC<FAQItemType & { showSeparator?: boolean }> = ({
  question,
  answer,
  showSeparator = false,
}) => (
  <section className="faq-item">
    <div className="pb-[1rem] sm:pb-[1.5rem] lg:pb-[2rem] ">
      <h3
        className={`text-base sm:text-lg lg:text-xl font-medium mb-[0.5rem] sm:mb-[0.75rem] lg:mb-[1rem] text-center ${dir === "rtl" ? "font-ar-heading" : ""}`}
      >
        {question}
      </h3>
      <div
        className={`text-sm sm:text-base lg:text-lg font-normal leading-5 sm:leading-6 lg:leading-7 text-center mx-auto ${dir === "rtl" ? "font-ar-body" : ""}`}
      >
        {answer}
      </div>
    </div>
    {showSeparator && <LineSeparator />}
  </section>
);

const FAQSection: React.FC = () => {
  return (
    <main className="text-[#003439]" dir="rtl">
      <div className="mx-auto w-[90%] py-12">
        <div className="space-y-[1.5rem] sm:space-y-[2rem] lg:space-y-[2.5rem]">
          {faqItems.map((item, idx) => (
            <FAQItem
              key={idx}
              question={item.question}
              answer={item.answer}
              showSeparator={idx < faqItems.length - 1}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export default FAQSection;