import type { User, Department } from "../interfaces/type";//type, por que estpy inportando una interfaz

export abstract class BaseEmployee {//esta clase es abstracta, no se puede instanciar directamente, solo se puede heredar de ella, puede ser un molde para clases o metodos etc
    protected id: number;//protected Solo puedes acceder a esas propiedades dentro de la clase o desde una subclase.no directamente, ya que son la parte media entre public y private
    protected name: string;
    protected age: number;
    protected email: string;
    protected gender: string;
    protected department: Department;

    constructor(user: User, id: number, department: Department) {//con el user: User le digo que debe ser igual a mi interfaz User
       // TODO: Implementar constructor
        this.id = id;
        this.name = user.name;
        this.age = user.age;
        this.email = user.email;
        this.gender = user.gender;
        this.department  = department;
    }

    abstract getDetails(): string;
    abstract calculateSalary(): number;
}