// frontend/src/app/context/AuthContext.js
"use client";

import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation'; // Use next/navigation for App Router

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter(); // Initialize router

  const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

  // Function to check user session
  const checkSession = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/auth/check-session`, {
        withCredentials: true, // Important for sending cookies
      });
      if (response.status === 200 && response.data.isAuthenticated) {
        setIsAuthenticated(true);
        setUser(response.data.user);
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    } catch (error) {
      console.error('Session check failed:', error);
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkSession();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await axios.post(`${BACKEND_URL}/auth/login`, { email, password }, {
        withCredentials: true,
      });
      if (response.status === 200) {
        setIsAuthenticated(true);
        setUser(response.data.user);
        router.push('/dashboard'); // Redirect to dashboard on successful login
        return { success: true };
      }
    } catch (error) {
      console.error('Login failed:', error.response?.data?.message || error.message);
      return { success: false, message: error.response?.data?.message || 'Login failed.' };
    }
  };

  const register = async (username, email, password) => {
    try {
      const response = await axios.post(`${BACKEND_URL}/auth/register`, { username, email, password });
      if (response.status === 201) {
        console.log('Registration successful! Please log in.');
        return { success: true, message: 'Registration successful!' };
      }
    } catch (error) {
      console.error('Registration failed:', error.response?.data?.message || error.message);
      return { success: false, message: error.response?.data?.message || 'Registration failed.' };
    }
  };

  const logout = async () => {
    try {
      await axios.post(`${BACKEND_URL}/auth/logout`, {}, { withCredentials: true });
      setIsAuthenticated(false);
      setUser(null);
      router.push('/login'); // Redirect to login page on logout
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const value = {
    isAuthenticated,
    user,
    loading,
    login,
    register,
    logout,
  };

  if (loading) {
    return <div>Loading authentication...</div>; // Or a proper loading spinner
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}