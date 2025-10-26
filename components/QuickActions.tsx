import { MaterialIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

const actions = [
  { id: 1, title: "My Consultations", icon: "event" },
  { id: 2, title: "Find Doctor", icon: "local-hospital" },
  { id: 3, title: "Medical Records", icon: "folder" },
];

export default function QuickActions() {
  return (
    <View className="flex-row justify-around px-4 mt-4">
      {actions.map((item) => (
        <TouchableOpacity
          key={item.id}
          className="items-center p-3 bg-green-100 rounded-xl w-28"
        >
          <MaterialIcons name={item.icon as any} size={28} color="green" />
          <Text className="mt-2 font-medium text-center">{item.title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
