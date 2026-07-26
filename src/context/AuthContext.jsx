import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';

export const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const getCurrentUser = useCallback(async ({ notifyOnError = false } = {}) => {
    try {
      const response = await authService.getCurrentUser();
      const currentUser = response.data.data.user;
      setUser(currentUser);
      return currentUser;
    } catch (error) {
      setUser(null);
      if (notifyOnError && error.status !== 401) toast.error(error.message);
      return null;
    }
  }, []);

  useEffect(() => {
    const restoreSession = async () => {
      await getCurrentUser();
      setIsLoading(false);
    };

    restoreSession();
  }, [getCurrentUser]);

  const register = useCallback(async (payload) => {
    try {
      const response = await authService.register(payload);
      toast.success(response.data.message || 'Registration successful. Please log in.');
      return response.data.data.user;
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  }, []);

  const login = useCallback(async (payload) => {
    try {
      const response = await authService.login(payload);
      const authenticatedUser = response.data.data.user;
      setUser(authenticatedUser);
      toast.success(response.data.message || 'Login successful.');
      return authenticatedUser;
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      const response = await authService.logout();
      setUser(null);
      toast.success(response.data.message || 'Logout successful.');
    } catch (error) {
      // Clear local state even when a stale cookie prevents the server from responding.
      setUser(null);
      toast.error(error.message);
    }
  }, []);

  const value = useMemo(() => ({
    user,
    isLoading,
    isAuthenticated: Boolean(user),
    register,
    login,
    logout,
    getCurrentUser,
  }), [getCurrentUser, isLoading, login, logout, register, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
