//Contar cuantas veces aparece cada elemento

const palabras = ['hola', 'adios', 'hola', 'gracias', 'hola', 'gracias']

function contarPalabras(palabras){
    resultado = {};
    
    palabras.forEach(elem => {
        if(resultado[elem]){
            resultado[elem]++;
        }else{
            resultado[elem] = 1;
        }
    })
    return resultado;
}

console.log(contarPalabras(palabras))