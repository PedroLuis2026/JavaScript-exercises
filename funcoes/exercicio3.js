function calcularIMC(peso, altura){
    imc = peso / (altura ** 2)
    return imc
}

function classificarIMC(imc){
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
}

function main(){
    let peso = 90.1
    let altura = 1.72
    
    calcularIMC
}