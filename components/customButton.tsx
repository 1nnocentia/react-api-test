import React from "react";
import { ActivityIndicator, Text, TouchableOpacity } from "react-native";
import styles from "../style";

interface ReloadButtonProps {
  label?: string;
  onPress?: () => void;
  isLoading?: boolean;
}

const ReloadButton = ({
  label = "Reload",
  onPress,
  isLoading,
}: ReloadButtonProps) => {
  return (
    <TouchableOpacity
      style={styles.buttonStyle}
      accessibilityRole="button"
      onPress={onPress}
      disabled={isLoading}
    >
      {isLoading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text style={styles.buttonText}>{label}</Text>
      )}
    </TouchableOpacity>
  );
};

export default ReloadButton;
