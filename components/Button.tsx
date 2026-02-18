import React from 'react';
import { StyleProp, Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  disabled?: boolean;  // ← Agrega esta línea
}

export default function Button({ 
  title, 
  onPress, 
  style, 
  textStyle,
  disabled = false  
}: ButtonProps) {
  return (
    <TouchableOpacity 
      onPress={onPress} 
      style={[style, disabled && { opacity: 0.5 }]} 
      disabled={disabled}  
    >
      <Text style={textStyle}>{title}</Text>
    </TouchableOpacity>
  );
}