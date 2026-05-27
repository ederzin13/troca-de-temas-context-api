import { View, Text, Switch } from "react-native";
import React, { useContext, useState } from "react";
import { ThemeContext, useThemeContext } from "../../contexts/theme-context";

export default function Toggle() {
  const theme = useThemeContext();

  const [isEnabled, setIsEnabled] = useState<boolean>(false);

  const toggleSwitch = () => {
    setIsEnabled((previousState) => !previousState);
    theme.toggleColorScheme();
  };

  return (
    <View>
      <Switch onValueChange={toggleSwitch} value={isEnabled} />
    </View> 
  );
}
