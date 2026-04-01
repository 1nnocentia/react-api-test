import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import ReloadButton from "../components/customButton";
import fetchEmployees from "../service";
import styles from "../style";

export default function Index() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchEmployees();
      setEmployees(data);
    } catch (error) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>Employee List</Text>
        <View style={styles.reloadButtonContainer}>
          <ReloadButton
            label="Refresh"
            onPress={fetchEmployees}
            isLoading={loading}
          />
        </View>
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
      ) : employees.length > 0 ? (
        <FlatList
          data={employees}
          keyExtractor={(item) => item.id.toString()}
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
      ) : (
        <View style={styles.bodyContainer}>
          <Text style={styles.loadingText}>No employees found.</Text>
        </View>
      )}
    </View>
  );
}
