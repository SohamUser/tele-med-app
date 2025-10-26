import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

const tabs = [
  { id: 1, label: "Home", icon: "home" },
  { id: 2, label: "Consultations", icon: "calendar" },
  { id: 3, label: "Doctors", icon: "medkit" },
  { id: 4, label: "Profile", icon: "person" },
];

export default function BottomTabs() {
  return (
    <View className="flex-row justify-around items-center bg-white py-3 border-t">
      {tabs.map((tab) => (
        <TouchableOpacity key={tab.id} className="items-center">
          <Ionicons name={tab.icon as any} size={24} color="green" />
          <Text className="text-xs mt-1">{tab.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
