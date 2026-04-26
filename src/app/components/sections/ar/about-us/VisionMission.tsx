/*
فايدة وشرح الكود بالكامل عشان المناقشة | الشركة: ميديور إيجيبت

- الملف ده بيعرض جزء "الرؤية والرسالة" أو نبذة عن الشركة وبرنامجها على الصفحة العربية بتاعتنا.
- الكود مكتوب بـ React (تايب سكريبت).

شرح مبسط سطر بسطر:

1. import React from "react";
   --> استيراد مكتبة React الأساسية عشان نقدر نكتب الكومبوننتس.
2. import LineSeparator from "../../../common/LineSeparator";
   --> استيراد كومبوننت بيرسم خط فاصل بين الجزئين (LineSeparator).
3. const dir = 'rtl';
   --> متغير بيحدد اتجاه الكتابة (يمين ل شمال) للغة العربية.
4. تعريف كومبوننت "TextSection"
   --> بيعرض عنوان وفقرة تحت العنوان. (ممكن نعيد استخدامه لكل جزء محتاج عنوان ووصف)
   Inputs: title (العنوان)، titleStyle(استايل العنوان – ممكن تسيبه فاضي)، paragraph (النص)، mt (مسافة فوق لو عايز).
   - بيعرض العنوان بستايل معين للنص العربي.
   - بيعرض النص أو البرجراف بستايل متوافق مع العربي برضه.
5. تعريف كومبوننت "FloatSquare"
   --> بيرسم مربعات ديكور بتتحرك بشكل جمالي في الخلفية، بياخد الاستايل أو الكلاسات من البرنت.
6. كومبوننت "VisionMissionSection"
   --> هو الكومبوننت الرئيسي في الملف، بيجمع كل العناصر اللي فوق ويدمجها في سكشن واحدة.
   - فيه section بستايل خلفية وفواصل ومسافات padding.
   - جواه div مرتب الشبكة Grid عشان التنسيق والمسافات الداخلية صح.
   - بيظهر فلوت سكوير (مربع ديكور) فوق.
   - فيه div جواه كل حاجة خاصة بالعناوين والنصوص والدكور.
   - بيتعرض أولاً عنوان ونبذة عن الشركة من خلال TextSection.
   - بعد كدة LineSeparator (خط فاصل).
   - ثم TextSection تاني للبرنامج بتاع الشركة بكلام تفصيلي.
   - في الآخر فيه مربع ديكور تاني على الجنب.
7. export default VisionMissionSection;
   --> تصدير الكومبوننت ده عشان نستخدمه في أجزاء تانية من المشروع.

- ملحوظة: كل جزء متقسم بشكل منظم وإعادة الاستخدام واضحة، الكود كله معتمد على مبادئ React و Tailwind CSS للتنسيق بسرعة وسهولة.

ده الشرح كامل فالاول وعربي عشان اي مناقشة مع التيم او صاحب المشروع.
*/

// الكود الأصلي بدون أي تعديل تحته:

import React from "react";
import LineSeparator from "../../../common/LineSeparator";

// Detect direction (RTL/LTR) -- for AR it's RTL
const dir = 'rtl';

// Component for repeated h2 + p section
const TextSection = ({
  title,
  titleStyle = {},
  paragraph,
  mt = false,
}: {
  title: string;
  titleStyle?: React.CSSProperties;
  paragraph: React.ReactNode;
  mt?: boolean;
}) => (
  <section>
    <h2
      className={`text-right text-[1.9375rem] font-[900] leading-[4.375rem]${
        mt ? " mt-8" : ""
      } ${dir === "rtl" ? "font-ar-heading" : ""}`}
      style={titleStyle}
    >
      {title}
    </h2>
    <p className={`text-right text-[1.125rem] font-normal leading-[1.8125rem] mt-2 ${dir === 'rtl' ? 'font-ar-body' : ''}`}>
      {paragraph}
    </p>
  </section>
);


// Component for decorative floating squares
const FloatSquare = ({
  className,
}: {
  className: string;
}) => <div className={className}></div>;

const VisionMissionSection: React.FC = () => {
  return (
    <section className="mobile-app-section py-[5rem] md:py-[8rem] bg-[rgba(0,255,212,0.11)] rounded-lg">
      <div className="w-[90%] mx-auto px-6 relative">
        <div className="grid grid-cols-1 gap-8 max-w-7xl mx-auto">
          {/* أعلى ديكور عالق */}
          <FloatSquare className="hidden md:block absolute -top-[5rem] right-1/2 transform translate-x-4/6 w-[1.5rem] h-[1.5rem] bg-[#00FF90] animate-float opacity-80" />

          {/* Company Introduction */}
          <div className="space-y-6 relative">
            <FloatSquare className="hidden md:block absolute top-[2rem] -left-[5rem] w-[1.25rem] h-[1.25rem] bg-[#FF00FB] animate-float opacity-80" />
            <TextSection
              title="عن شركة ميديور إيجيبت لحلول الرعاية الصحية"
              titleStyle={{ fontFamily: "'Cairo',sans-serif !important" }}
              paragraph={
                <>
                  ميديور إيجيبت هي شركة متخصصة في حلول الرعاية الصحية والرقمية المتكاملة، تهدف إلى إتاحة خدمات طبية
                  وعلاجية متميزة بأسعار مخفّضة ومنافسة، بما يضمن وصولها إلى أكبر عدد ممكن من المستفيدين في مصر.
                  <br />
                  نسعى إلى تحقيق هذا الهدف من خلال برامج رعاية صحية مبتكرة تلبي احتياجات الأفراد والمؤسسات على حد سواء،
                  مدعومة بشبكة واسعة من نخبة مقدمي الرعاية الصحية في مختلف التخصصات، تغطي أنحاء الجمهورية كافة.
                  <br />
                  تؤمن ميديور إيجيبت بأن الرعاية الصحية حق للجميع دون تمييز، ولذلك تسعى إلى إزالة الحواجز التقليدية التي
                  قد تحد من سهولة الحصول على الخدمات الصحية، مثل العمر أو الحالة الصحية أو الأمراض المزمنة، لضمان وصول
                  الجميع إلى رعاية طبية متكاملة وعالية الجودة.
                </>
              }
            />

            <LineSeparator />

            <TextSection
              title="عن برنامج ميديور للرعاية الصحية"
              mt
              paragraph={
                <>
                  ميديور هو برنامج رعاية صحية متكامل بمفهوم جديد يختلف عن أنظمة التأمين الصحي التقليدية، حيث يتيح البرنامج
                  الاشتراك السنوي في مظلة رعاية صحية متكاملة سواء للأفراد أو للمؤسسات. كما يتيح للعاملين في المؤسسات ضم
                  أسرهم ووالديهم للاشتراك دون حد أقصى لعدد أفراد الأسرة، ودون التقيد بعمر المشترك أو بالأمراض المزمنة أو
                  السابقة للتعاقد.
                  <br />
                  يوفر برنامج ميديور للرعاية الصحية تغطية طبية وعلاجية متميزة تُمكّن المشتركين من تلقي الخدمات الصحية دون
                  عدد محدد من الزيارات أو حد أقصى للاستهلاك، سواء للفرد أو للأسرة، من ﺧﻼﻝ ﺷﺑﻛﺔ ﻁﺑﻳﺔ ﻭﺍﺳﻌﺔ ﺍﻟﻧﻁﺎﻕ ﻭﻣﺗﻧﻭﻋﺔ
                  ﺗﻐﻁﻲ ﻣﻌﻅﻡ ﻣﻘﺩﻣﻲ ﺍﻟﺧﺩﻣﺎﺕ ﺍﻟﺻﺣﻳﺔ ﻓﻲ ﻣﺻﺭ، تشمل المستشفيات، المراكز الطبية، العيادات، معامل التحاليل، مراكز
                  الأشعة، والصيدليات في مختلف أنحاء مصر.
                </>
              }
            />
            <FloatSquare className="hidden md:block absolute top-1/2 -right-[4rem] w-[1rem] h-[1rem] bg-[#8CE2FF] animate-float-delay opacity-60 blur-[2px]" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMissionSection;
