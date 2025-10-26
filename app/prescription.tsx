import { getLocales } from "expo-localization";
import { StatusBar } from "expo-status-bar";
import { I18n } from "i18n-js";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Doctor {
  _id: string;
  name: string;
  specialization: string;
}

interface Patient {
  _id: string;
  name: string;
  number: string;
  age: number;
}

interface Medicine {
  _id: string;
  name: string;
  dosage: string;
}

interface PrescriptionType {
  _id: string;
  doctor: Doctor;
  patient: Patient;
  medicines: Medicine[];
  createdAt: string;
}

interface Store {
  storeName: string;
  phone: string;
  address: string;
  available: { name: string; stock: number; price: number }[];
  missing: string[];
}

const translations = {
  en: {
    prescription: "Prescription",
    doctor: "Doctor",
    patient: "Patient",
    medicines: "Medicines",
    date: "Date",
    phone: "Phone",
    checkStores: "🔍 Check Nearby Stores",
    available: "✅ Available",
    missing: "❌ Missing",
    noStores: "No stores found nearby.",
    noPrescriptions: "No prescriptions found.",
    loadingPrescription: "Loading Prescription...",
  },
  pa: {
    prescription: "ਨੁਸਖ਼ਾ",
    doctor: "ਡਾਕਟਰ",
    patient: "ਮਰੀਜ਼",
    medicines: "ਦਵਾਈਆਂ",
    date: "ਮਿਤੀ",
    phone: "ਫੋਨ",
    checkStores: "🔍 ਨੇੜਲੇ ਸਟੋਰ ਦੀ ਜਾਂਚ ਕਰੋ",
    available: "✅ ਉਪਲਬਧ",
    missing: "❌ ਗੁੰਮ",
    noStores: "ਨੇੜਲੇ ਕੋਈ ਸਟੋਰ ਨਹੀਂ ਮਿਲੇ।",
    noPrescriptions: "ਕੋਈ ਨੁਸਖ਼ਾ ਨਹੀਂ ਹੈ।",
    loadingPrescription: "ਨੁਸਖ਼ਾ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
  },
};

const Prescription: React.FC = () => {
  const [loadingStores, setLoadingStores] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [prescriptions, setPrescriptions] = useState<PrescriptionType[]>([]);
  const [stores, setStores] = useState<Record<string, Store[]>>({});

  // Language state + refresh key
  const [language, setLanguage] = useState(getLocales()[0].languageCode || "en");
  const [refreshKey, setRefreshKey] = useState(0); // force re-render

  const i18n = new I18n(translations);
  i18n.locale = language;
  i18n.enableFallback = true;

  const toggleLanguage = useCallback(() => {
    setLanguage(prev => (prev === "en" ? "pa" : "en"));
    setRefreshKey(prev => prev + 1);
  }, []);

  useEffect(() => {
    const fetchPrescription = async () => {
      try {
        const res = await fetch(
          "https://med-backend-9iqa.onrender.com/api/med/patient/68c5258f89c8c4f6f929e303"
        );
        const data = await res.json();
        setPrescriptions(data.prescriptions || []);
      } catch (err) {
        setError("Failed to load prescription");
      } finally {
        setLoading(false);
      }
    };
    fetchPrescription();
  }, []);

  const fetchStores = async (prescriptionId: string) => {
    try {
      setLoadingStores(prev => ({ ...prev, [prescriptionId]: true }));

      const res = await fetch(
        "https://med-backend-9iqa.onrender.com/api/s/stores/check-availability",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prescriptionId,
            lat: 18.5204,
            lng: 73.8567,
          }),
        }
      );

      if (!res.ok) throw new Error("Failed to fetch stores");
      const data = await res.json();
      setStores(prev => ({ ...prev, [prescriptionId]: data.stores || [] }));
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingStores(prev => ({ ...prev, [prescriptionId]: false }));
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <StatusBar style="dark" backgroundColor="#f8f9fa" />
        <ActivityIndicator size="large" color="#2e86ab" />
        <Text style={styles.loadingText}>{i18n.t("loadingPrescription")}</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.centered}>
        <StatusBar style="dark" backgroundColor="#f8f9fa" />
        <Text style={styles.error}>{error}</Text>
      </SafeAreaView>
    );
  }

  if (prescriptions.length === 0) {
    return (
      <SafeAreaView style={styles.centered}>
        <StatusBar style="dark" backgroundColor="#f8f9fa" />
        <Text style={styles.emptyText}>{i18n.t("noPrescriptions")}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView key={refreshKey} style={{ flex: 1, backgroundColor: "#f8f9fa" }}>
      <StatusBar style="dark" backgroundColor="#f8f9fa" />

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

      <FlatList
        data={prescriptions}
        keyExtractor={(item) => item._id}
        contentContainerStyle={[styles.container, { paddingBottom: 100 }]}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.header}>{i18n.t("prescription")}</Text>

            <View style={styles.section}>
              <Text style={styles.label}>{i18n.t("doctor")}:</Text>
              <Text style={styles.value}>
                {item.doctor.name} ({item.doctor.specialization})
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.label}>{i18n.t("patient")}:</Text>
              <Text style={styles.value}>
                {item.patient.name}, {item.patient.age} yrs
              </Text>
              <Text style={styles.subValue}>
                {i18n.t("phone")}: {item.patient.number}
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.label}>{i18n.t("medicines")}:</Text>
              {item.medicines.map((med) => (
                <Text key={med._id} style={styles.medicine}>
                  • {med.name} - {med.dosage}
                </Text>
              ))}
            </View>

            <Text style={styles.date}>
              {i18n.t("date")}: {new Date(item.createdAt).toLocaleDateString()}
            </Text>

            {/* Store availability */}
            <TouchableOpacity
              style={styles.checkButton}
              onPress={() => fetchStores(item._id)}
              disabled={loadingStores[item._id]}
            >
              {loadingStores[item._id] ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={styles.checkButtonText}>{i18n.t("checkStores")}</Text>
              )}
            </TouchableOpacity>

            {stores[item._id] && (
              <View style={styles.storesContainer}>
                {stores[item._id].length > 0 ? (
                  stores[item._id].map((store, idx) => (
                    <View key={idx} style={styles.storeCard}>
                      <Text style={styles.storeName}>{store.storeName}</Text>
                      <Text style={styles.storeInfo}>📍 {store.address}</Text>
                      <Text style={styles.storeInfo}>📞 {store.phone}</Text>

                      <Text style={styles.subLabel}>{i18n.t("available")}:</Text>
                      {store.available.map((med, i) => (
                        <Text key={i} style={styles.medicine}>
                          • {med.name} (Stock: {med.stock}, ₹{med.price})
                        </Text>
                      ))}

                      {store.missing.length > 0 && (
                        <>
                          <Text style={styles.subLabel}>{i18n.t("missing")}:</Text>
                          {store.missing.map((m, i) => (
                            <Text key={i} style={styles.missing}>
                              • {m}
                            </Text>
                          ))}
                        </>
                      )}
                    </View>
                  ))
                ) : (
                  <Text style={styles.emptyText}>{i18n.t("noStores")}</Text>
                )}
              </View>
            )}
          </View>
        )}
      />
    </SafeAreaView>
  );
};

// Keep your existing styles unchanged

const styles = StyleSheet.create({
  container: { padding: 16 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    elevation: 2,
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2e3a59",
    marginBottom: 12,
    textAlign: "center",
  },
  section: { marginBottom: 10 },
  label: { fontSize: 16, fontWeight: "600", color: "#2e86ab" },
  value: { fontSize: 16, color: "#333", marginTop: 2 },
  subValue: { fontSize: 14, color: "#555" },
  medicine: { fontSize: 15, color: "#000", marginLeft: 8, marginTop: 4 },
  date: { fontSize: 13, color: "#888", marginTop: 12, textAlign: "right" },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f8f9fa",
  },
  loadingText: { marginTop: 8, color: "#555" },
  error: { color: "red", fontSize: 16 },
  emptyText: { fontSize: 16, color: "#555" },
  checkButton: {
    backgroundColor: "#2e86ab",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 12,
  },
  checkButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },  
  storesContainer: { marginTop: 12 },
  storeCard: {
    backgroundColor: "#f1f9ff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  storeName: { fontSize: 16, fontWeight: "bold", color: "#2e3a59" },
  storeInfo: { fontSize: 14, color: "#555" },
  subLabel: { marginTop: 8, fontWeight: "600", color: "#2e86ab" },
  missing: { fontSize: 14, color: "red", marginLeft: 8, marginTop: 2 },
});

export default Prescription;
