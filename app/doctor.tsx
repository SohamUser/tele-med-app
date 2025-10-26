import { getLocales } from "expo-localization";
import { StatusBar } from "expo-status-bar";
import { I18n } from "i18n-js";
import React, { useCallback, useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface DoctorType {
  _id: string;
  name: string;
  specialization: string;
  patientsInQueue: number;
}

const BACKEND_URL = "https://med-backend-9iqa.onrender.com/api/doctors";

// Translations
const translations = {
  en: {
    patientsInQueue: "Patients in Queue",
    consult: "Consult",
    success: "Consultation request sent!",
    error: "Something went wrong",
    failed: "Failed to send consultation request",
    english: "English",
    punjabi: "ਪੰਜਾਬੀ",
  },
  pa: {
    patientsInQueue: "ਕਤਾਰ ਵਿੱਚ ਮਰੀਜ਼",
    consult: "ਸਲਾਹ",
    success: "ਸਲਾਹ ਮੰਗ ਭੇਜ ਦਿੱਤੀ ਗਈ!",
    error: "ਕੁਝ ਗਲਤ ਹੋ ਗਿਆ",
    failed: "ਸਲਾਹ ਭੇਜਣ ਵਿੱਚ ਅਸਫਲ",
    english: "English",
    punjabi: "ਪੰਜਾਬੀ",
  },
};

const Doctor: React.FC = () => {
  const [doctors, setDoctors] = useState<DoctorType[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // Language state + refresh key
  const [language, setLanguage] = useState(getLocales()[0].languageCode || "en");
  const [refreshKey, setRefreshKey] = useState(0); // force re-render

  const i18n = new I18n(translations);
  i18n.locale = language;
  i18n.enableFallback = true;

  const toggleLanguage = useCallback(() => {
    setLanguage(prev => (prev === "en" ? "pa" : "en"));
    setRefreshKey(prev => prev + 1); // trigger full re-render
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await fetch(BACKEND_URL);
      const data: DoctorType[] = await response.json();
      setDoctors(data);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchDoctors();
    setRefreshing(false);
  };

  const handleConsult = async (doctorId: string) => {
    try {
      const patientId = "68c5258f89c8c4f6f929e304"; // Replace with logged-in patient ID

      const response = await fetch(
        `https://med-backend-9iqa.onrender.com/api/p/doctors/${doctorId}/consult`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ patientId }),
        }
      );

      const result = await response.json();
      if (response.ok) {
        Alert.alert("Success", i18n.t("success"));
      } else {
        Alert.alert("Error", result.message || i18n.t("error"));
      }
    } catch (error) {
      console.error("Consultation error:", error);
      Alert.alert("Error", i18n.t("failed"));
    }
  };

  const renderItem = ({ item }: { item: DoctorType }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.specialization}>{item.specialization}</Text>
      <Text style={styles.queue}>
        {i18n.t("patientsInQueue")}: {item.patientsInQueue}
      </Text>
      <TouchableOpacity style={styles.button} onPress={() => handleConsult(item._id)}>
        <Text style={styles.buttonText}>{i18n.t("consult")}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView key={refreshKey} style={styles.container}>
      <StatusBar style="dark" backgroundColor="#e6f0fa" />

      {/* Language Toggle Button */}
      <View style={{ position: "absolute", top: 50, right: 20, zIndex: 100 }}>
        <TouchableOpacity
          onPress={toggleLanguage}
          style={{ backgroundColor: "#007AFF", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 }}
        >
          <Text style={{ color: "white", fontWeight: "600" }}>
            {language === "en" ? i18n.t("punjabi") : i18n.t("english")}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={doctors}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#e6f0fa" },
  card: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  name: { fontSize: 20, fontWeight: "bold", color: "#1f3a93", marginBottom: 5 },
  specialization: { fontSize: 16, color: "#4a6fa5", marginBottom: 5 },
  queue: { fontSize: 14, color: "#6b7a8f", marginBottom: 10 },
  button: { backgroundColor: "#1f6f8b", paddingVertical: 12, borderRadius: 8, alignItems: "center" },
  buttonText: { color: "#ffffff", fontWeight: "600", fontSize: 16 },
});

export default Doctor;
