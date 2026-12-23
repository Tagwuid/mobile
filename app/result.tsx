import { View, Text } from "react-native";
import { Link } from "expo-router";

export default function ResultScreen() {
  return (
    <View className="flex-1 items-center justify-center">
      <Text>Result</Text>
      <Link href="/lesson">Learn this rule</Link>
    </View>
  );
}
