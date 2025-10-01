// Filtrar objetos por multiples condiciones
const productos = [ 
    { nombre: 'Camisa', categoria: 'ropa', stock: 10 }, 
    { nombre: 'Pantalón', categoria: 'ropa', stock: 0 }, 
    { nombre: 'Televisor', categoria: 'electrónica', stock: 5 } ];

function filtrarDisponible(productos, categoria){
    return productos.filter(pro => {
        return pro.categoria === categoria && pro.stock > 0;
    })
}

console.log(filtrarDisponible(productos, 'ropa'))