import type { User, Department } from "../interfaces/type";
import { BaseEmployee } from "./baseEmployee";


export class Manager extends BaseEmployee {
  private teamSize: number;//debes recordar que las propiedades privadas solo se pueden usar dentro de la clase, no en las subclases, ni nada mas

    constructor(user: User, id: number, department: Department, teamSize: number) {//aca si le pasas el department, por que quieres que el usuario pueda decidir en que departamento trabaja el manager
   // TODO: Implementar
      super(user, id, department); 
      this.teamSize = teamSize;
    }

    getDetails(): string {
      // TODO: Retornar información del manager
      return `El marneger ${this.name} con el ID: ${this.id} tiene ${this.age} años, su email es ${this.email}, su género es ${this.gender}, trabaja en el departamento de ${this.department} y tiene un equipo de ${this.teamSize} personas.`;
    }

    calculateSalary(): number {
       // TODO: Salario base 4000 + 300 por cada miembro del equipo
        return 4000 + (300 * this.teamSize);
    }
}