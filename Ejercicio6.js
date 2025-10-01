// Combinar dos listas sin repetir elementos

const lista1 = ['manzana', 'banana', 'pera'];
const lista2 = ['pera', 'uva', 'manzana', 'sandia'];

function combinarListasSinRepetir(lista1, lista2){
    const listaCombinada = [...lista1];
    
    lista2.forEach(elem => {
        if(!listaCombinada.includes(elem)){
            listaCombinada.push(elem);
        }
    })
    return listaCombinada;
}

console.log(combinarListasSinRepetir(lista1, lista2));