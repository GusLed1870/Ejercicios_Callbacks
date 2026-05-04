/*
4) Crear una función lambda por expresión que se llame autosuma, recibe un parámetro que
es un array de números y retorna la suma del total de los números (utilizar foreach para
recorrer el array)

*/

const autosuma = (numeros) => {
    let suma = 0;
    numeros.forEach((numero) => {
        suma += numero;
    });
    return suma;
};

console.log(autosuma([1, 2, 3, 4, 5])); 
