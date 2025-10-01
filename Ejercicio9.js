//Simular carga con promesa y setTimeout

function cargarDatos(){
    return new Promise((resolve, reject)=>{
        return setTimeout(()=>{
            resolve("Datos cargados correctamente")
        },2000)
    })
}

cargarDatos().then(msj => {
    console.log(msj)
})