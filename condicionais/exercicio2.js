const precoEtanol = 3.94;
const precoGasolina = 6.85;
const precoDiesel = 6.12;

let carro = "diesel";
const gastoPorKm = 7.6;
const corrida = 1854;

let gastoTotal = 0
let precoFinal = 0

if (carro === "etanol"){    
    gastoTotal = corrida / gastoPorKm;
    precoFinal = precoEtanol * gastoTotal;
}
else if (carro === "gasolina"){
    gastoTotal = corrida / gastoPorKm;
    precoFinal = precoGasolina * gastoTotal;
}
else{
    gastoTotal = corrida / gastoPorKm;
    precoFinal = precoDiesel * gastoTotal;
}

console.log(`O gasto total de ${carro} foi de R$${precoFinal.toFixed(2)}`)