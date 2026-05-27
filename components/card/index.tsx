import { View, Text, StyleSheet, ViewStyle, TextStyle } from "react-native";
import React from "react";
import { themes } from "../../themes/themes";
import { useThemeContext } from "../../contexts/theme-context";

export default function Card() {
  const theme = useThemeContext();

  const background: ViewStyle = {
    backgroundColor: themes[theme.colorScheme].foregroundColor,
  };

  const text: TextStyle = {
    color: themes[theme.colorScheme].text,
  };

  return (
    <View style={[styles.container, background]}>
      <Text style={[styles.title, text]}>Card pra demonstrar os temas</Text>
      <Text style={[styles.content, text]}>
        Conteúdo do card que demonstra temas
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    margin: 20,
    backgroundColor: "#f5e7e7",
    borderRadius: 10,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    borderBottomColor: "#7f7f7f",
    borderBottomWidth: 1,
  },

  content: {
    fontSize: 18,
  },
});
