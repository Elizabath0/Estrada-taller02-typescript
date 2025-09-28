import { type User, Department } from "../interfaces/type.ts";
import { BaseEmployee } from "./baseEmployee";

export class Developer extends BaseEmployee {//hereda de BaseEmployee con el extends
    private programmingLanguages: string[];
    
    constructor(user: User, id: number, languages: string[]) {// aca tengo que recibir un user: User, por que la clase padre lo necesita, aparte ya sabes que :User es una interfaz,
      // TODO: Implementar - siempre será del departamento IT
      super(user,id, Department.IT);//con super le paso los parametros que necesita la clase padre BaseEmployee, puedes ver que no le pase el enum Department, por que ya se que siempre sera IT, por que asi lo inialice, debes recordar que el constructor de BaseEmployee necesita un user: User, un id:number y un department: Department, no te puedes saltar ninguno, si los puedes modificar, pero no saltar
      this.programmingLanguages = languages;
      }

    getDetails(): string {
       // TODO: Retornar información del desarrollador
      return `El desarrollador ${this.name} (ID: ${this.id}) tiene ${this.age} años, su email es ${this.email}, su género es ${this.gender}, trabaja en el departamento de ${this.department} y conoce los siguientes lenguajes de programación: ${this.programmingLanguages.join(", ")}.`;
    }
    
    calculateSalary(): number {
       // TODO: Salario base 3000 + 200 por cada lenguaje
      return 3000 + (200 * this.programmingLanguages.length);
    }
}

