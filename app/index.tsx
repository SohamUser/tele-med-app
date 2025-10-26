import ChatBotButton from "@/components/ChatBotButton";
import EmergencyButton from "@/components/EmergencyButton";
import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import QuickActions from "@/components/QuickActions";
import useLanguage from "@/context/LanguageContext";
import React from "react";
import { ScrollView } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function DemoScreen() {
  const { language, toggleLanguage, i18n } = useLanguage();
  console.log(language);
  
  return (
    <SafeAreaProvider className="flex-1 bg-gray-50">
      <Header />
      <ScrollView>
        <HeroCarousel />
        <EmergencyButton />
        <QuickActions />
      </ScrollView>
      <ChatBotButton />
      {/* <BottomTabs /> */}
      {/* <Link href="/video-call"></Link> */}
    </SafeAreaProvider>
  );
}
