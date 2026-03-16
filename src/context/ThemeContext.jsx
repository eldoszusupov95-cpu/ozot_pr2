import { createContext, useContext, useReducer } from "react";

const ThemeContext = createContext(null);

function themeReducer(state) {
  return { darkMode: !state.darkMode };
}

export function ThemeProvider({ children }) {
  const [{ darkMode }, dispatch] = useReducer(themeReducer, { darkMode: false });
  const toggleDark = () => dispatch({});

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

export function useColors() {
  const { darkMode } = useTheme();
  return {
    text: darkMode ? "#f3e8ff" : "#111827",
    sub: darkMode ? "#c4b5fd" : "#4b5563",
    bg: darkMode ? "#0d0520" : "#f0f2f5",
    card: darkMode ? "#13072a" : "#fff",
    border: darkMode ? "#3b1a6e" : "#4a1d6e",
    shadow: darkMode ? "0 8px 40px rgba(0,0,0,0.5)" : "0 8px 40px rgba(74,29,110,0.10)",
    navBg: darkMode ? "#1a0a2e" : "#fff",
    navBorder: darkMode ? "#2d1f3d" : "#f0e8f7",
    postBg: darkMode ? "#1e0f35" : "#fff",
    postBorder: darkMode ? "#2d1f3d" : "#f0e8f7",
    inputBg: darkMode ? "#1e0f35" : "#fff",
    inputBorder: darkMode ? "#3b1a6e" : "#e5e7eb",
    inputText: darkMode ? "#f3e8ff" : "#111827",
    toggleBg: darkMode ? "#3b1a6e" : "#f3e8ff",
  };
}
