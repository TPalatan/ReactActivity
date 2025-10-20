import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, SafeAreaView } from "react-native";
import MessengerApp from "./MidAct/MessengerApp";

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" backgroundColor="#0084ff" />
      <View style={styles.container}>
        <MessengerApp />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0084ff",
  },
  container: {
    flex: 1,
    backgroundColor: "#e5e5e5",
  },
});
