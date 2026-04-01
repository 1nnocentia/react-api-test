import React from "react";
import { Text, TouchableOpacity } from "react-native";
import styles from "../style";

interface ReloadButtonProps {
  label?: string;
}

const ReloadButton = ({ label = "Reload" }: ReloadButtonProps) => {
  const [refreshing, setRefreshing] = React.useState(false);
  const onRefresh = () =>
    React.useCallback(() => {
      setRefreshing(true);
      setTimeout(() => {
        setRefreshing(false);
      }, 2000);
    }, []);
  return (
    <TouchableOpacity
      style={styles.buttonStyle}
      accessibilityRole="button"
      onPress={onRefresh}
    >
      <Text style={styles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );
};

export default ReloadButton;
