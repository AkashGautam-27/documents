import { createContext, useState, useEffect, useContext } from 'react';
import authService from '../services/authService';
import toast from 'react-hot-toast';

// 1. Create Context
const AuthContext = createContext();

// 2. AuthProvider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Determines if we are checking auth state

  // On initial mount, check if there's a stored user
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false); // Finished loading initial state
  }, []);

  const login = async (credentials) => {
    try {
      setLoading(true);
      const data = await authService.login(credentials);
      
      const { token, refreshToken, ...userData } = data;
      setUser(userData);
      
      toast.success('Logged in successfully!');
      return userData;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userDataParams) => {
    try {
      setLoading(true);
      const data = await authService.register(userDataParams);
      
      const { token, refreshToken, ...userData } = data;
      setUser(userData);
      
      toast.success('Registration successful!');
      return userData;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    if (user?.email) {
      await authService.logout(user.email);
    } else {
      authService.logout();
    }
    setUser(null);
    toast.success('Logged out successfully');
  };

  const updateUserData = async (data) => {
    try {
      const updatedUser = await authService.updateProfile(data);
      // Update our local state
      setUser((prevUser) => ({ ...prevUser, ...updatedUser }));
      toast.success('Profile updated successfully!');
      return updatedUser;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
      throw error;
    }
  };

  // The value exposed to consumers
  const value = {
    user, // Current User
    isAuthenticated: !!user, // Auth State
    loading, // Loading state
    login,
    register,
    logout,
    updateUserData,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom Hook to consume the AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
