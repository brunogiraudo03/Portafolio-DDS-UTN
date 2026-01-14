function contarPosyNe(numeros) {
    let positivos = 0;
    let negativos = 0;
    for (i = 0 ; i < numeros.length ; i++) {
        if (numeros[i] < 0) {negativos++;}
        else if (numeros[i] > 0) {positivos++;}
    }
    return [positivos, negativos];
}

function resto7(numeros) {
    let resto7 = 0;
    for (i = 0 ; i < numeros.length ; i++) {
        if (numeros[i]%7==0 || numeros[i]%7==3 || numeros[i]%7==5 || numeros[i]%7==6){
            resto7++;
        }
    }
    return resto7;
}

function contarIndice (numeros){
    let indice = [0,0,0,0,0,0,0,0,0,0];

    for (i = 0 ; i < numeros.length ; i++) {
        let anteUltimo = Math.abs(numeros[i]) % 100 / 10;
        if (anteUltimo < 0) {anteUltimo = -anteUltimo;}
        anteUltimo = Math.floor(anteUltimo);
        indice[anteUltimo]++;
    }
    return indice;
}

function esMenor(numeros){
    let menor = numeros[0];
    let menorpos = 1;
    for (i = 0 ; i < numeros.length ; i++){
        if (numeros[i] < menor) {
            menor = numeros[i];
            menorpos = i+1;
        }
    }
    return [menor, menorpos];
}

function signoant (numeros){
    let signos = 0;
    let anterior = numeros[0];
    let pos = 0;
    anterior < 0 ? pos = 0 : pos = 1;

    for (i = 1 ; i < numeros.length ; i++) {
        if (pos == 1 && (numeros[i] >= 0)) {
            signos++;
        } else if (pos == 0 && (numeros[i] < 0)) {
            signos++;
        }
        anterior = numeros[i];
        anterior < 0 ? pos = 0 : pos = 1;
        }
    return signos;
}

function seisdigitos (numeros) {
    let contador = 0;
    let sum = 0;
    let promedio = 0;
    for (i = 0 ; i < numeros.length ; i++) {
        /* if ((-1000000 < numeros[i] <= -100000) || (100000 <= numeros[i] < 1000000)) {
            contador++;
            sum += numeros[i];
        } */
       const numString = Math.abs(numeros[i]).toString();
        if (numString.length == 6) {
            contador++;
            sum += numeros[i];
        }
    }
    if (contador > 0){
        promedio = Math.round(sum / contador);
    }
    return promedio;
}

function main(){
    const seedrandom = require('seedrandom');
    const rng = seedrandom(1763519);
    let numeros = [];
    for (i = 0 ; i < 1000000 ; i++) {
        numeros.push(rng.int32());
    }
    rta1 = contarPosyNe(numeros);
    rta3 = contarIndice(numeros);
    rta4 = esMenor(numeros);
    
    console.log (
        `\n
        1 - Positivos: ${rta1[0]} | Negativos: ${rta1[1]} \n
        2 - Resto de 7: ${resto7(numeros)} \n
        3 - Indice: ${rta3} \n
        4 - Mínimo: ${rta4[0]} | Posición: ${rta4[1]} \n
        5 - Números cuyo signo es igual al número anterior: ${signoant(numeros)} \n
        6 - Promedio: ${seisdigitos(numeros)}`);
}

main()