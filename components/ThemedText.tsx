import { useThemeContext } from '@/context/ThemeContext';
import React from 'react';
import { StyleProp, Text, TextProps, TextStyle } from 'react-native';

type TextType = 'default' | 'title' | 'subtitle' | 'caption' | 'button';

interface ThemedTextProps extends TextProps {
  type?: TextType;
  lightColor?: string;
  darkColor?: string;
  style?: StyleProp<TextStyle>;
}

export function ThemedText({ 
  type = 'default', 
  lightColor, 
  darkColor, 
  style, 
  ...rest 
}: ThemedTextProps) {
  const { theme, colors } = useThemeContext();
  const color = theme === 'light' 
    ? lightColor || colors.text 
    : darkColor || colors.text;

  const typeStyles = {
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color,
    },
    subtitle: {
      fontSize: 18,
      color: colors.textSecondary,
    },
    caption: {
      fontSize: 14,
      color: colors.textSecondary,
    },
    button: {
      fontSize: 16,
      fontWeight: '500',
      color: colors.buttonText,
    },
    default: {
      color,
    }
  };

  return <Text style={[typeStyles[type], style]} {...rest} />;
}