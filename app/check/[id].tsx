import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";

export default function CheckScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); // prescriptionId
  const [loading, setLoading] = useState(true);
  const [stores, setStores] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAvailability = async () => {
      try {
        const res = await fetch(
          "https://med-backend-9iqa.onrender.com/api/s/stores/check-availability",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              prescriptionId: id,
              lat: 18.5204, // 🔹 replace with real user location later
              lng: 73.8567,
            }),
          }
        );
  
        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(`Server error (${res.status}): ${errorText}`);
        }
  
        const data = await res.json(); // ✅ direct JSON parsing
        setStores(data.stores || []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
  
    if (id) {
      fetchAvailability(); // ✅ runs only when you open `/check/[id]`
    }
  }, [id]);
  

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#2e7d32" />;
  if (error) return <Text style={styles.error}>❌ {error}</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Nearby Medical Stores</Text>
      <FlatList
        data={stores}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.storeName}>{item.storeName}</Text>
            <Text style={styles.address}>{item.address}</Text>
            <Text style={styles.phone}>📞 {item.phone}</Text>

            <Text style={styles.subheader}>✅ Available</Text>
            {item.available.length > 0 ? (
              item.available.map((med: any, i: number) => (
                <Text key={i} style={styles.medicine}>
                  {med.name} ({med.stock} in stock, ₹{med.price})
                </Text>
              ))
            ) : (
              <Text style={styles.missing}>No medicines available</Text>
            )}

            {item.missing.length > 0 && (
              <>
                <Text style={styles.subheader}>❌ Missing</Text>
                {item.missing.map((med: any, i: number) => (
                  <Text key={i} style={styles.missing}>{med}</Text>
                ))}
              </>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f4fdf5" },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 15, color: "#2e7d32" },
  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 4,
  },
  storeName: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  address: { color: "#555" },
  phone: { color: "#2e7d32", marginBottom: 10 },
  subheader: { fontWeight: "bold", marginTop: 10 },
  medicine: { color: "#333", marginLeft: 10 },
  missing: { color: "red", marginLeft: 10 },
  error: { flex: 1, color: "red", textAlign: "center", marginTop: 20 },
});
