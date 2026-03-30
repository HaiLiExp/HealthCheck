import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3">
              {t("site.title")}
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              {t("site.description")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
              {t("footer.quickLinks")}
            </h4>
            <nav className="flex flex-col gap-2">
              <Link href="/" className="text-sm text-gray-400 hover:text-teal-400 transition-colors">
                {t("nav.home")}
              </Link>
              <Link href="/hospital" className="text-sm text-gray-400 hover:text-teal-400 transition-colors">
                {t("nav.hospital")}
              </Link>
              <Link href="/experts" className="text-sm text-gray-400 hover:text-teal-400 transition-colors">
                {t("nav.experts")}
              </Link>
              <Link href="/services" className="text-sm text-gray-400 hover:text-teal-400 transition-colors">
                {t("nav.services")}
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
              {t("footer.contact")}
            </h4>
            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <p>{t("footer.address")}</p>
              <p>{t("footer.phone")}</p>
              <p>{t("footer.email")}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-xs text-gray-500">
            {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
