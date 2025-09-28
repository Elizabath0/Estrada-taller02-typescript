import { ApiService } from "./Services/ApiService"; 
import { EmployeeService } from "./Services/EmployeeService"; 

async function main(): Promise<void> {
  const apiService = new ApiService();
  const employeeService = new EmployeeService(apiService);

  await employeeService.loadEmployeesFromApi();

  const employees = employeeService.getAllEmployees();
  console.log("=== SISTEMA DE EMPLEADOS ===");

  employees.forEach(emp => {
    console.log(emp.getDetails());
    console.log(`Salario: ${emp.calculateSalary()}`);
    console.log("---------------------------");
  });
}

main();
