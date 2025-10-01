//Verificar si todos lo elementos cumplen la condición

const edades = [19, 25, 32, 17];

function verificarMayoresEdad(edades){
    return edades.every(elem => elem >= 18);
}

console.log(verificarMayoresEdad(edades))