import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";

type Props = {
  params: { locale: string };
};

export default function ExpertsPage({ params }: Props) {
  const { locale } = params;
  setRequestLocale(locale);

  const t = useTranslations("experts_page");

  const expert1Qualifications = [
    t("expert1.qualifications.q1"),
    t("expert1.qualifications.q2"),
    t("expert1.qualifications.q3"),
    t("expert1.qualifications.q4"),
  ];

  const expert1Research = [
    t("expert1.research.r1"),
    t("expert1.research.r2"),
    t("expert1.research.r3"),
  ];

  const expert2Qualifications = [
    t("expert2.qualifications.q1"),
    t("expert2.qualifications.q2"),
    t("expert2.qualifications.q3"),
  ];

  const expert2Expertise = [
    t("expert2.expertise.e1"),
    t("expert2.expertise.e2"),
    t("expert2.expertise.e3"),
    t("expert2.expertise.e4"),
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

      {/* Expert 1 - Dr. Li Xing */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
              {/* Photo */}
              <div className="lg:col-span-1 bg-gradient-to-b from-teal-50 to-white p-8 flex flex-col items-center justify-start">
                <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-white shadow-lg mb-6">
                  <img
                    src="/content/expert/expert1.png"
                    alt={t("expert1.name")}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 text-center">
                  {t("expert1.name")}
                </h3>
                <p className="text-teal-700 font-medium mt-1 text-center">
                  {t("expert1.title")}
                </p>
                <p className="text-sm text-gray-500 mt-1 text-center">
                  {t("expert1.role")}
                </p>

                {/* Stats */}
                <div className="mt-6 flex gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-teal-700">20+</div>
                    <div className="text-xs text-gray-500 mt-0.5">{t("expert1.stats.years")}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-teal-700">7</div>
                    <div className="text-xs text-gray-500 mt-0.5">{t("expert1.stats.publications")}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-teal-700">26</div>
                    <div className="text-xs text-gray-500 mt-0.5">H-index</div>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="lg:col-span-2 p-8 sm:p-10">
                {/* Bio */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    {t("labels.biography")}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">{t("expert1.bio")}</p>
                </div>

                {/* Qualifications */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                    {t("labels.qualifications")}
                  </h4>
                  <div className="space-y-2">
                    {expert1Qualifications.map((q, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" />
                        <span className="text-sm text-gray-600">{q}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Research */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                    {t("labels.research")}
                  </h4>
                  <div className="space-y-2">
                    {expert1Research.map((r, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" />
                        <span className="text-sm text-gray-600">{r}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Expertise areas */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    {t("labels.expertise")}
                  </h4>
                  <p className="text-sm text-gray-600">{t("expert1.expertise")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expert 2 - Lin Miaoxia */}
      <section className="py-20 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
              {/* Photo placeholder */}
              <div className="lg:col-span-1 bg-gradient-to-b from-teal-50 to-white p-8 flex flex-col items-center justify-start">
                <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-br from-teal-100 to-teal-200 border-4 border-white shadow-lg mb-6 flex items-center justify-center">
                  <svg className="w-24 h-24 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 text-center">
                  {t("expert2.name")}
                </h3>
                <p className="text-teal-700 font-medium mt-1 text-center">
                  {t("expert2.title")}
                </p>
                <p className="text-sm text-gray-500 mt-1 text-center">
                  {t("expert2.degree")}
                </p>

                {/* Stats */}
                <div className="mt-6 flex gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-teal-700">30</div>
                    <div className="text-xs text-gray-500 mt-0.5">{t("expert2.stats.years")}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-teal-700">20+</div>
                    <div className="text-xs text-gray-500 mt-0.5">{t("expert2.stats.papers")}</div>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="lg:col-span-2 p-8 sm:p-10">
                {/* Bio */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    {t("labels.biography")}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">{t("expert2.bio")}</p>
                </div>

                {/* Qualifications */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                    {t("labels.qualifications")}
                  </h4>
                  <div className="space-y-2">
                    {expert2Qualifications.map((q, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" />
                        <span className="text-sm text-gray-600">{q}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Areas of Expertise */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    {t("labels.expertise")}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {expert2Expertise.map((e, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" />
                        <span className="text-sm text-gray-600">{e}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Responsibilities */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    {t("labels.positions")}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{t("expert2.positions")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Introduction */}
      <section className="py-16 sm:py-20 bg-teal-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            {t("team.title")}
          </h2>
          <div className="w-16 h-1 bg-teal-600 mx-auto mb-8 rounded-full" />
          <p className="text-gray-600 leading-relaxed text-lg">
            {t("team.description")}
          </p>
        </div>
      </section>
    </main>
  );
}
