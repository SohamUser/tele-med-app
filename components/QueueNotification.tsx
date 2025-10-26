import * as Notifications from "expo-notifications";
import React, { useEffect } from "react";
import { Text, View } from "react-native";

Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: false,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });

interface QueueNotificationProps {
  patientsInQueue: number;
}

const QueueNotification: React.FC<QueueNotificationProps> = ({ patientsInQueue }) => {
  useEffect(() => {
    if (patientsInQueue === 1) {
      Notifications.scheduleNotificationAsync({
        content: {
          title: "🚨 It's almost your turn!",
          body: "Get ready for your consultation.",
        },
        trigger: null, // shows instantly
      });
    }
  }, [patientsInQueue]);

  if (patientsInQueue > 1) {
    return (
      <View className="bg-yellow-100 border border-yellow-300 rounded-xl p-3 mt-4">
        <Text className="text-yellow-800 text-base font-medium">
          There are {patientsInQueue} patients ahead of you in the queue.
        </Text>
      </View>
    );
  }

  if (patientsInQueue === 0) {
    return (
      <View className="bg-green-100 border border-green-300 rounded-xl p-3 mt-4">
        <Text className="text-green-800 text-base font-medium">
          ✅ No patients ahead. Please join the consultation.
        </Text>
      </View>
    );
  }

  return null;
};

export default QueueNotification;
