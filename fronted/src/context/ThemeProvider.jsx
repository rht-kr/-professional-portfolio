import { useEffect, useState } from "react";
import { ThemeContext } from "./themeContext";

const themes = ["dark", "light", "cosmic"];

const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem("portfolio-theme");
        return themes.includes(savedTheme) ? savedTheme : "light";
    });

    useEffect(() => {
        const root = document.documentElement;
        root.classList.remove(...themes);
        root.classList.add(theme);
        document.querySelector('meta[name="theme-color"]')?.setAttribute(
            "content",
            theme === "light" ? "#f5f7fc" : theme === "cosmic" ? "#090716" : "#070812",
        );
        localStorage.setItem("portfolio-theme", theme);
    }, [theme]);

    const toggleTheme = () => setTheme((currentTheme) => {
        const currentIndex = themes.indexOf(currentTheme);
        return themes[(currentIndex + 1) % themes.length];
    });

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeProvider;
