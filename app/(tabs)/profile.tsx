import { Link } from "expo-router";
import { View, Text, StyleSheet } from "react-native";
export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text className="text-2xl font-bold color-red-800">Profile</Text>
      <Link href="/signin" replace>
        Sign out
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
