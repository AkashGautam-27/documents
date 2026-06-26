import api from './api';

const register = async (userData) => {
  const response = await api.post('/auth/register', userData);
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
    // Keep user details minus the token for quick access
    const { token, ...user } = response.data;
    localStorage.setItem('user', JSON.stringify(user));
  }
  return response.data;
};

const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
    const { token, ...user } = response.data;
    localStorage.setItem('user', JSON.stringify(user));
  }
  return response.data;
};

const logout = async (email) => {
  try {
    // Optionally alert the backend to clear refresh tokens
    await api.post('/auth/logout', { email });
  } catch (error) {
    console.error('Error logging out on backend', error);
  } finally {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

const forgotPassword = async (email) => {
  const response = await api.post('/auth/forgot-password', { email });
  return response.data;
};

const verifyOtp = async (data) => {
  const response = await api.post('/auth/verify-otp', data);
  return response.data;
};

const resetPassword = async (data) => {
  const response = await api.post('/auth/reset-password', data);
  return response.data;
};

const getCurrentUser = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

const updateProfile = async (data) => {
  const response = await api.put('/auth/profile', data);
  const userStr = localStorage.getItem('user');
  if (userStr) {
    const user = JSON.parse(userStr);
    const updatedUser = { ...user, ...response.data };
    localStorage.setItem('user', JSON.stringify(updatedUser));
  }
  return response.data;
};

const authService = {
  register,
  login,
  logout,
  forgotPassword,
  verifyOtp,
  resetPassword,
  getCurrentUser,
  updateProfile,
};

export default authService;
