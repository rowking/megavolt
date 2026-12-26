const services = [
  ["موافقات ديوا", "إعداد المخططات الكهربائية وجداول الأحمال والتقديم لدى هيئة كهرباء ومياه دبي والمتابعة حتى الموافقة والفحص."],
  ["عدّادات جديدة ومنفصلة", "عدّاد ديوا منفصل لكل مستأجر أو وحدة، مع لوحات التوزيع والتمديدات اللازمة."],
  ["زيادة الحمل الكهربائي", "رفع قدرة التغذية للفلل والمحلات والمستودعات عند توسّع النشاط أو إضافة معدات جديدة."],
  ["موافقات التجهيز الداخلي", "تنسيق موافقات بلدية دبي والدفاع المدني وديوا والمالك للمحلات والمكاتب والمطاعم."],
  ["الدفاع المدني وبلدية دبي وRTA", "موافقات أنظمة الحريق وشهادات عدم الممانعة وتصاريح اللوحات الإعلانية."],
  ["شواحن المركبات الكهربائية", "موافقة ديوا وتركيب شواحن السيارات الكهربائية للفلل والمباني ومواقف العمل."],
];

const faqs = [
  ["كيف أحصل على موافقة ديوا في دبي؟", "يُقدَّم الطلب إلى ديوا مع المخططات الكهربائية وجداول الأحمال وخطاب عدم ممانعة المالك عند الحاجة. نتولى الإعداد والتقديم والمتابعة حتى الفحص والتشغيل."],
  ["هل تركّبون عدّاداً منفصلاً للمستأجرين؟", "نعم، نرتب موافقة ديوا وتركيب عدّادات جديدة أو منفصلة للمحلات والمستودعات والوحدات السكنية."],
  ["كم تستغرق زيادة الحمل؟", "عادة من أسبوعين إلى أربعة أسابيع بحسب مقدار الحمل وتغيير اللوحات وجاهزية الموقع."],
];

export default function Arabic() {
  return (
    <div dir="rtl" lang="ar" className="bg-white text-slate-800">
      <section className="bg-slate-900 text-white py-20 px-5 text-center">
        <p className="text-amber-400 font-semibold mb-4">مقاول كهرباء مسجّل لدى ديوا منذ <bdi dir="ltr" className="ltr-num">2020</bdi></p>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-snug max-w-3xl mx-auto mb-5">
          مقاول كهرباء معتمد من ديوا في دبي
        </h1>
        <p className="text-slate-300 max-w-2xl mx-auto mb-8 leading-8">
          موافقات ديوا وRTA والدفاع المدني وبلدية دبي، عدّادات جديدة ومنفصلة، زيادة أحمال،
          لوحات توزيع وشواحن مركبات كهربائية — من المخططات حتى الفحص والتشغيل.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="https://wa.me/971565966254" className="bg-green-500 text-white font-bold px-8 py-3.5 rounded-full">
            تواصل عبر واتساب
          </a>
          <a href="/contact" className="bg-amber-500 text-slate-900 font-bold px-8 py-3.5 rounded-full">
            اطلب عرض سعر مجاني
          </a>
          <a href="tel:+971565966254" className="border border-amber-400 text-amber-400 font-bold px-8 py-3.5 rounded-full">
            <bdi dir="ltr" className="ltr-num">+971 56 596 6254</bdi>
          </a>
        </div>
      </section>

      <section className="py-16 px-5 max-w-6xl mx-auto">
        <h2 className="text-3xl font-extrabold text-center mb-10">خدماتنا</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(([title, desc]) => (
            <article key={title} className="border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-lg mb-2">{title}</h3>
              <p className="text-slate-600 leading-7">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-16 px-5 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-extrabold text-center mb-10">الأسئلة الشائعة</h2>
          {faqs.map(([q, a]) => (
            <details key={q} className="bg-white border border-slate-200 rounded-xl p-5 mb-3">
              <summary className="font-bold cursor-pointer">{q}</summary>
              <p className="text-slate-600 leading-8 mt-3">{a}</p>
            </details>
          ))}
          <p className="text-center mt-10 leading-8">
            المكتب الرئيسي: <bdi dir="ltr" className="ltr-num">12</bdi> شارع <bdi dir="ltr" className="ltr-num">22A</bdi>، الخبيصي، ديرة، دبي · الفرع: المدينة العالمية، دبي
            <br />
            نعمل على مدار الساعة —{" "}
            <a className="text-amber-600 font-bold" href="https://www.uaeapprovalhub.com/ar/">
              صفحة الموافقات بالعربية
            </a>
          </p>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: "ar",
            mainEntity: faqs.map(([q, a]) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          }),
        }}
      />
    </div>
  );
}
