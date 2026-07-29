import { createContext } from 'react';

export const UserContext = createContext(undefined);

export const UserProvider = ({ children }) => (
  <UserContext.Provider value={{ user: null }}>{children}</UserContext.Provider>
);
