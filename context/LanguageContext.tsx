import { getLocales } from "expo-localization";
import { I18n } from "i18n-js";
import { useCallback, useState } from "react";

const translations = {
  en: {
    home: "Home",
    doctor: "Doctor",
    prescriptions: "Prescriptions",
    switch: "Punjabi",
    patientInQueue: "Patient in queue",
    consult: "Consult",
    checkStore: "Check the nearest store",
    startVideoCall: "Start video call",
    profile: "profile",
  },
  pa: {
    home: "ਘਰ",
    doctor: "ਡਾਕਟਰ",
    prescriptions: "ਨੁਸਖ਼ੇ",
    switch: "ਬਦਲੋ",
    patientInQueue: "ਕਤਾਰ ਵਿੱਚ ਮਰੀਜ਼",
    consult: "ਸਲਾਹ",
    checkStore: "ਨਜ਼ਦੀਕੀ ਸਟੋਰ ਦੀ ਜਾਂਚ ਕਰੋ।",
    startVideoCall: "ਵੀਡੀਓ ਕਾਲ ਸ਼ੁਰੂ ਕਰੋ",
    profile: "ਪ੍ਰੋਫਾਈਲ",
  },
};

export default function useLanguage() {
  const [language, setLanguage] = useState(getLocales()[0].languageCode || "en");
  const [refreshKey, setRefreshKey] = useState(0); // force update key

  const i18n = new I18n(translations);
  i18n.locale = language;
  i18n.enableFallback = true;

  const toggleLanguage = useCallback(() => {
    setLanguage(prev => (prev === "en" ? "pa" : "en"));
    setRefreshKey(prev => prev + 1); // increment key to trigger re-render
  }, []);

  return { language, toggleLanguage, i18n, refreshKey };
}
