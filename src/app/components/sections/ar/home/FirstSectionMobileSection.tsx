/*
==================================================================
ايه فايدة الملف FirstSectionMobileSection.tsx؟ شرح مبسط بالعربي 
==================================================================

- ده الكومبوننت المسؤول عن عرض أول جزء في صفحة الهوم (للنسخة العربية للموبايل والديسكتوب).
- بيظهر فيه شعار "ميديور" وجملة تعريفية قصيرة عن الخدمة، مع تنسيقات خاصة للعرض على الموبايل والديسكتوب (ريسبونسيف تماماً).
- جزء الديسكتوب بيظهر بخلفية صورة وشكل جمالي، وجزء الموبايل بيعرض نفس الكلام بشكل مبسط وألوان بدون الخلفية أو صورة التطبيق.
- الشرح الكامل لكل سطر/جزء تحت هنا:

_____________________________________________________________
1. import Image from 'next/image';
   // لاستيراد مكون الصور الخاص بـ Next.js، بيخليه يحمل الصور بسرعة وبكفاءة.

2. const FirstSectionMobileSection = () => (
   // هنا بدأنا تعريف الكومبوننت الرئيسي كدالة سهمية.

3. <div className="py-16 mt-8 relative">
   // عنصر رئيسي فيه مسافة فوق وتحت (padding/top margin) ووضعه نسبي عشان أي عناصر متراكبة.

4. <div className="max-w-7xl mx-auto px-4 sm:px-6">
   // يحط المحتوى في نص الصفحة ويظبط المسافات الأفقية عشان يطلع شكله ثابت ومظبوط على كل الشاشات.

5. <div ... className="... hidden md:block ...">
   // ده جزء الخلفية بصورة (ده بيظهر فقط على الشاشات الكبيرة، مخفي في الموبايل).

6. style={{ backgroundImage: "url('/images/background-img.png')" }}
   // بيحط صورة الخلفية.

7. <div className="flex flex-col md:flex-row ...">
   // تقسيم داخلي: على الديسكتوب الكلام عاليمين والصورة عالشمال، أما على الموبايل ده كله بيختفي.

8. <div className="w-full relative z-20 flex justify-end"> ... النص والبوكس على اليمين
   // الحتة فيها اسم الشركة وجملة تعريفية، مع خط أصفر على اليمين (لأن عربي).

9. <div ... border-r-[8px] ... border-[#FFB800]">
   // بيدي بوردر (خط) يمين لونه أصفر.

10. <h1 ...>مـيديـــــور</h1>
    // اسم الشركة بالخط الرئيسي، كبير وواضح.

11. <p ...>بوابتك للرعاية الصحية المتكاملة<br />بلا حدود</p>
    // نص تعريفي تحت الشعار.

12. <div className="hidden md:block w-full relative"> ... صورة الموبايل.
    // الجزء اللي فيه صورة التطبيق (بتظهر فقط على الديسكتوب، مش بتظهر في الموبايل).

13. <Image ... src="/images/home-images/mob-ar.png" ... />
    // صورة توضيحية للتطبيق بميلان خفيف (ديكور).

14. بقية الكود بقى بيركز على نسخة الموبايل: 
    <div className="rounded-tl-3xl rounded-br-3xl bg-[#001117] md:hidden">
    // الجزء ده بيظهر فقط في الموبايل (الشاشات الصغيرة)، من غير صورة خلفية أو صورة التطبيق.

15. <div className="flex flex-col items-end p-4">
    // وضع المحتوى وتنسيقه في الموبايل.

16. <div ... border-r-[6px] border-[#FFB800] flex-row-reverse">
    // برضه نفس الخط الأصفر اللي على اليمين، يدي إحساس تميز ويظهر النص.

17. <h1 ...>مـيديـــــور</h1> و <p ...>بوابتك ... بلا حدود</p>
    // نفس الكلام بس بحجم اكبر شويه عشان وضوح أكتر على الموبايل.

18. التصدير:
    export default FirstSectionMobileSection;
    // بيخلي الكومبوننت متاحة لأي كود تاني يحتاجه.

______________________________________________________________
* ملاحظة: كل الشرح هنا (في الكومنتات) مش بيأثر على شغل الكود أو الموقع إطلاقاً، هدفه يسهل مناقشة وشرح الكود لأي عضو في الفريق.
*/

import Image from 'next/image';

const FirstSectionMobileSection = () => (
  <div className="py-16 mt-8 relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      {/* Background image container is hidden on mobile (block on md+) */}
      {/* Background image container */}
      <div
        className="rounded-tl-3xl rounded-br-3xl bg-cover bg-center hidden md:block relative overflow-visible"
        style={{ backgroundImage: "url('/images/background-img.png')" }}
      >
        <div className="flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-6 md:py-10 relative z-10">
          {/* Content Side (الكلام على اليمين + الشريط على أقصى اليمين) */}
          <div className="w-full  relative z-20 flex justify-end">
            <div className="flex items-start gap-3 md:gap-4 flex-row w-fit">
              {/* النص مع بوردر يمين بنفس لون الخط الأصفر */}
              <div className="flex flex-col text-right pr-6 md:pr-8 border-r-[8px] md:border-r-[8px]   border-[#FFB800]">
                <h1 className="text-[2.5rem] md:text-[2.8rem] font-[900] text-white uppercase leading-[2.6rem] mb-2 md:mb-3 whitespace-normal md:whitespace-nowrap">
                  مـيديـــــور
                </h1>
                <p className="text-[2.1rem] md:text-[2.4rem] font-[300] text-white leading-[2.4rem] text-right">
                  بوابتك للرعاية الصحية المتكاملة<br />
                  بلا حدود
                </p>
              </div>
            </div>
          </div>

          {/* Phone Image Side (على الشمال ومرفوعة لفوق) */}
          <div className="hidden md:block w-full relative">
            {/* دفعت الصوره اكتر نحية الشمال بـ left-[-6rem] بدل left-0 */}
            <div className="absolute left-[-3rem] top-[-30rem] w-[50rem] h-[65rem]">
              <Image
                src="/images/home-images/mob-ar.png"
                alt="تطبيق ميديور"
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-contain rotate-[6deg]"
                priority={false}
              />
            </div>
          </div>
        </div>
      </div>

      {/* On mobile: show the same content but without background image */}
      <div className="rounded-tl-3xl rounded-br-3xl bg-[#001117] md:hidden">
        <div className="flex flex-col items-end p-4">
          <div className="w-full relative z-10 text-right flex justify-end">
            <div className="flex px-4 gap-4 border-r-[6px] border-[#FFB800] flex-row-reverse">
              {/* <div className="min-w-[0.25rem] h-[5rem] bg-[#FFB800] rounded-full self-stretch"></div> */}
              <div className="flex flex-col ">
                <h1 className="text-[2.5rem] font-[900] text-white uppercase leading-[2.5rem] mb-2 whitespace-normal">
                  مـيديـــــور
                </h1>
                <p className="text-[2.375rem] font-[300] text-white leading-[2.625rem] text-right">
                  بوابتك للرعاية الصحية المتكاملة<br />
                  بلا حدود
                </p>
              </div>
            </div>
          </div>
          {/* No phone image on mobile as in original */}
        </div>
      </div>
    </div>
  </div>
);

export default FirstSectionMobileSection;
