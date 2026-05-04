/*
5) Crear una función flecha (arrow function) que reciba un nombre, el año de nacimiento, y
retorne un string que diga: “Hola -nombre- este año tenes o cumplis -numero- años”

*/

const saludo = (nombre, anioNacimiento) => {
    const anioActual = new Date().getFullYear();
    const edad = anioActual - anioNacimiento;
        return `Hola ${nombre} este año tenes o cumplis ${edad} años`;
}
console.log(saludo("GUS", 1989));
