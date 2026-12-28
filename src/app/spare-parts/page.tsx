import Link from "next/link";
import { site, displayPhone, whatsappLink } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, webpageSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppIcon, PhoneIcon, CheckIcon } from "@/components/icons";

export const metadata = pageMetadata({
  title: "قطع غيار أجهزة منزلية متوافقة في الزقازيق والشرقية",
  description:
    "قطع غيار أجهزة منزلية متوافقة في الزقازيق والشرقية: بنحدد القطعة بالماركة والموديل قبل الزيارة، والتكلفة بتتحدد بعد الفحص. اتصل في أي وقت: 01037102101.",
  path: "/spare-parts",
});

const brands = [
  {
    name: "توشيبا",
    line: "غسالات فوق أوتوماتيك وثلاجات نوفروست، وأكتر طلب على السير والثرموستات وبوردة التشغيل.",
  },
  {
    name: "LG",
    line: "غسالات أمامي وثلاجات، والطلب غالب على طلمبة الطرد والكارت وحساس الحرارة.",
  },
  {
    name: "سامسونج",
    line: "ثلاجات وغسالات بموديلات كتير، وبنحدد القطعة من كود الموديل لأن الشكل الخارجي بيتكرر.",
  },
  {
    name: "بيكو",
    line: "غسالات وثلاجات، وأكتر القطع طلبًا المكثف والثرموستات ومروحة التبريد.",
  },
  {
    name: "فريش",
    line: "غسالات فوق أوتوماتيك بانتشار كبير في الزقازيق، والطلب على السير والكلتش والتايمر.",
  },
  {
    name: "كريازي",
    line: "ثلاجات وبوتاجازات، وبنحدد القطعة بكود الجهاز لأن موديلات كتير بتتشابه من بره.",
  },
];

const parts = [
  {
    name: "سير الغسالة",
    line: "بيتغير لما يقطع أو يتهري أو يعمل صفير مع ضعف عصر. بنحدده بطول السير ومقاسه وموديل الجهاز.",
  },
  {
    name: "طلمبة الطرد",
    line: "مسؤولة عن صرف المياه. أعراضها مياه واقفة في الحلة أو عدم إكمال دورة العصر.",
  },
  {
    name: "مكثف (كابستور)",
    line: "بيدي دفعة البداية للموتور. العلامة المميزة: صوت همهمة من غير دوران.",
  },
  {
    name: "بوردة / كارت",
    line: "بتحكم البرامج والحساسات. مينفعش تتغير بالتخمين، لازم فحص الأول لأن أعراضها بتتشابه مع قطع أرخص.",
  },
  {
    name: "ثرموستات",
    line: "بينظّم درجة الحرارة في الثلاجة. تلفه بيظهر كتجميد زيادة أو تشغيل مستمر أو عدم وصول للدرجة.",
  },
  {
    name: "تايمر",
    line: "بينظّم مراحل الدورة في الغسالات القديمة. تلفه بيخلي الدورة تقف في نفس النقطة كل مرة.",
  },
];

const steps = [
  {
    title: "الماركة",
    body: "قول لنا الماركة بالظبط: توشيبا، LG، سامسونج، بيكو، فريش، كريازي. الماركة بتحدد عائلة القطع المتوافقة.",
  },
  {
    title: "الموديل",
    body: "الموديل مكتوب على ملصق في ضهر الجهاز أو جوه باب الغسالة أو على جنب الثلاجة. صوّر الملصق بدل ما تنقل الأرقام، لأن رقم واحد غلط بيغيّر القطعة.",
  },
  {
    title: "صورة القطعة القديمة",
    body: "لو القطعة اتفكت في فحص سابق، صوّرها من أكتر من ناحية. الصورة بتوضح الشكل والوصلات وبتوفر دور كامل على القطعة الصح.",
  },
];

const faqs = [
  {
    q: "القطع بتيجي بضمان؟",
    a: "الضمان بيختلف حسب نوع القطعة والماركة، وبنقولك تفاصيله قبل ما تطلب. مش بنوعد بضمان مكتوب قبل ما نعرف القطعة نفسها.",
  },
  {
    q: "بتركبوا القطعة ولا بتبيعوها بس؟",
    a: "بنركبها بفني. التركيب مش رفاهية في قطع الغسالات والثلاجات، لأن تركيب غلط بيبوّظ القطعة الجديدة ويطلع عطل تاني.",
  },
  {
    q: "مدة التوريد قد إيه؟",
    a: "المدة بتختلف حسب توفر القطعة والماركة، ومفيش رقم ثابت لكل الحالات. بعد ما نحدد القطعة بنقولك المدة المتوقعة قبل ما تدفع أي حاجة.",
  },
  {
    q: "بتوصلوا بره الزقازيق؟",
    a: "بنشتغل في الزقازيق والشرقية. لو مكانك خارج النطاق قول لنا المنطقة، وبنقولك بصراحة لو ينفع نوصلك ولا لأ.",
  },
  {
    q: "لو القطعة مش متوفرة؟",
    a: "بنقولك على طول إنها مش متوفرة، وبنشرح البدائل: قطعة متوافقة بمواصفاتها، أو انتظار التوريد. مش بنبيع قطعة مش متأكدين إنها تنفع لجهازك.",
  },
  {
    q: "أقدر أركب القطعة بنفسي؟",
    a: "القطع الميكانيكية زي السير ليها خطوات واضحة، لكن أي شغل جوه مسار الكهرباء أو الكارت محتاج فني. فصل الكهربا قبل أي فك شرط أساسي دايمًا.",
  },
];

export default function SparePartsPage() {
  const crumbs = [
    { label: "قطع غيار الأجهزة المنزلية", href: "/spare-parts" },
  ];
  const pageSchema = webpageSchema({
    title: "قطع غيار الأجهزة المنزلية في الزقازيق والشرقية",
    description:
      "قطع غيار الغسالات والثلاجات والبوتاجازات في الزقازيق والشرقية، تحديد القطعة بالماركة والموديل، وتركيب بفنيين.",
    path: "/spare-parts",
  });

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={pageSchema} />
      <JsonLd data={faqSchema(faqs)} />

      <PageHeader
        eyebrow="قطع غيار"
        title="قطع غيار الأجهزة المنزلية في الزقازيق والشرقية"
        description="سير وطلمبات ومكثفات وبوردات وثرموستات وتايمرات للغسالات والثلاجات والبوتاجازات، بنحدد القطعة بالماركة والموديل والتركيب بفني."
        crumbs={crumbs}
      />

      <section className="py-12 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-5 text-base leading-8 text-[#263746]">
            <p>
              لما جهاز منزلي بيبوظ، المشكلة الحقيقية مش دايمًا إن القطعة مش موجودة،
              لكن إن حد بيشتري القطعة الغلط. السير بيتشبه بالسير، والثرموستات بيتشبه
              بالثرموستات، والفرق بين موديل وموديل ممكن يكون في سنتيمتر أو في وصلة.
              عشان كده أول خطوة عندنا مش البيع، هي تحديد القطعة الصح.
            </p>
            <p>
              بنوفّر قطع غيار للغسالات والثلاجات والبوتاجازات في الزقازيق والشرقية،
              وبنركبها بفني. التركيب جزء من الشغل مش خدمة زيادة، لأن تركيب قطعة صح
              بطريقة غلط بيرجّع العطل تاني، وأحيانًا بيضر قطعة تانية معاها.
            </p>
            <p>
              ولو مش متأكد إن الجهاز محتاج قطعة أصلًا، قول لنا العَرَض الأول. كتير من
              الحالات بتتحل بتنضيف أو تظبيط أو تغيير إعداد، ومش محتاجة قطعة جديدة.
              الفحص بيوفر عليك فلوس قبل ما تصرف على قطعة مش محتاجها.
            </p>
          </div>

          <aside className="rounded-2xl border border-zinc-200 bg-white p-6">
            <h2 className="text-lg font-black text-[#102B40]">ابعت واحنا نحدد</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-600">
              صوّر ملصق الموديل في ضهر الجهاز، وابعت صورة العَرَض لو تقدر. بنرد
              عليك بالقطعة المطلوبة وهل هي متوفرة.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-turquoise mt-5 w-full justify-center px-5 py-3 font-bold"
            >
              <WhatsAppIcon className="h-4 w-4" />
              كلمنا على واتساب
            </a>
            <a
              href={`tel:${site.phoneHref}`}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-zinc-300 px-5 py-3 text-sm font-bold text-[#102B40]"
            >
              <PhoneIcon className="h-4 w-4" />
              <span dir="ltr">{displayPhone}</span>
            </a>
            <p className="mt-4 text-xs leading-6 text-zinc-500">
              التكلفة بتتحدد بعد ما نعرف القطعة بالظبط، وقبل بدء أي عمل.
            </p>
          </aside>
        </div>
      </section>

      <section className="bg-zinc-50 py-12 sm:py-16">
        <div className="shell">
          <h2 className="text-2xl font-black text-[#102B40]">
            الماركات اللي بنوفّر لها قطع غيار
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-600">
            القطع بتختلف من ماركة لماركة، وحتى جوه نفس الماركة بتختلف من موديل لموديل.
            دي الماركات اللي بنشتغل عليها أكتر في الزقازيق والشرقية:
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand) => (
              <div
                key={brand.name}
                className="rounded-2xl border border-zinc-200 bg-white p-5"
              >
                <h3 className="text-base font-black text-[#102B40]">{brand.name}</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-600">{brand.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="shell">
          <h2 className="text-2xl font-black text-[#102B40]">أنواع القطع</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-600">
            دي القطع الأكثر طلبًا، ومعاها العَرَض اللي بيوصل الناس لها. العَرَض لوحده
            مش تشخيص، لكنه بيسرّع التحديد.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {parts.map((part) => (
              <div
                key={part.name}
                className="rounded-2xl border border-zinc-200 bg-white p-5"
              >
                <h3 className="text-base font-black text-[#102B40]">{part.name}</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-600">{part.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-12 sm:py-16">
        <div className="shell">
          <h2 className="text-2xl font-black text-[#102B40]">
            إزاي تحدد القطعة الصح
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-600">
            تلات حاجات بس بتوفر علينا كلنا وقت: الماركة، الموديل، وصورة القطعة أو
            العَرَض. لو بعتت التلاتة مع بعض، الرد بيبقى محدد من أول مرة.
          </p>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {steps.map((step, idx) => (
              <div
                key={step.title}
                className="rounded-2xl border border-zinc-200 bg-white p-5"
              >
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-50 text-sm font-black text-[#087F9B]">
                  {idx + 1}
                </span>
                <h3 className="mt-3 text-base font-black text-[#102B40]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-zinc-600">{step.body}</p>
              </div>
            ))}
          </div>
          <ul className="mt-8 space-y-3">
            {[
              "بنرد بالقطعة المطلوبة وهل هي متوفرة قبل أي التزام.",
              "بنقولك لو العَرَض مش محتاج قطعة، وده بيحصل كتير.",
              "التركيب بفني، ومش بنسلّم قطعة لمسار كهرباء أو كارت للعميل يركبها بنفسه.",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-7 text-[#263746]">
                <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-[#087F9B]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="shell max-w-3xl">
          <h2 className="text-2xl font-black text-[#102B40]">أسئلة شائعة</h2>
          <div className="mt-6">
            <FaqAccordion faqs={faqs} />
          </div>
          <p className="mt-8 text-sm leading-7 text-zinc-600">
            ولو جهازك محتاج صيانة مش قطعة، الخدمات المتاحة كلها موجودة في{" "}
            <Link prefetch={false} href="/services" className="font-bold text-[#087F9B]">
              صفحة الخدمات
            </Link>{" "}
            أو في{" "}
            <Link prefetch={false} href="/areas/zagazig" className="font-bold text-[#087F9B]">
              صفحة الزقازيق
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
