"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type ThemeName = "light" | "dark" | "chargebee" | "emerald" | "violet";
export type FontName = "inter" | "jakarta" | "dm-sans" | "poppins" | "nunito";

interface ThemeContextValue {
  theme: ThemeName;
  font: FontName;
  setTheme: (t: ThemeName) => void;
  setFont: (f: FontName) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  font: "inter",
  setTheme: () => {},
  setFont: () => {},
});

const FONT_MAP: Record<FontName, string> = {
  inter:    "'Inter', sans-serif",
  jakarta:  "'Plus Jakarta Sans', sans-serif",
  "dm-sans":"'DM Sans', sans-serif",
  poppins:  "'Poppins', sans-serif",
  nunito:   "'Nunito', sans-serif",
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>("light");
  const [font, setFontState] = useState<FontName>("inter");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as ThemeName;
    const savedFont = localStorage.getItem("font") as FontName;
    if (savedTheme) setThemeState(savedTheme);
    if (savedFont) setFontState(savedFont);
  }, []);

  const setTheme = (t: ThemeName) => {
    setThemeState(t);
    localStorage.setItem("theme", t);
  };

  const setFont = (f: FontName) => {
    setFontState(f);
    localStorage.setItem("font", f);
  };

  useEffect(() => {
    const root = document.documentElement;
    root.removeAttribute("data-theme");
    root.classList.remove("dark");
    if (theme === "dark") {
      root.classList.add("dark");
    } else if (theme !== "light") {
      root.setAttribute("data-theme", theme);
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.setProperty("--app-font-sans", FONT_MAP[font]);
  }, [font]);

  return (
    <ThemeContext.Provider value={{ theme, font, setTheme, setFont }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

export const THEMES: { value: ThemeName; label: string; color: string }[] = [
  { value: "light",     label: "Light",      color: "#6366f1" },
  { value: "dark",      label: "Dark",       color: "#1e293b" },
  { value: "chargebee", label: "Orange",     color: "#f97316" },
  { value: "emerald",   label: "Emerald",    color: "#10b981" },
  { value: "violet",    label: "Violet",     color: "#8b5cf6" },
];

export const FONTS: { value: FontName; label: string }[] = [
  { value: "inter",    label: "Inter" },
  { value: "jakarta",  label: "Plus Jakarta Sans" },
  { value: "dm-sans",  label: "DM Sans" },
  { value: "poppins",  label: "Poppins" },
  { value: "nunito",   label: "Nunito" },
];


