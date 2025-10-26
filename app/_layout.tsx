import useLanguage from "@/context/LanguageContext";
import "@/global.css";
import AntDesign from "@expo/vector-icons/AntDesign";
import EvilIcons from '@expo/vector-icons/EvilIcons';
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { StyleSheet } from "react-native";
import Toast from "react-native-toast-message";

export default function RootLayout() {
  const {language, i18n, toggleLanguage ,refreshKey} = useLanguage();
  console.log(language);
  

  return (
    <React.Fragment>
      <StatusBar style="dark" />

      {/* Language Switch Button */}
      {/* <View style={styles.languageSwitch}>
        <TouchableOpacity onPress={toggleLanguage} style={styles.switchBtn}>
          <Text style={styles.switchText}>{i18n.t("switch")}</Text>
        </TouchableOpacity>
      </View> */}

      <Tabs
        // key={refreshKey}
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: true,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: "#007AFF",
          tabBarInactiveTintColor: "gray",
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: i18n.t("home"),
            tabBarIcon: ({ color }) => (
              <AntDesign name="home" size={26} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="doctor"
          options={{
            title: i18n.t("doctor"),
            tabBarIcon: ({ color }) => (
              <FontAwesome6 name="user-doctor" size={26} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="prescription"
          options={{
            title: i18n.t("prescriptions"),
            tabBarIcon: ({ color }) => (
              <AntDesign name="medicine-box" size={26} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="check/[id]"
          options={{ href: null }}
        />
        <Tabs.Screen 
          name="profile"
          options={{
            title:i18n.t("profile"),
            tabBarIcon: ({ color }) => (
              <EvilIcons name="user" size={34} color={color} />
            )
          }}
        />
      </Tabs>

      <Toast />
    </React.Fragment>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    elevation: 5,
    backgroundColor: "white",
    borderRadius: 20,
    height: 65,
    paddingBottom: 10,
    paddingTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },
  languageSwitch: {
    position: "absolute",
    top: 50,
    right: 20,
    zIndex: 100,
  },
  switchBtn: {
    backgroundColor: "#007AFF",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  switchText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
});
