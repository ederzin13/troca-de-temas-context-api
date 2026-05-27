import { View, Text, StyleSheet, ViewStyle } from "react-native";
import React from "react";
import Card from "../card";
import Toggle from "../switch";
import { useThemeContext } from "../../contexts/theme-context";
import { themes } from "../../themes/themes";
import { StatusBar } from "expo-status-bar";

export default function AppContent() {
  const theme = useThemeContext();

  const background: ViewStyle = {
    backgroundColor: themes[theme.colorScheme].backgroundColor,
  };

  return (
    <View style={[styles.container, background]}>
      <Card />
      <Toggle />
      <StatusBar style={theme.colorScheme === "dark" ? "light" : "dark"} />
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
