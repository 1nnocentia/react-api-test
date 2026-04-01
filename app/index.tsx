import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import styles from "../style";
import { ApiResponse, Employee } from "../type";

export default function Index() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  const fetchEmployees = async () => {
    try {
      const response = await fetch(
        "https://dummy.restapiexample.com/api/v1/employees",
      );
      const json: ApiResponse = await response.json();
      setEmployees(json.data);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView>
        <Text>Edit app/index.tsx to edit this screen.</Text>
      </ScrollView>
    </View>
  );
}
