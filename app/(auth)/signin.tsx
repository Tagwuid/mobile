import { View } from "react-native";
import { Link } from "expo-router";

export default function SignInScreen() {
  return (
    <View className="flex-1 items-center justify-center">
      <Link href="/" replace>
        Sign in
      </Link>
      <Link href="/signup">Create account</Link>
    </View>
  );
}
