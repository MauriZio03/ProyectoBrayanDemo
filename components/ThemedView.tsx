import { useThemeContext } from '@/context/ThemeContext';
import React from 'react';
import { StyleProp, View, ViewProps, ViewStyle } from 'react-native';

interface ThemedViewProps extends ViewProps {
  lightColor?: string;
  darkColor?: string;
  style?: StyleProp<ViewStyle>;
}

export function ThemedView({ 
  lightColor, 
  darkColor, 
  style, 
  ...rest 
}: ThemedViewProps) {
  const { theme, colors } = useThemeContext();
  const backgroundColor = theme === 'light' 
    ? lightColor || colors.cardBackground 
    : darkColor || colors.cardBackground;

  return <View style={[{ backgroundColor }, style]} {...rest} />;
}