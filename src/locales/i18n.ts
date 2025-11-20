import { initReactI18next } from "react-i18next";
import i18n from "i18next";

import ko from "./ko/translation.json";
import ja from "./ja/translation.json";

i18n.use(initReactI18next).init({
  resources: {
    ko: { translation: ko },
    ja: { translation: ja },
  },
  lng: "ko",
  fallbackLng: "ko",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
