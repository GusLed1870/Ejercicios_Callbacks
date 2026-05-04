/*
6) crear una función lambda que se llame inscribirAlumno, que reciba un array de alumnos y
un nombre, que agregue al alumno en la ultima posición del array.

*/

let inscribirAlumno = (alumnos, nombre) => {
    alumnos.push(nombre);
    return alumnos;
}   


let listaAlumnos = ["GUS", "LED", "DAMI"];
console.log(inscribirAlumno(listaAlumnos, "IRSA")); 