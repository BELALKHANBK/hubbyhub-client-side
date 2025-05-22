import { useEffect, useState, createContext, useContext } from "react";

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

const ThimeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // প্রথম বার লোডে localStorage থেকে থিম নেবে
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    // থিম অনুযায়ী class বসাবে <html> ট্যাগে
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme); // থিম সেভ করবে
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThimeProvider;
