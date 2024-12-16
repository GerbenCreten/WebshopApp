// src/contexts/Theme.context.jsx
import { createContext, useState, useCallback, useMemo } from 'react';

export const themes = {
  dark: 'dark',
  light: 'light',
};

const switchTheme = (theme) =>
  theme === themes.dark ? themes.light : themes.dark;

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(
    sessionStorage.getItem('themeMode') || themes.dark,
  );

  const toggleTheme = useCallback(() => {
    const newThemeValue = switchTheme(theme); 
    setTheme(newThemeValue);
    sessionStorage.setItem('themeMode', newThemeValue);
  }, [theme]);

  const value = useMemo(
    () => ({ theme, textTheme: switchTheme(theme), toggleTheme }),
    [theme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>
      <div style={{ backgroundColor: theme === 'dark' ? '#1A202C' : '#FFFFFF', minHeight: '100vh' }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
