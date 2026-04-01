import { ApiResponse } from "./type";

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
