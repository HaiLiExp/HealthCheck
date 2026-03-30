import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import Link from "next/link";

type Props = {
  params: { locale: string };
};

const categoryIcons = {
  cancer: (
    <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
  ),
  ultrasound: (
    <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  cardiovascular: (
    <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  respiratory: (
    <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
  ),
};

const categorySlugs = [
  { key: "cancer", slug: "cancer-screening" },
  { key: "ultrasound", slug: "organ-ultrasound" },
  { key: "cardiovascular", slug: "cardiovascular-metabolic" },
  { key: "respiratory", slug: "respiratory-screening" },
] as const;

const processIcons = [
  <svg key="s1" className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
  <svg key="s2" className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" /></svg>,
  <svg key="s3" className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>,
  <svg key="s4" className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>,
  <svg key="s5" className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
];

export default function ServicesPage({ params }: Props) {
  const { locale } = params;
  setRequestLocale(locale);

  const t = useTranslations("services_page");

  const steps = [
    { title: t("process.step1.title"), desc: t("process.step1.desc") },
    { title: t("process.step2.title"), desc: t("process.step2.desc") },
    { title: t("process.step3.title"), desc: t("process.step3.desc") },
    { title: t("process.step4.title"), desc: t("process.step4.desc") },
    { title: t("process.step5.title"), desc: t("process.step5.desc") },
  ];

  return (
    <main className="font-[family-name:var(--font-geist-sans)]">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-teal-800 via-teal-700 to-teal-900 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyem0wLTRWMjhIMjR2Mmgxel0iLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              {t("hero.title")}
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-teal-100 leading-relaxed max-w-2xl">
              {t("hero.tagline")}
            </p>
          </div>
        </div>
      </section>

      {/* Why Health Screening */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
            {t("why.title")}
          </h2>
          <p className="text-center text-gray-500 mb-2">{t("why.subtitle")}</p>
          <div className="w-16 h-1 bg-teal-600 mx-auto mb-12 rounded-full" />

          {/* Top causes of death */}
          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-gray-600 mb-6 text-center">{t("why.stat_intro")}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { num: "#1", label: t("why.cause1"), color: "border-red-200 bg-red-50" },
                { num: "#2", label: t("why.cause2"), color: "border-orange-200 bg-orange-50" },
                { num: "#3", label: t("why.cause3"), color: "border-yellow-200 bg-yellow-50" },
              ].map((cause) => (
                <div key={cause.num} className={`rounded-xl p-5 border ${cause.color} text-center`}>
                  <div className="text-2xl font-bold text-gray-800 mb-1">{cause.num}</div>
                  <div className="text-sm font-medium text-gray-700">{cause.label}</div>
                </div>
              ))}
            </div>
            <p className="text-gray-600 leading-relaxed text-center text-sm">{t("why.stat_detail")}</p>
          </div>

          {/* Value cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-teal-50 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">{t("why.value_title")}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{t("why.value_desc")}</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-teal-50 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">{t("why.behavior_title")}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{t("why.behavior_desc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-20 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
            {t("categories.title")}
          </h2>
          <div className="w-16 h-1 bg-teal-600 mx-auto mb-4 rounded-full" />
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            {t("categories.subtitle")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {categorySlugs.map(({ key, slug }) => (
              <Link
                key={key}
                href={`/${locale}/services/${slug}`}
                className="group bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-teal-200 transition-all"
              >
                <div className="w-14 h-14 bg-teal-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-teal-100 transition-colors">
                  {categoryIcons[key]}
                </div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">
                  {t(`categories.${key}.title`)}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">
                  {t(`categories.${key}.desc`)}
                </p>
                <span className="text-sm font-medium text-teal-600 group-hover:text-teal-700 inline-flex items-center gap-1">
                  {t(`categories.${key}.link`)}
                  <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Screening Process */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
            {t("process.title")}
          </h2>
          <div className="w-16 h-1 bg-teal-600 mx-auto mb-4 rounded-full" />
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
            {t("process.subtitle")}
          </p>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical line connector (desktop) */}
            <div className="hidden md:block absolute left-8 top-8 bottom-8 w-0.5 bg-teal-200" />

            <div className="space-y-8 md:space-y-0 md:grid md:grid-cols-1 md:gap-0">
              {steps.map((step, i) => (
                <div key={i} className="relative flex items-start gap-6 md:py-6">
                  {/* Step number circle */}
                  <div className="relative z-10 shrink-0 w-16 h-16 rounded-full bg-teal-600 flex items-center justify-center shadow-lg">
                    {processIcons[i]}
                  </div>
                  {/* Step content */}
                  <div className="pt-2">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-semibold text-gray-900 text-lg">{step.title}</h3>
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-teal-700 to-teal-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t("cta.title")}</h2>
          <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">{t("cta.desc")}</p>
          <Link
            href={`/${locale}/hospital`}
            className="inline-flex items-center gap-2 bg-white text-teal-700 px-8 py-3 rounded-lg font-semibold hover:bg-teal-50 transition-colors shadow-lg"
          >
            {t("cta.button")}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
