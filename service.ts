import localData from "./data.json";
import { Employee } from "./type";

// const fetchEmployees = async (): Promise<Employee[]> => {
//   const response = await fetch(
//     "https://dummy.restapiexample.com/api/v1/employees",

//   );
//   if (!response.ok) {
//     const errorText = await response.text();
//     console.error("Server returned an error:", response.status, errorText);
//     throw new Error(`Server Error: ${response.status}`);
//   }
//   const json: ApiResponse = await response.json();
//   return json.data;
// };

const fetchEmployees = async (): Promise<Employee[]> => {
  const rawResponse = localData as any;

  const mappedEmployees: Employee[] = rawResponse.data.map((item: any) => {
    return {
      id: item.id,
      employee_name: item.employee_name,
      employee_salary: Number(item.employee_salary),
      employee_age: Number(item.employee_age),
    };
  });

  return mappedEmployees;
};
export default fetchEmployees;
