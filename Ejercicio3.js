// Calcular promedio ponderado
const notas = [
    {valor: 90, peso: 0.5},
    {valor: 80, peso: 0.3},
    {valor: 70, peso: 0.2}
];

function promedioPonderado(notas){
    total = 0;
    notas.forEach(nota => {
        total += nota.valor * nota.peso;
    });
    return total;
}

console.log(promedioPonderado(notas))