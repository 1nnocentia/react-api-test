import { useEffect, useState } from "react";
import { Text, View } from "react-native";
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
      </View>

      {/* {loading && <Text>Loading...</Text>}
      {error && <Text>Error fetching data.</Text>}
      {!loading && !error && (
        <ScrollView>
          {employees.map((employee) => (
            <View key={employee.id}>
              <Text>{employee.employee_name}</Text>
              <Text>Age: {employee.employee_age}</Text>
              <Text>Salary: ${employee.employee_salary}</Text>
            </View>
          ))}
        </ScrollView>
      )} */}
    </View>
  );
}
