import { ApiService } from "./ApiService"; 
import { BaseEmployee } from "../classes/baseEmployee";
import { Developer } from "../classes/Developer";
import { Manager } from "../classes/Manager";
import { Department } from "../interfaces/type";

export class EmployeeService {
  private employees: BaseEmployee[] = [];
  private idBaseEmployee: number = 1;

  constructor(private apiService: ApiService) {}

  async loadEmployeesFromApi(): Promise<void> {
    try {
      const users = await this.apiService.getUsers();
      const usersSelected = users.slice(0, 3); // tomar hasta 3 usuarios

      this.employees = [];

      usersSelected.forEach((user, index) => {
        let employee: BaseEmployee;

        if (index < 2) {
          // Crear un Developer
          employee = new Developer(user, this.idBaseEmployee++, ["JavaScript", "TypeScript"]);
        } else {
          // Crear un Manager
          employee = new Manager(user, this.idBaseEmployee++, Department.HR, 5); // equipo de ejemplo 5
        }

        this.employees.push(employee);
      });
    } catch (error) {
      console.error("Error al cargar empleados desde la API:", error);
    }
  }

  getEmployeeById(id: number): BaseEmployee | undefined {
    return this.employees.find(e => e['id'] === id);
  }

  getAllEmployees(): BaseEmployee[] {
    return [...this.employees];
  }

  addEmployee(employee: BaseEmployee): void {
    if ((employee as any).id == null) {
      (employee as any).id = this.idBaseEmployee++;
    }
    this.employees.push(employee);
  }
}
