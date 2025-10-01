//Agrupas elementos por propiedad
const datos = [ 
    { categoria: 'fruta', nombre: 'manzana' }, 
    { categoria: 'verdura', nombre: 'zanahoria' }, 
    { categoria: 'fruta', nombre: 'banana' }, 
    { categoria: 'verdura', nombre: 'lechuga' } 
];

function agruparPorPropiedad(datos, categoria){
    resultados = {};

    datos.forEach(dato => {
        const key = dato[categoria];
        if(!resultados[key]){
            resultados[key] = [];
        }
        resultados[key].push(dato);
    });

    return resultados;

}

console.log(agruparPorPropiedad(datos, 'categoria'));