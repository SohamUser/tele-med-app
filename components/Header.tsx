import { Text, View } from "react-native";

export default function Header() {
  return (
    <View className="flex-row justify-between items-center px-4 mt-14 py-3 bg-white shadow">
      <Text className="text-3xl font-extrabold text-green-600">SehatConnect</Text>
      {/* <TouchableOpacity>
        <Ionicons name="person-circle-outline" size={32} color="gray" />
      </TouchableOpacity> */}
    </View>
  );
}
