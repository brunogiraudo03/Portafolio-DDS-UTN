const seedrandom = require('seedrandom');

// Inicializar el generador de números aleatorios con la semilla 1763519
const rng = seedrandom('1763519');

// Generar un millón de números aleatorios enteros usando int32
const cantidadNumeros = 1000000;
let numeros = Array.from({ length: cantidadNumeros }, () => rng.int32());

// Contadores de positivos y negativos
let positivos = 0, negativos = 0;
numeros.forEach(num => num >= 0 ? positivos++ : negativos++);

// Contadores de números con restos específicos al dividir por 7
let restoContador = { 0: 0, 3: 0, 5: 0, 6: 0 };
numeros.forEach(num => {
    let resto = Math.abs(num) % 7;
    if (resto in restoContador) restoContador[resto]++;
});

// Arreglo de contadores según el anteúltimo dígito (decenas)
let decenasContador = Array(10).fill(0);
numeros.forEach(num => {
    let anteultimoDigito = Math.abs(Math.floor(num / 10) % 10);
    decenasContador[anteultimoDigito]++;
});

// Valor y posición del menor número
let menorValor = Infinity, posicionMenor = -1;
numeros.forEach((num, index) => {
    if (num < menorValor) {
        menorValor = num;
        posicionMenor = index + 1; // Considerando que la primera posición es 1
    }
});

// Contador de números con el mismo signo que el anterior
let mismoSigno = 0;
for (let i = 1; i < cantidadNumeros; i++) {
    if ((numeros[i] >= 0 && numeros[i - 1] >= 0) || (numeros[i] < 0 && numeros[i - 1] < 0)) {
        mismoSigno++;
    }
}

// Promedio entero de los números con exactamente 6 dígitos
let sumaSeisDigitos = 0, cantidadSeisDigitos = 0;
numeros.forEach(num => {
    if (num >= 100000 && num <= 999999) {
        sumaSeisDigitos += num;
        cantidadSeisDigitos++;
    } else if (num <= -100000 && num >= -999999) {
        sumaSeisDigitos += num;
        cantidadSeisDigitos++;
    }
});
let promedioSeisDigitos = cantidadSeisDigitos > 0 ? Math.round(sumaSeisDigitos / cantidadSeisDigitos) : 0;

// Mostrar resultados
console.log("Cantidad de números positivos:", positivos);
console.log("Cantidad de números negativos:", negativos);
console.log("Cantidad de números con resto 0, 3, 5, 6 al dividir por 7:", restoContador);
console.log("Arreglo de contadores según anteúltimo dígito:", decenasContador);
console.log("Menor valor:", menorValor, "en posición:", posicionMenor);
console.log("Cantidad de números con el mismo signo que el anterior:", mismoSigno);
console.log("Promedio entero de números con exactamente 6 dígitos:", promedioSeisDigitos);