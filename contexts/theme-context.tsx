import React, {
  createContext,
  PropsWithChildren,
  useContext,
  useState,
} from "react";

type ColorScheme = "light" | "dark";

export interface ThemeContextProps {
  colorScheme: ColorScheme;
  toggleColorScheme: () => void;
}

export const ThemeContext = createContext<ThemeContextProps | undefined>(
  undefined,
);

export default function ThemeContextProvider({ children }: PropsWithChildren) {
  const [colorScheme, setColorScheme] = useState<ColorScheme>("light");

  const value: ThemeContextProps = {
    colorScheme,
    toggleColorScheme: () => {
      if (colorScheme === "light") {
        setColorScheme("dark");
      }

      if (colorScheme === "dark") {
        setColorScheme("light");
      }
    },
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useThemeContext() {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error(
      "useThemeContext deve ser usado dentro de um AppContextProvider!",
    );
  }

  return context;
}
