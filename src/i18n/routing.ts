import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "cn", "fr", "de"],
  defaultLocale: "en",
});
