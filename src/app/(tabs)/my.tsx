import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MyScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView>
        <View className="flex-row justify-between items-center px-4 pt-2">
          <Text className="font-bold text-2xl">username</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
