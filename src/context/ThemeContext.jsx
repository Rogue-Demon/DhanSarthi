import { createContext } from 'react';

export const ThemeContext = createContext(undefined);

export const ThemeProvider = ({ children }) => (
  <ThemeContext.Provider value={{ theme: 'light' }}>{children}</ThemeContext.Provider>
);
