import { StyleSheet, Text, View } from "react-native";
import ThemeContextProvider, {
  useThemeContext,
} from "./contexts/theme-context";
import AppContent from "./components/app-content";

export default function App() {
  return (
    <ThemeContextProvider>
      <View style={styles.container}>
        <AppContent />
      </View>
    </ThemeContextProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
