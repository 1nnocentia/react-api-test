import { ApiResponse, Employee } from "./type";

const fetchEmployees = async (): Promise<Employee[]> => {
  const response = await fetch(
    "https://dummy.restapiexample.com/api/v1/employees",
  );
  const json: ApiResponse = await response.json();
  if (json.status !== "success") throw new Error("Failed to load data");
  return json.data;
};

export default fetchEmployees;
