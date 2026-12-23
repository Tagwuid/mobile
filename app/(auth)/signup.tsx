import { View, Text } from "react-native";
import { Link } from "expo-router";

export default function SignUpScreen() {
  return (
    <View className="flex-1 items-center justify-center">
      <Text>Create account</Text>
      <Link href="/signin">I have an account</Link>
    </View>
  );
}
