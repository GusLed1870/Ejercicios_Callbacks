/*
1) Definir una función que se llame Calculadora, que reciba un array de números, y
una callback.
A) Pasarle por argumento una función arrow que realice la suma de los elemtos
del array.
B) Pasarle por argumento una función arrow que realice la resta de los elementos
del array.
C) Pasarle por argumento una función arrow que realice la multiplicación de los
elementos


*/

function Calculadora(array, callback) {
    return callback(array);
}   


const suma = (array) => {
    let sumalista=0;
    for (let i = 0; i < array.length; i++) {

        sumalista += array[i];
    }
    return sumalista;
}

const resta = (array) => {
    let restalista = 0;
    for (let i = 0; i < array.length; i++) {
        restalista -= array[i];
    }
    return restalista;
}

const multiplicacion = (array) => {
    let multiplicacionalista = 1;
    for (let i = 0; i < array.length; i++) {
        multiplicacionalista *= array[i];
    }
    return multiplicacionalista;
}


const numeros = [6, 4, 3];

console.log(Calculadora(numeros, suma));    
console.log(Calculadora(numeros, resta));
console.log(Calculadora(numeros, multiplicacion));