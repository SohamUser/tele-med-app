import { Ionicons } from "@expo/vector-icons";
import * as Linking from "expo-linking";
import { getLocales } from "expo-localization";
import { I18n } from "i18n-js";
import React, { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Button, Text, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";

export default function Profile() {
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [appointment, setAppointment] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  // Translation object
  const translation = {
    en: { startVideoCall: "Start video call" },
    pa: { startVideoCall: "ਵੀਡੀਓ ਕਾਲ ਸ਼ੁਰੂ ਕਰੋ" },
  };

  // Language state and refresh key
  const [language, setLanguage] = useState(getLocales()[0].languageCode || "en");
  const [refreshKey, setRefreshKey] = useState(0); // force re-render

  const i18n = new I18n(translation);
  i18n.locale = language;
  i18n.enableFallback = true;

  // Toggle language and trigger refresh
  const toggleLanguage = useCallback(() => {
    setLanguage(prev => (prev === "en" ? "pa" : "en"));
    setRefreshKey(prev => prev + 1); // increments key to force re-render
  }, []);

  useEffect(() => {
    const fetchAppointment = async () => {
      try {
        const res = await fetch(
          "https://med-backend-9iqa.onrender.com/api/p/68c5258f89c8c4f6f929e304/appointment"
        );
        if (!res.ok) throw new Error("Failed to fetch appointment");
        const data = await res.json();
        setAppointment(data);

        // Show toast if patient is next in queue
        if (data.ongoing && data.doctor.patientsInQueue === 1) {
          Toast.show({
            type: "success",
            text1: "You're next!",
            text2: `Dr. ${data.doctor.name} will see you shortly.`,
            position: "top",
            visibilityTime: 4000,
            topOffset: 60,
          });
        }
        if (data.ongoing && data.doctor.patientsInQueue === 2) {
          Toast.show({
            type: "success",
            text1: "You're very close!",
            text2: `Dr. ${data.doctor.name} will see you shortly.`,
            position: "top",
            visibilityTime: 4000,
            topOffset: 60,
          });
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointment();
  }, []);

  return (
    <View key={refreshKey} className="flex-1 bg-gray-50 px-4 pt-12 pb-20">
      {/* Language Toggle Button */}
      <View style={{ position: "absolute", top: 50, right: 20, zIndex: 100 }}>
        <TouchableOpacity
          onPress={toggleLanguage}
          style={{ backgroundColor: "#007AFF", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 }}
        >
          <Text style={{ color: "white", fontWeight: "600" }}>
            {language === "en" ? "ਪੰਜਾਬੀ" : "English"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Username */}
      <Text className="text-2xl font-semibold text-gray-900 mb-6">Rohit Sharma</Text>

      {/* Appointment Card */}
      <View className="bg-white rounded-xl shadow-md p-4">
        <TouchableOpacity
          className="flex-row justify-between items-center"
          onPress={() => setExpanded(prev => !prev)}
        >
          <Text className="text-lg font-semibold text-gray-800">Ongoing Appointment</Text>
          <Ionicons
            name={expanded ? "chevron-up" : "chevron-down"}
            size={22}
            color="#555"
          />
        </TouchableOpacity>

        {expanded && (
          <View className="mt-3 border-t border-gray-200 pt-3">
            {loading ? (
              <ActivityIndicator size="small" color="#3B82F6" />
            ) : error ? (
              <Text className="text-red-500 text-sm">{error}</Text>
            ) : appointment && appointment.ongoing ? (
              <>
                <Text className="text-base text-gray-700 mb-1">
                  <Text className="font-medium text-gray-900">Doctor: </Text>
                  {appointment.doctor.name}
                </Text>
                <Text className="text-base text-gray-700 mb-1">
                  <Text className="font-medium text-gray-900">Specialization: </Text>
                  {appointment.doctor.specialization}
                </Text>
                <Text className="text-base text-gray-700 mb-3">
                  <Text className="font-medium text-gray-900">Patients in Queue: </Text>
                  {appointment.doctor.patientsInQueue}
                </Text>

                {/* Start Video Call Button */}
                <Button
                  title={i18n.t("startVideoCall")}
                  onPress={() => Linking.openURL("https://telemed-video.vercel.app/meeting/68c5258f89c8c4f6f929e304")}
                />
              </>
            ) : (
              <Text className="text-gray-500 text-base">No ongoing appointment.</Text>
            )}
          </View>
        )}
      </View>
    </View>
  );
}
