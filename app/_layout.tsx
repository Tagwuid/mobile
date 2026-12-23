import "../global.css";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" options={{ title: "Home" }} />
      <Stack.Screen name="(auth)" />
      <Stack.Screen
        name="recite"
        options={{ headerShown: true, title: "Recite" }}
      />
      <Stack.Screen
        name="result"
        options={{ headerShown: true, title: "Result" }}
      />
      <Stack.Screen
        name="lesson"
        options={{ headerShown: true, title: "Lesson" }}
      />
    </Stack>
  );
}
