import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";

type Props = {
  params: { locale: string };
};

export default function HomePage({ params }: Props) {
  const { locale } = params;
  setRequestLocale(locale);

  const t = useTranslations();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 font-[family-name:var(--font-geist-sans)]">
      <h1 className="text-4xl font-bold mb-4">{t("site.title")}</h1>
      <p className="text-lg text-gray-600 mb-8">{t("site.description")}</p>
      <nav className="flex gap-6">
        <span className="text-blue-600 hover:underline">{t("nav.home")}</span>
        <span className="text-blue-600 hover:underline">
          {t("nav.hospital")}
        </span>
        <span className="text-blue-600 hover:underline">
          {t("nav.experts")}
        </span>
        <span className="text-blue-600 hover:underline">
          {t("nav.services")}
        </span>
      </nav>
    </main>
  );
}
