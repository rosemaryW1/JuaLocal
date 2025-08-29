import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '../services/authService';

// Initial state
const initialState = {
  isLoading: true,
  isAuthenticated: false,
  user: null,
  token: null,
  error: null,
};

// Action types
const AUTH_TYPES = {
  SET_LOADING: 'SET_LOADING',
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGOUT: 'LOGOUT',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  UPDATE_USER: 'UPDATE_USER',
};

// Auth reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case AUTH_TYPES.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };
      
    case AUTH_TYPES.LOGIN_SUCCESS:
      return {
        ...state,
        isLoading: false,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
      };
      
    case AUTH_TYPES.LOGOUT:
      return {
        ...state,
        isLoading: false,
        isAuthenticated: false,
        user: null,
        token: null,
        error: null,
      };
      
    case AUTH_TYPES.SET_ERROR:
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
      
    case AUTH_TYPES.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };
      
    case AUTH_TYPES.UPDATE_USER:
      return {
        ...state,
        user: { ...state.user, ...action.payload },
      };
      
    default:
      return state;
  }
};

// Create context
const AuthContext = createContext({});

// Auth provider component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Load user from storage on app start
  useEffect(() => {
    loadStoredAuth();
  }, []);

  const loadStoredAuth = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const userData = await AsyncStorage.getItem('user');
      
      if (token && userData) {
        const user = JSON.parse(userData);
        
        // For demo purposes, we'll skip token verification
        // In production, you'd verify with the server
        dispatch({
          type: AUTH_TYPES.LOGIN_SUCCESS,
          payload: { user, token }
        });
      } else {
        dispatch({ type: AUTH_TYPES.SET_LOADING, payload: false });
      }
    } catch (error) {
      console.error('Error loading stored auth:', error);
      dispatch({ type: AUTH_TYPES.SET_LOADING, payload: false });
    }
  };

  const login = async (email, password) => {
    try {
      dispatch({ type: AUTH_TYPES.SET_LOADING, payload: true });
      dispatch({ type: AUTH_TYPES.CLEAR_ERROR });
      
      const response = await authService.login(email, password);
      
      if (response.success) {
        const { user, token } = response.data;
        
        // Store in AsyncStorage
        await AsyncStorage.multiSet([
          ['token', token],
          ['user', JSON.stringify(user)]
        ]);
        
        dispatch({
          type: AUTH_TYPES.LOGIN_SUCCESS,
          payload: { user, token }
        });
        
        return { success: true };
      } else {
        dispatch({
          type: AUTH_TYPES.SET_ERROR,
          payload: response.message || 'Login failed'
        });
        return { success: false, message: response.message };
      }
    } catch (error) {
      const message = error.message || 'An error occurred during login';
      dispatch({ type: AUTH_TYPES.SET_ERROR, payload: message });
      return { success: false, message };
    }
  };

  const register = async (userData) => {
    try {
      dispatch({ type: AUTH_TYPES.SET_LOADING, payload: true });
      dispatch({ type: AUTH_TYPES.CLEAR_ERROR });
      
      const response = await authService.register(userData);
      
      if (response.success) {
        const { user, token } = response.data;
        
        // Store in AsyncStorage
        await AsyncStorage.multiSet([
          ['token', token],
          ['user', JSON.stringify(user)]
        ]);
        
        dispatch({
          type: AUTH_TYPES.LOGIN_SUCCESS,
          payload: { user, token }
        });
        
        return { success: true };
      } else {
        dispatch({
          type: AUTH_TYPES.SET_ERROR,
          payload: response.message || 'Registration failed'
        });
        return { success: false, message: response.message };
      }
    } catch (error) {
      const message = error.message || 'An error occurred during registration';
      dispatch({ type: AUTH_TYPES.SET_ERROR, payload: message });
      return { success: false, message };
    }
  };

  const logout = async () => {
    try {
      // Clear AsyncStorage
      await AsyncStorage.multiRemove(['token', 'user']);
      
      // Update state
      dispatch({ type: AUTH_TYPES.LOGOUT });
    } catch (error) {
      console.error('Error during logout:', error);
      // Still logout even if storage clear fails
      dispatch({ type: AUTH_TYPES.LOGOUT });
    }
  };

  const updateUser = async (updates) => {
    try {
      const updatedUser = { ...state.user, ...updates };
      
      // Update AsyncStorage
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Update state
      dispatch({ type: AUTH_TYPES.UPDATE_USER, payload: updates });
      
      return { success: true };
    } catch (error) {
      console.error('Error updating user:', error);
      return { success: false, message: error.message };
    }
  };

  const clearError = () => {
    dispatch({ type: AUTH_TYPES.CLEAR_ERROR });
  };

  const value = {
    // State
    ...state,
    
    // Actions
    login,
    register,
    logout,
    updateUser,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
