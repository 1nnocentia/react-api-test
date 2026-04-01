import React from "react";
import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";
import styles from "../style";

interface ButtonProps extends TouchableOpacityProps {
  title: string;
}

export default function CustomButton({ title, style, ...props }: ButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.buttonStyle, style]}
      accessibilityRole="button"
      {...props}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}
