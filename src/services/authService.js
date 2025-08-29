import axios from 'axios';
import { Platform } from 'react-native';

// API base URL - adjust for your development environment
let API_BASE_URL;
if (Platform.OS === 'web') {
  API_BASE_URL = 'http://localhost:5000/api';
} else if (Platform.OS === 'ios') {
  API_BASE_URL = 'http://localhost:5000/api';  // iOS simulator
} else {
  API_BASE_URL = 'http://10.0.2.2:5000/api';  // Android emulator
}

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    // Token will be added by individual methods when needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      // Server responded with error status
      return Promise.reject({
        message: error.response.data?.message || 'Server error',
        status: error.response.status,
        data: error.response.data
      });
    } else if (error.request) {
      // Network error
      return Promise.reject({
        message: 'Network error. Please check your connection.',
        type: 'network'
      });
    } else {
      // Request setup error
      return Promise.reject({
        message: error.message || 'An unexpected error occurred',
        type: 'unknown'
      });
    }
  }
);

export const authService = {
  // Login user
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      return response;
    } catch (error) {
      console.error('Login service error:', error);
      return {
        success: false,
        message: error.message || 'Login failed'
      };
    }
  },

  // Register user
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      return response;
    } catch (error) {
      console.error('Registration service error:', error);
      return {
        success: false,
        message: error.message || 'Registration failed'
      };
    }
  },

  // Verify token
  verifyToken: async (token) => {
    try {
      const response = await api.get('/auth/verify-token', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return response.success;
    } catch (error) {
      console.error('Token verification error:', error);
      return false;
    }
  },

  // Forgot password
  forgotPassword: async (email) => {
    try {
      const response = await api.post('/auth/forgot-password', { email });
      return response;
    } catch (error) {
      console.error('Forgot password service error:', error);
      return {
        success: false,
        message: error.message || 'Failed to send reset email'
      };
    }
  },

  // Reset password
  resetPassword: async (token, password) => {
    try {
      const response = await api.post('/auth/reset-password', { token, password });
      return response;
    } catch (error) {
      console.error('Reset password service error:', error);
      return {
        success: false,
        message: error.message || 'Password reset failed'
      };
    }
  },
};

// Export the configured axios instance for use in other services
export const apiClient = api;

export default authService;
