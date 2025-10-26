import { Linking, Text, TouchableOpacity } from "react-native";

export default function EmergencyButton() {
  const callAmbulance = () => {
    Linking.openURL("tel:102"); // Change number if required
  };

  return (
    <TouchableOpacity
      onPress={callAmbulance}
      className="bg-red-600 p-6 rounded-full self-center my-4 shadow-lg"
    >
      <Text className="text-white font-bold text-lg">🚨 Call Ambulance</Text>
    </TouchableOpacity>
  );
}
