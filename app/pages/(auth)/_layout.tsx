import { Stack } from "expo-router";
import { StyleSheet } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
export default function AuthLayout() {
  return (
    <SafeAreaProvider>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: "center",
    alignItems: "center",
  },
});
