import React, { useState, createContext } from "react";
import Profile from "./Profile";

export const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={theme === "light" ? "app light" : "app dark"}>
        <Profile />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;