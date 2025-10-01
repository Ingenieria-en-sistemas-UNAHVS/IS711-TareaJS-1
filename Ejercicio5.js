//Eliminar duplicados por propiedad
const elementos = [
    {id: 1, nombre: "A"},
    {id: 2, nombre: "B"},
    {id: 1, nombre: "A"}
]


function eliminarDuplicados(elementos, propiedad){
    return elementos.filter((e, i) => {
        return elementos.findIndex(el => el[propiedad] === e[propiedad]) === i;
    });
}

const resultado = eliminarDuplicados(elementos, "id");
console.log(resultado)
