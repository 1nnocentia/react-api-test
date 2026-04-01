import { getAgeGroupColor } from "@/utils";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import ReloadButton from "../components/customButton";
import fetchEmployees from "../service";
import styles from "../style";

export default function Index() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const highEarner = employees.filter(
    (emp) => Number(emp.employee_salary) > 500000,
  );

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchEmployees();
      setEmployees(data);
    } catch (error) {
      setError(false);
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
            onPress={loadData}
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
      ) : highEarner.length > 0 ? (
        <FlatList
          data={highEarner}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View
              style={[
                styles.card,
                { backgroundColor: getAgeGroupColor(item.employee_age) },
              ]}
            >
              <Text style={styles.cardTextHeader}>{item.employee_name}</Text>
              <View style={styles.cardTextContainer}>
                <Text style={styles.cardText}>Age: </Text>
                <Text style={styles.cardValueText}>{item.employee_age}</Text>
              </View>
              <View style={styles.cardTextContainer}>
                <Text style={styles.cardText}>Salary: </Text>
                <Text style={styles.cardValueText}>
                  ${item.employee_salary}
                </Text>
              </View>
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
