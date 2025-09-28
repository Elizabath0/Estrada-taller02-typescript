import type { User } from "../interfaces/type";

type TraerUsuariosApi = {//entonces las propiedades aca deben llamarce igual que como las tienes en el api para poder extraerlas correctamente, por eso usas el type ya este te permite extraer solo las propiedades que necesitas y no todas como en la interfaz esta te da error, ya con la interzas tu modificas como quieres que se llamen las propiedades y se vea todo
   id: number;
   firstName?: string;
   lastName?: string;
   age?: number;
   email?: string;
   gender?: string;
}

export class ApiService {
   private mapeaUser(apiUser: TraerUsuariosApi): User {//esta funcion recibe el api con el parametro apiUser con el formato de type TraerUsuariosApi y lo mapea a la interfaz User por que va ser tipo de User
      const fullName = `${apiUser.firstName ?? ''} ${apiUser.lastName ?? ''}`.trim();//el ?? es para que si es null o undefined le asigne el valor de la derecha si no toma el de la izquierda nomalmente y el trim es para quitar los espacios en blanco al inicio y al final
   
      return{
         name: fullName,
         age: apiUser.age ?? 0,
         email: apiUser.email ?? '',
         gender: apiUser.gender ?? 'unknown',

      }
}

   private apiUrl = "https://dummyjson.com/users";

   async getUsers(): Promise<User[]> {//aca hacemos una funcion asincrona que devuelve una promesa, aca la puse pero no es necesario el promise, por que el ya sabe que al ser asincrona devuelve una promesa, depues le digo que devuelve un array de User va a tener el formato de la interfaz User cada objeto de ese array
  try {
    const res = await fetch(this.apiUrl);//fetch es una funcion nativa de js que hace peticiones http, que en este caso es get, y recibe como parametro la url a la que quieres hacer la peticion y devuelve una promesa que se resuelve en un objeto Response, esto te tre a toda la informacion de la respuesta, como el status, headers, y el json, etc 
   if (!res.ok) {//res.ok es una propiedad booleana que indica si la respuesta fue exitosa (status en el rango 200-299) entonces si es diferente de ok es por que hubo un error
      console.error("Error al obtener usuarios:", res.status, res.statusText);
      return []; // devolvemos lista vacía si hay error HTTP
   }
   const data = (await res.json()) as { users?: TraerUsuariosApi[] };//.json() es un metodo que devuelve una promesa que se resuelve con el cuerpo de la respuesta parseado como json, y le digo que data va a tener la forma de un objeto parseado  que tiene una propiedad users que es un array de TraerUsuariosApi o puede ser undefined por eso el ?, El objeto que viene del res.json() tendrá una propiedad llamada users, opcional, que si existe será un array de objetos con el formato TraerUsuariosApi”.
   const usersApi = data.users ?? [];
   return usersApi.map(u => this.mapeaUser(u));
  } catch (error) {
   console.error("Error de red o parseo:", error);
   return [];
  }
}

   async getUserById(id: number): Promise<User | null> {
       // TODO: Obtener un usuario específico de la API
      try{
         const respuesta = await fetch(`${this.apiUrl}/${id}`)
            if (!respuesta.ok) {
               if (respuesta.status === 404) return null; // usuario no existe
               console.error("Error al obtener usuario:", respuesta.status, respuesta.statusText);
            return null;
            }
         const data = (await respuesta.json()) as TraerUsuariosApi;
         return this.mapeaUser(data);
      }catch (error){
         console.error("Error de red o parseo:", error);
         return null;

      }
   }
}
