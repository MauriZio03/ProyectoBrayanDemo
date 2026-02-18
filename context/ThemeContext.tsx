import AsyncStorage from '@react-native-async-storage/async-storage';
import { DarkTheme, DefaultTheme, Theme } from '@react-navigation/native';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';

const AppColors = {
  light: {
    background: '#F4F9F4',          // Blanco verdoso muy suave
    headerBackground: '#FFFFFF',
    cardBackground: '#FFFFFF',

    text: '#1E2D24',                // Verde oscuro casi negro
    textSecondary: '#5F7A6D',

    primary: '#1B8F4D',             // Verde principal
    buttonBackground: '#1B8F4D',
    buttonText: '#FFFFFF',

    success: '#27AE60',             // Verde éxito
    warning: '#F39C12',
    danger: '#D64541',              // Rojo elegante

    icon: '#4F5B57',
    border: '#DDE6E1',

    tabBarBackground: '#FFFFFF',
    tabBarActiveTint: '#1B8F4D',
    tabBarInactiveTint: '#8E8E93',
    tabBarLabelActive: '#1B8F4D',
    tabBarLabelInactive: '#8E8E93',
  },
  dark: {
    background: '#121A16',          // Negro con toque verde
    headerBackground: '#18231E',
    cardBackground: '#1E2A24',

    text: '#E8F5EC',
    textSecondary: '#A8C1B3',

    primary: '#2ECC71',             // Verde brillante
    buttonBackground: '#2ECC71',
    buttonText: '#0F1A14',

    success: '#27AE60',
    warning: '#F1C40F',
    danger: '#E74C3C',              // Rojo fuerte controlado

    icon: '#A0B7AB',
    border: '#2A3A33',

    tabBarBackground: '#18231E',
    tabBarActiveTint: '#2ECC71',
    tabBarInactiveTint: '#7D8F86',
    tabBarLabelActive: '#FFFFFF',
    tabBarLabelInactive: '#7D8F86',
  },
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