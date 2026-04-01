import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import ReloadButton from "../components/customButton";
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
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>Employee List</Text>
        <ReloadButton label="Refresh" />
      </View>
      {loading ? (
        <View style={styles.bodyContainer}>
          <ActivityIndicator size="large" color="#2a623d" />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      ) : error ? (
        <View style={styles.bodyContainer}>
          <Text style={styles.loadingText}>Error fetching data.</Text>
        </View>
      ) : (
        <FlatList
          data={employees}
          keyExtractor={(employee) => employee.id.toString()}
          renderItem={({ item: employee }) => (
            <View style={{ marginBottom: 16 }}>
              <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                {employee.employee_name}
              </Text>
              <Text>Age: {employee.employee_age}</Text>
              <Text>Salary: ${employee.employee_salary}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}
