import { View, Text, StyleSheet } from "react-native";
export default function LearnScreen() {
  return (
    <View style={styles.container}>
      <Text className="text-2xl font-bold color-blue-500">Learn</Text>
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
