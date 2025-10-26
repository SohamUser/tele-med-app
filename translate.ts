// src/config/i18n.ts
import { I18n } from "i18n-js";

export const i18n = new I18n({
  en: {
    welcome: "Hello",
    subtitle: "This is your starting point!",
    consult: "Consult",
    prescriptions: "Prescriptions",
    doctor: "Doctor",
    home: "Home",
  },
  pa: {
    welcome: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ",
    subtitle: "ਇਹ ਤੁਹਾਡੀ ਸ਼ੁਰੂਆਤ ਹੈ!",
    consult: "ਸਲਾਹ ਕਰੋ",
    prescriptions: "ਨੁਸਖ਼ੇ",
    doctor: "ਡਾਕਟਰ",
    home: "ਘਰ",
  },
});

// default locale
i18n.locale = "en";
i18n.enableFallback = true;
