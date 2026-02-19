import AsyncStorage from '@react-native-async-storage/async-storage';
import { DarkTheme, DefaultTheme, Theme } from '@react-navigation/native';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';

const AppColors = {
  light: {
    background: '#FFF6F3',          // Blanco cálido muy suave
    headerBackground: '#FFFFFF',
    cardBackground: '#FFFFFF',

    text: '#1A1A1A',
    textSecondary: '#5A5A5A',

    primary: '#D62828',             // Rojo corporativo elegante
    accent: '#FF551E',              // Naranja del logo
    buttonBackground: '#D62828',
    buttonText: '#FFFFFF',

    success: '#2E7D32',
    warning: '#F9A825',
    danger: '#B00020',

    icon: '#444444',
    border: '#E6E6E6',

    tabBarBackground: '#FFFFFF',
    tabBarActiveTint: '#D62828',
    tabBarInactiveTint: '#9E9E9E',
  },
  dark: {
    background: '#0D0D0D',          // Negro elegante
    headerBackground: '#141414',
    cardBackground: '#1C1C1C',

    text: '#FFFFFF',
    textSecondary: '#B3B3B3',

    primary: '#FF3B30',             // Rojo vibrante premium
    accent: '#FF551E',              // Naranja del logo
    buttonBackground: '#FF3B30',
    buttonText: '#FFFFFF',

    success: '#4CAF50',
    warning: '#FBC02D',
    danger: '#FF5252',

    icon: '#CCCCCC',
    border: '#2A2A2A',

    tabBarBackground: '#141414',
    tabBarActiveTint: '#FF3B30',
    tabBarInactiveTint: '#777777',
  }

};

type ThemeContextType = {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  isDarkMode: boolean;
  colors: typeof AppColors.light;
  navigationTheme: Theme;
  isLoading: boolean;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Clave para almacenar el tema en AsyncStorage
const THEME_STORAGE_KEY = 'user_theme_preference';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemTheme = useColorScheme();
  const [userTheme, setUserTheme] = useState<'light' | 'dark' | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar el tema guardado al inicializar
  useEffect(() => {
    loadSavedTheme();
  }, []);

  const loadSavedTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme) {
        setUserTheme(savedTheme as 'light' | 'dark');
      }
    } catch (error) {
      console.error('Error loading saved theme:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveTheme = async (theme: 'light' | 'dark') => {
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  };

  const theme = userTheme ?? systemTheme ?? 'light';
  const isDarkMode = theme === 'dark';
  const colors = AppColors[theme];

  const customDefaultTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: colors.background,
      card: colors.cardBackground,
      text: colors.text,
      border: colors.border,
      primary: colors.primary,
    },
  };

  const customDarkTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: colors.background,
      card: colors.cardBackground,
      text: colors.text,
      border: colors.border,
      primary: colors.primary,
    },
  };

  const navigationTheme = isDarkMode ? customDarkTheme : customDefaultTheme;

  const toggleTheme = () => {
    const newTheme = isDarkMode ? 'light' : 'dark';
    setUserTheme(newTheme);
    saveTheme(newTheme);
  };

  // Función para resetear el tema al del sistema
  const resetToSystemTheme = () => {
    setUserTheme(null);
    AsyncStorage.removeItem(THEME_STORAGE_KEY);
  };

  return (
    <ThemeContext.Provider value={{
      theme,
      toggleTheme,
      isDarkMode,
      colors,
      navigationTheme,
      isLoading
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeContext() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within a ThemeProvider');
  }
  return context;
}

export function useThemeColors() {
  const { colors } = useThemeContext();
  return colors;
}