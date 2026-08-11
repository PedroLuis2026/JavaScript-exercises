const peso = 90;
const altura = 1.72;

let imc = peso / (altura**2);

console.log(`O seu IMC é de ${imc.toFixed(2)}`)

if (imc < 18.5){
    console.log(`Você está abaixo do peso.`);
}

else if (imc >= 18.5 && imc < 25){
    console.log(`Você está no seu peso normal.`);
}

else if (imc >= 25 && imc < 30){
    console.log(`Você está acima do peso.`);
}

else if (imc >= 30 && imc < 40){
    console.log(`Você está na faixa de obesidade.`);
}

else{
    console.log(`Você está na faixa de obesidade grave, se cuide!`);
}