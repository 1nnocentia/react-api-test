import { ApiResponse, Employee } from "./type";

const fetchEmployees = async (): Promise<Employee[]> => {
  const response = await fetch(
    "https://dummy.restapiexample.com/api/v1/employees",
  );
  if (!response.ok) {
    const errorText = await response.text();
    console.error("Server returned an error:", response.status, errorText);
    throw new Error(`Server Error: ${response.status}`);
  }
  const json: ApiResponse = await response.json();
  return json.data;
};

export default fetchEmployees;
