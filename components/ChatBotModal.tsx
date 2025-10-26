import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
}

export default function ChatBotModal({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", text: "Hello! How can I help you today?", sender: "bot" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);

    // mock bot reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          text: "I understand! Let me assist you with that.",
          sender: "bot",
        },
      ]);
    }, 1000);

    setInput("");
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View className="flex-1 bg-black/40 justify-end">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          className="flex-1"
        >
          <View className="flex-1 bg-white rounded-t-3xl p-4">
            {/* Header */}
            <View className="flex-row justify-between items-center mb-3">
              <Text className="text-lg font-bold text-green-700">AI Assistant</Text>
              <TouchableOpacity onPress={onClose}>
                <Ionicons name="close" size={28} color="#374151" />
              </TouchableOpacity>
            </View>

            {/* Messages */}
            <FlatList
              data={messages}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View
                  className={`p-3 my-1 rounded-2xl max-w-[80%] ${
                    item.sender === "user"
                      ? "bg-green-600 self-end"
                      : "bg-gray-200 self-start"
                  }`}
                >
                  <Text
                    className={`${
                      item.sender === "user" ? "text-white" : "text-gray-800"
                    }`}
                  >
                    {item.text}
                  </Text>
                </View>
              )}
            />

            {/* Input box */}
            <View className="flex-row items-center mt-2 border-t border-gray-200 pt-2">
              <TextInput
                value={input}
                onChangeText={setInput}
                placeholder="Type a message..."
                className="flex-1 bg-gray-100 rounded-full px-4 py-2 mr-2"
              />
              <TouchableOpacity
                onPress={sendMessage}
                className="bg-green-600 p-3 rounded-full"
              >
                <Ionicons name="send" size={20} color="white" />
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}
