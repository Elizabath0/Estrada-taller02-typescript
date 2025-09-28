BaseEmployee (clase abstracta)

Qué es:
Es la clase base para todos los empleados. No se puede instanciar directamente, solo heredarla.

Propiedades:

id: identificador del empleado.

name, age, email, gender: información básica del usuario.

department: enum que indica en qué departamento trabaja el empleado.

Métodos abstractos:

getDetails(): devuelve la información del empleado (implementado por subclases).

calculateSalary(): calcula el salario (implementado por subclases).

Para qué sirve:
Sirve como molde para todas las clases de empleados (Developer, Manager) asegurando que todas tengan ciertas propiedades y métodos.

---------------------------------------------------------------

Developer (hereda de BaseEmployee)

Qué es:
Clase que representa a un desarrollador.

Propiedades extra:

programmingLanguages: array con los lenguajes que domina el developer.

Métodos implementados:

getDetails(): devuelve información detallada del developer incluyendo los lenguajes que conoce.

calculateSalary(): calcula su salario base (3000) + 200 por cada lenguaje que domina.

Para qué sirve:
Modela a un developer real dentro del sistema, mostrando detalles específicos de su rol y habilidades.

-------------------------------------------------------------
Manager (hereda de BaseEmployee)

Qué es:
Clase que representa a un manager.

Propiedades extra:

teamSize: número de personas que supervisa.

Métodos implementados:

getDetails(): devuelve información detallada del manager incluyendo tamaño de su equipo.

calculateSalary(): calcula salario base (4000) + 300 por cada miembro del equipo.

Para qué sirve:
Modela a un manager real dentro del sistema, permitiendo calcular su salario y mostrar detalles de su equipo.
-----------------------------------------------------------------------
 ApiService

Qué es:
Servicio encargado de conectarse a la API externa (https://dummyjson.com/users) y obtener usuarios.

Métodos principales:

getUsers(): obtiene todos los usuarios y los transforma a la interfaz User.

getUserById(id): obtiene un usuario específico según su id.

Método privado:

mapeaUser(apiUser): transforma la respuesta de la API en un objeto con la interfaz User.

Para qué sirve:
Centraliza toda la lógica de consumir la API y transformar los datos al formato que usa nuestro sistema de empleados.

-------------------------------------------------------------
EmployeeService

Qué es:
Servicio que gestiona a los empleados del sistema.

Propiedades:

employees: array donde se guardan todos los empleados creados.

idBaseEmployee: contador para asignar ids automáticamente.

Métodos principales:

loadEmployeesFromApi(): obtiene usuarios de ApiService y los convierte en empleados (2 Developers + 1 Manager).

getEmployeeById(id): busca un empleado por su id.

getAllEmployees(): devuelve todos los empleados.

addEmployee(employee): agrega un empleado nuevo al sistema.

Para qué sirve:
Maneja la lógica de negocio de los empleados, como crearlos a partir de los usuarios de la API, buscarlos o agregarlos.

------------------------------------------------------------------------------

 Qué es la Inyección de Dependencias (Dependency Injection)

Es un patrón de diseño que permite entregar las dependencias que una clase necesita desde afuera, en lugar de que la clase las cree por sí misma.

Ventajas:

Facilita probar tu código (puedes reemplazar dependencias con mocks en tests).

Mejora la flexibilidad y mantenimiento del código.

Reduce el acoplamiento entre clases.
-------------------------------------------------
 Dificultades encontradas y cómo se resolvieron

 La verdad, hace como dos semanas desconocía bastante del tema. Sí había escuchado mencionar y leído sobre APIs, pero no había interactuado directamente con ellas, así que era algo completamente nuevo para mí.

También por el lado de TypeScript, tuve que dedicar bastante tiempo a realizar el taller, porque, al igual que con las APIs, no conocía bien las funciones asincrónicas, fetch, promesas ni cómo se maneja el JSON o los status de respuesta. Por eso, al principio me sentía un poco perdida, especialmente con todas las cosas nuevas que trae cada lenguaje.

Sin embargo, me senté a trabajar en el taller y logré completarlo. La verdad, me demoré mucho más tiempo del que quisiera admitir, pero aprendí bastante en el proceso.

Me gustaría practicar más cosas como estas, porque sé que solo con este ejercicio no voy a dominarlo por completo.

El reto más grande hasta ahora, que todavía no me queda muy claro, es la parte del catch. Lo estuve implementando porque me ayudaba a manejar algunos errores, pero aún me resulta un poco confuso.