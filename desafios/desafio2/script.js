// cargar archivo json en memoria

const personas = require('./personas.json');

// Calcular el promedio entero de las edades de todas las personas del archivo

function calcularPromedio(personas) {
    let suma = 0;
    let cantidad = 0;
    for (let i = 0; i < personas.length; i++) {
        suma += personas[i].edad;
        cantidad += 1;
    }
    let promedio = suma / cantidad;
    console.log(promedio);
    return promedio;
}

// Informar el Nombre y Apellido de la persona más joven del conjunto 
// (si hubiere más de una persona con esa misma edad debe informar la primera que aparezca en el archivo).

function informarPersonaMasJoven(personas) {
    let personaMasJoven = personas[0];
    for (let i = 0; i < personas.length; i++) {
        if (personas[i].edad > personaMasJoven.edad) {
            personaMasJoven = personas[i];
        }
    }
    console.log(`La persona más joven del conjunto es ${personaMasJoven.nombre} ${personaMasJoven.apellido}`);
    return personaMasJoven;
}


// Informar los Nombres separados por coma ", " de todas las personas con apellido GOMEZ, 
// ordenados alfabéticamente.

function informarGomez(personas) {
    let gomez = [];
    for (let i = 0; i < personas.length; i++) {
        if (personas[i].apellido === 'GOMEZ') {
            gomez.push(personas[i].nombre);
        }
    }
    gomez.sort();
    console.log(gomez.join(', '));
    return gomez;
}

// Suma de las edades de aquellas personas cuyo nombre tenga una 
// longitud par y el  apellido una longitud impar

function sumaParImpar(personas) {
    let suma = 0;
    for (let i = 0; i < personas.length; i++) {
        if (personas[i].nombre.length % 2 === 0 && personas[i].apellido.length % 2 !== 0) {
            suma += personas[i].edad;
        }
    }
    console.log(suma);
    return suma;
}

// Construir una funcionalidad que genere un objeto en su notación JSON que contenga los 
// siguientes atributos o propiedades:
//  - mayores: cantidad de personas con edad > 18
//  - menores: cantidad de personas con edad <= 18
//  - primeraMitad: cantidad de personas cuyo apellido comienza con A-L
//  - segundaMitad: cantidad de personas cuyo apellido comienza con M-Z

function generarNotacion(personas) {
    let mayores = 0;
    let menores = 0;
    let primeraMitad = 0;
    let segundaMitad = 0;
    for (let i = 0; i < personas.length; i++) {
        if (personas[i].edad > 18) {
            mayores += 1;
        } else {
            menores += 1;
        }
        if (personas[i].apellido >= "A" && personas[i].apellido <= "L") {
            primeraMitad += 1;
        }
        if (personas[i].apellido >= "M" && personas[i].apellido <= "Z") {
            segundaMitad += 1;
        }
    }
    const notacion = {
        mayores,
        menores,
        primeraMitad,
        segundaMitad
    };
    console.log(notacion);
    return notacion;
}

// Construir una funcionalidad que genere un objeto en su notación JSON que contenga los 
// siguientes atributos, cuyos valores deben ser la cantidad de personas correspondientes a cada apellido:
//  - CASTILLO
//  - DIAZ
//  - FERRER
//  - PINO
//  - ROMERO

function generarNotacion2(personas) {
    let castillo = 0;
    let diaz = 0;
    let ferrer = 0;
    let pino = 0;
    let romero = 0;
    for (let i = 0; i < personas.length; i++) {
        if (personas[i].apellido === "CASTILLO") {
            castillo += 1;
        }
        if (personas[i].apellido === "DIAZ") {
            diaz += 1;
        }
        if (personas[i].apellido === "FERRER") {
            ferrer += 1;
        }
        if (personas[i].apellido === "PINO") {
            pino += 1;
        }
        if (personas[i].apellido === "ROMERO") {
            romero += 1;
        }
    }
    const notacion = {
        "CASTILLO": castillo,
        "DIAZ": diaz,
        "FERRER": ferrer,
        "PINO": pino,
        "ROMERO": romero
    };
    console.log(notacion);
    return notacion;
}

calcularPromedio(personas);
informarPersonaMasJoven(personas);
informarGomez(personas);
sumaParImpar(personas);
generarNotacion(personas);
generarNotacion2(personas);
