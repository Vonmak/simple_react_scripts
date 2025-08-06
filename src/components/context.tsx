import { createContext, useContext, useState, ReactNode } from "react";

// Types for context value
type ThemeContextType = {
    theme: string;
    toggleTheme: () => void;
};

// Create context with proper default
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Fix children type
type ThemeProviderProps = {
    children: ReactNode;
};

const ThemeProvider = ({ children }: ThemeProviderProps) => {
    const [theme, setTheme] = useState("light");

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

// Component using the context
const ThemeButton = () => {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("ThemeButton must be used within a ThemeProvider");
    }

    const { theme, toggleTheme } = context;

    return (
        <div>
        <h2>Current theme: {theme}</h2>
        <button onClick={toggleTheme}>
            Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>
        </div>
    );
};

export { ThemeProvider, ThemeButton };
