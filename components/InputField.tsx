import { useThemeColors } from '@/context/ThemeContext';
import React from 'react';
import { StyleProp, TextInput, TextStyle } from 'react-native';

interface InputFieldProps {
  placeholder?: string;
  secureTextEntry?: boolean;
  style?: StyleProp<TextStyle>;
  placeholderTextColor?: string;
  onChangeText?: (text: string) => void;
}

const InputField: React.FC<InputFieldProps> = ({ 
  placeholder, 
  secureTextEntry, 
  style, 
  placeholderTextColor,
  onChangeText 
}) => {
  const colors = useThemeColors();
  
  return (
    <TextInput
      style={[{
        color: colors.text,
        borderBottomColor: colors.border,
      }, style]}
      placeholder={placeholder}
      placeholderTextColor={placeholderTextColor || colors.textSecondary}
      secureTextEntry={secureTextEntry}
      onChangeText={onChangeText}
    />
  );
};

export default InputField;