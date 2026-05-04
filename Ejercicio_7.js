/*
7) Crear una función que se llame buscador, que reciba un array con nombres de alumnos y un
nobre a buscar, y diga si encuentra el nombre en la lista.


*/

function buscador(lista, nombre) {
    for (let i = 0; i < lista.length; i++) {
        if (lista[i] === nombre) {
            return "El nombre SE encuentra en la lista.";
        }
    }
    return "El nombre NO se encuentra en la lista.";
}   

  
const alumnos = ["Gus", "Damian", "Ledesma"];
const nombreABuscar = "Gus";
const resultado = buscador(alumnos, nombreABuscar);
console.log(resultado); 