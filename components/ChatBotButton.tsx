import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { TouchableOpacity } from "react-native";
import ChatBotModal from "./ChatBotModal";

export default function ChatBotButton() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <TouchableOpacity
        className="absolute bottom-24 mb-4 right-6 bg-green-600 p-5 rounded-full shadow-lg"
        onPress={() => setVisible(true)}
      >
        <Ionicons name="chatbubbles-outline" size={28} color="white" />
      </TouchableOpacity>

      <ChatBotModal visible={visible} onClose={() => setVisible(false)} />
    </>
  );
}
