// Define las siguientes interfaces:

   export interface User { //ESto es una interfaz, es un molde para mis demas objetos que si o si deben tener estas propiedades a no ser que tenga un ?, no pueden tener mas propiedades ni menos
    name: string;
    age: number;
    email: string;
    gender: string;
  }

   export interface Employee extends User { //Extiende la interfaz User, por lo que hereda todas sus propiedades de User y ademas agrega las siguientes
    id: number;
    position: string;
    department: string;
    salary: number;
  }

export enum Department {//Enumera los departamentos posibles en una empresa, es decir con enum solo se pueden usar los valores que estan definidos en el enum, ejemplo const dep: Department = Department.IT;
    IT = "IT",
    HR = "HR",
    SALES = "SALES",
    MARKETING = "MARKETING",
}//con enum solo puedes escoger uno de los valores permitidos.