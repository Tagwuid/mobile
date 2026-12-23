import { View, Text } from "react-native";
import { Link } from "expo-router";

export default function ReciteScreen() {
  return (
    <View className="flex-1 items-center justify-center">
      <Text>Recite</Text>
      <Link href="/result">Finish</Link>
    </View>
  );
}
