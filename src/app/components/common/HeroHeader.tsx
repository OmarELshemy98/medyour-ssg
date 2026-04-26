/*
  ملف HeroHeader.tsx
  
  - لازمة الملف:
    الكومبوننت ده معمول عشان يعرض هيدر (Header) مميز للصفحات، يعني بيكون شكل احترافي في أول كل صفحة وبيضم عنوان الصفحة وصورة خلفية وكمان ممكن يكون عنده وصف او سطر فرعي "subtitle". الهدف انه يخلي كل صفحة ليها هيدر منسق وجذاب وسهل نعدل عليه.

  - شرح كل سطر:
    1. type Props = { ... };
       // هنا بنعرف النوع (Type) للخصائص اللي بتدخل للكمبوننت. props دي زي المدخلات للكومبوننت:
       //  - title: عنوان الصفحة (مطلوب).
       //  - subtitle: وصف أو سطر فرعي (اختياري).
       //  - backgroundImage: صورة الخلفية (اختياري، وليه قيمة افتراضية).
       //  - dir: اتجاه الكتابة (يمين-لشمال "rtl" أو شمال-ليمين "ltr" - اختياري).

    2. export default function HeroHeader({...}: Props) { ... }
       // هنا بنكتب الكومبوننت نفسه كدالة رئيسية، وبياخد الـ props اللي فوق.

    3. return ( ... )
       // كل اللي جواه هو اللي بيتعرض فعليا على الصفحة لما نستدعي الكومبوننت ده.

    4. <header ...>
       // بنستخدم عنصر (header) بدل ديف، علشان يدينا معنى SEO أفضل ويوضح انه هيدر الصفحة.

    5. className="relative ... flex flex-col justify-center"
       // هنا بنضيف ستايلات Tailwind جاهزة: تحديد العرض، والحشو من فوق، وخلي العناصر في عمود وسط الصفحة.

    6. style={{ backgroundImage: `url('${backgroundImage}')` }}
       // هنا بنحط صورة الخلفية واللي بنجيبها من props ولو مالقيناش بيحط الافتراضي.

    7. dir={dir}
       // تحديد اتجاه النصوص جوه الهيدر (يمين-شمال أو العكس حسب الحاجة).

    8. <div className="absolute inset-0 bg-black/50" />
       // لعمل طبقة شفافة فوق الخلفية عشان النص يظهر بشكل أوضح.

    9. <div className="relative ...">
       // ده اللي بنحطه فيه النصوص (العنوان والوصف) وسط الهيدر.

    10. <h1 className={`...`}>
        // هنا بنعرض العنوان الرئيسي للصفحة بستايلات عريضة. لو الاتجاه "rtl" بنستخدم خط عربي.

    11. {subtitle && ( ... )}
        // لو في قيمة للـ subtitle بنعرضه في فقرة (p) بتنسيقات خفيفة وعرض ثابت واذا كان "rtl" برضو بنضيف الخط العربي الخاص للوصف.

    12. باقي العناصر كلها بتخلي المحتوى متناسق ومتجاوب (responsive) مع الشاشات الصغيرة والكبيرة.

    - مفيش أي حاجة في الكومنتات دي بتأثر على الكود!
*/

// تعريف نوع الخصائص اللي ممكن تتبعت للكمبوننت
type Props = {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  dir?: 'rtl' | 'ltr';
};

// دالة الكومبوننت الرئيسية اللي بتاخد props
export default function HeroHeader({ title, subtitle = '', backgroundImage = "/images/background-img.png", dir = 'ltr' }: Props) {
  return (
    // عنصر الهيدر الأساسي
    <header
      className="relative w-full overflow-hidden bg-cover bg-center bg-no-repeat h-auto pt-20 flex flex-col justify-center"
      style={{ backgroundImage: `url('${backgroundImage}')` }}
      dir={dir}
    >
      <div className="absolute inset-0 bg-black/50" /> {/* طبقة شفافة فوق الخلفية */}
      <div className="relative pt-20 pb-24 z-10 text-white w-full max-w-[90rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 flex flex-col items-center justify-center gap-4">
        <h1 className={`text-center font-extrabold text-[1.5rem] xs:text-[1.75rem] sm:text-[2rem] leading-tight break-words max-w-4xl ${dir === 'rtl' ? 'font-ar-heading' : ''}`}>
          {title}
        </h1>
        {subtitle && (
          <p className={`text-center font-light text-base xs:text-lg sm:text-xl md:text-2xl lg:text-[1.5rem] leading-normal sm:leading-[2.1rem] md:leading-[2.4rem] lg:leading-[2.8rem] w-full max-w-3xl sm:max-w-4xl md:max-w-5xl px-1 overflow-hidden text-ellipsis ${dir === 'rtl' ? 'font-ar-body' : ''}`}>
            {subtitle}
          </p>
        )}
      </div>
    </header>
  );
}