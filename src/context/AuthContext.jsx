import { createContext } from 'react';

export const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => (
  <AuthContext.Provider value={{ user: null }}>{children}</AuthContext.Provider>
);
