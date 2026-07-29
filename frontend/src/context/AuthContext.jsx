import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { authService } from '../services/authService';
import { profileService } from '../services/profileService';

export const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const getCurrentUser = useCallback(async ({ notifyOnError = false } = {}) => {
    try {
      const response = await authService.getCurrentUser();
      const currentUser = response.data.data.user;
      setUser(currentUser);

      // Fetch profile data for the authenticated user
      try {
        const profileResponse = await profileService.getProfile();
        setProfile(profileResponse.data.data.profile);
      } catch (profileError) {
        // Profile may not exist yet; that's okay
        setProfile(null);
      }

      return currentUser;
    } catch (error) {
      setUser(null);
      setProfile(null);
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

      // Fetch profile after login
      try {
        const profileResponse = await profileService.getProfile();
        setProfile(profileResponse.data.data.profile);
      } catch (profileError) {
        setProfile(null);
      }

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
      setProfile(null);
      toast.success(response.data.message || 'Logout successful.');
    } catch (error) {
      // Clear local state even when a stale cookie prevents the server from responding.
      setUser(null);
      setProfile(null);
      toast.error(error.message);
    }
  }, []);

  const updateProfile = useCallback(async (payload) => {
    try {
      const response = await profileService.updateProfile(payload);
      setProfile(response.data.data.profile);
      toast.success('Profile updated successfully.');
      return response.data.data.profile;
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  }, []);

  const updateCurrentUser = useCallback(async (payload) => {
    try {
      const response = await authService.updateCurrentUser(payload);
      setUser(response.data.data.user);
      toast.success('Account updated successfully.');
      return response.data.data.user;
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  }, []);

  const value = useMemo(() => ({
    user,
    profile,
    role: user?.role,
    isLoading,
    isAuthenticated: Boolean(user),
    register,
    login,
    logout,
    getCurrentUser,
    updateProfile,
    updateCurrentUser,
  }), [getCurrentUser, isLoading, login, logout, register, updateProfile, updateCurrentUser, user, profile]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
