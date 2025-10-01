// Copiar y modificar objetos

const persona = {nombre: "Luis", edad: 30};

function modificarPersona(persona, nombre){
    return {nombre: nombre, edad: persona.edad + 1};
}

console.log(modificarPersona(persona, "Carlos"))
console.log(persona)