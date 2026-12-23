import { Link } from "expo-router";
import { View, Text, StyleSheet } from "react-native";
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text className="text-2xl font-bold color-slate-500">Home</Text>
      <Link href="/recite">Recite</Link>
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
