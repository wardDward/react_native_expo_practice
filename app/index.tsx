import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.root_container}>
     <Pressable onPress={() => router.push('/pages/(auth)/Login')}>
      <Text>Go to Login</Text>
     </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root_container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})


