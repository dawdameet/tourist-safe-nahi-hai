import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Simple theme hook that can be used without context provider
export const useTheme = () => {
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to dark mode as per app design
  const [isLoading, setIsLoading] = useState(true);

  // Load saved theme preference on component mount
  useEffect(() => {
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('theme_preference');
      if (savedTheme !== null) {
        setIsDarkMode(savedTheme === 'dark');
      }
    } catch (error) {
      console.log('Error loading theme preference:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTheme = async () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    
    try {
      await AsyncStorage.setItem('theme_preference', newTheme ? 'dark' : 'light');
    } catch (error) {
      console.log('Error saving theme preference:', error);
    }
  };

  return {
    isDarkMode,
    toggleTheme,
    isLoading,
    colors: isDarkMode ? darkColors : lightColors,
  };
};

// Dark theme colors (current app theme)
const darkColors = {
  primary: '#000000',
  secondary: '#1A1A1A',
  tertiary: '#333333',
  text: {
    primary: '#FFFFFF',
    secondary: '#CCCCCC',
    tertiary: '#888888',
  },
  accent: '#4A9EFF',
  success: '#00FF88',
  warning: '#FFB800',
  error: '#FF4444',
  border: '#333333',
  shadow: 'rgba(255, 255, 255, 0.1)',
};

// Light theme colors
const lightColors = {
  primary: '#FFFFFF',
  secondary: '#F8F9FA',
  tertiary: '#E9ECEF',
  text: {
    primary: '#000000',
    secondary: '#495057',
    tertiary: '#6C757D',
  },
  accent: '#007BFF',
  success: '#28A745',
  warning: '#FFC107',
  error: '#DC3545',
  border: '#DEE2E6',
  shadow: 'rgba(0, 0, 0, 0.1)',
};
