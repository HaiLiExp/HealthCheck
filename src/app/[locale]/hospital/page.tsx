import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";

type Props = {
  params: { locale: string };
};

const equipmentIcons = [
  // Low-dose spiral CT
  <svg key="ct" className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" strokeWidth={1.5}/><path strokeLinecap="round" strokeWidth={1.5} d="M12 3v18M3 12h18"/></svg>,
  // HD endoscopy
  <svg key="endo" className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>,
  // Tumor marker testing
  <svg key="tumor" className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>,
  // Ultrasound
  <svg key="ultra" className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>,
  // X-ray
  <svg key="xray" className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" strokeWidth={1.5}/><path strokeLinecap="round" strokeWidth={1.5} d="M12 7v10M8 9l4 3 4-3M8 15l4-3 4 3"/></svg>,
  // MR
  <svg key="mr" className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4h16v16H4zM8 8h8v8H8z"/><path strokeLinecap="round" strokeWidth={1.5} d="M4 12h4M16 12h4M12 4v4M12 16v4"/></svg>,
];

const hospitalImages = Array.from({ length: 11 }, (_, i) => `/content/hospital/hospital${i + 1}.png`);

export default function HospitalPage({ params }: Props) {
  const { locale } = params;
  setRequestLocale(locale);

  const t = useTranslations("hospital_page");

  const equipment = [
    { name: t("facilities.items.ct"), icon: equipmentIcons[0] },
    { name: t("facilities.items.endoscopy"), icon: equipmentIcons[1] },
    { name: t("facilities.items.tumor_markers"), icon: equipmentIcons[2] },
    { name: t("facilities.items.ultrasound"), icon: equipmentIcons[3] },
    { name: t("facilities.items.xray"), icon: equipmentIcons[4] },
    { name: t("facilities.items.mr"), icon: equipmentIcons[5] },
  ];

  const services = [
    { title: t("services.items.personal.title"), desc: t("services.items.personal.desc") },
    { title: t("services.items.group.title"), desc: t("services.items.group.desc") },
    { title: t("services.items.entry.title"), desc: t("services.items.entry.desc") },
    { title: t("services.items.chronic.title"), desc: t("services.items.chronic.desc") },
    { title: t("services.items.referral.title"), desc: t("services.items.referral.desc") },
    { title: t("services.items.followup.title"), desc: t("services.items.followup.desc") },
  ];

  const serviceIcons = [
    <svg key="personal" className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>,
    <svg key="group" className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
    <svg key="entry" className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>,
    <svg key="chronic" className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>,
    <svg key="referral" className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>,
    <svg key="followup" className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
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

      {/* Overview Section */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
            {t("overview.title")}
          </h2>
          <div className="w-16 h-1 bg-teal-600 mx-auto mb-12 rounded-full" />

          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-gray-600 leading-relaxed text-lg">
              {t("overview.philosophy")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Tianhe Campus */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-teal-50 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">{t("overview.tianhe.name")}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{t("overview.tianhe.details")}</p>
            </div>

            {/* Luogang Campus */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-teal-50 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">{t("overview.luogang.name")}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{t("overview.luogang.details")}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16">
            <div className="text-center">
              <div className="text-4xl font-bold text-teal-700">2,300</div>
              <div className="text-sm text-gray-500 mt-1">{t("overview.stats.area")}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-teal-700">2</div>
              <div className="text-sm text-gray-500 mt-1">{t("overview.stats.campuses")}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-teal-700">6+</div>
              <div className="text-sm text-gray-500 mt-1">{t("overview.stats.specialties")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities & Equipment */}
      <section className="py-20 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
            {t("facilities.title")}
          </h2>
          <div className="w-16 h-1 bg-teal-600 mx-auto mb-6 rounded-full" />
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            {t("facilities.subtitle")}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {equipment.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-teal-200 transition-all text-center"
              >
                <div className="w-14 h-14 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-3">
                  {item.icon}
                </div>
                <p className="text-sm font-medium text-gray-700">{item.name}</p>
              </div>
            ))}
          </div>

          {/* Additional capabilities */}
          <div className="mt-12 bg-white rounded-xl p-6 sm:p-8 shadow-sm border border-gray-100 max-w-4xl mx-auto">
            <h3 className="font-semibold text-gray-900 text-lg mb-4">{t("facilities.departments_title")}</h3>
            <p className="text-gray-600 leading-relaxed text-sm">{t("facilities.departments_desc")}</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
            {t("services.title")}
          </h2>
          <div className="w-16 h-1 bg-teal-600 mx-auto mb-12 rounded-full" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-teal-50 rounded-lg flex items-center justify-center mb-4">
                  {serviceIcons[i]}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Honors */}
      <section className="py-16 sm:py-20 bg-teal-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            {t("honors.title")}
          </h2>
          <div className="w-16 h-1 bg-teal-600 mx-auto mb-8 rounded-full" />
          <div className="space-y-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="bg-white rounded-lg px-6 py-3 inline-block mx-2 shadow-sm border border-teal-100">
                <span className="text-sm font-medium text-teal-800">{t(`honors.items.${i}`)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
            {t("gallery.title")}
          </h2>
          <div className="w-16 h-1 bg-teal-600 mx-auto mb-12 rounded-full" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {hospitalImages.map((src, i) => (
              <div
                key={i}
                className="relative aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={src}
                  alt={`${t("gallery.image_alt")} ${i + 1}`}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Location */}
      <section className="py-20 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-4">
            {t("contact.title")}
          </h2>
          <div className="w-16 h-1 bg-teal-600 mx-auto mb-12 rounded-full" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Address & Phone */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-3">{t("contact.address_label")}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{t("contact.address")}</p>
              <p className="text-sm text-gray-600 mt-2">
                <span className="font-medium">{t("contact.phone_label")}:</span> {t("contact.phone")}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                <span className="font-medium">{t("contact.email_label")}:</span> {t("contact.email")}
              </p>
            </div>

            {/* Business Hours */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-3">{t("contact.hours_label")}</h3>
              <p className="text-sm text-gray-600">{t("contact.hours_days")}</p>
              <p className="text-sm text-gray-600 mt-1">{t("contact.hours_am")}</p>
              <p className="text-sm text-gray-600 mt-1">{t("contact.hours_pm")}</p>
            </div>

            {/* Transit */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-3">{t("contact.transit_label")}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                <span className="font-medium">{t("contact.metro_label")}:</span> {t("contact.metro")}
              </p>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                <span className="font-medium">{t("contact.bus_label")}:</span> {t("contact.bus")}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
