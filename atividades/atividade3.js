let metodo = "a";

let valor = 500;
let desconto = 0;
valorFinal = 0;

if (metodo === "Debito") {
    desconto = 0.10;
    valorFinal = valor - (valor * desconto);
}
else if (metodo === "Dinheiro" || metodo === "Pix") {
    desconto = 0.15;
    valorFinal = valor - (valor * desconto);
}
else if (metodo === "Crédito") {
    valorFinal = valor;
}
else {
    desconto = 0.10;
    valorFinal = valor + (valor * desconto);
}

console.log(`O total que você irá pagar do produto será de R$${valorFinal.toFixed(2)}`)