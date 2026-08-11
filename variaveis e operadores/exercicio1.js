let precoCombustivel = 5.6
const gastoMedioCombustivel = 17
let distanciaViagem = 100

const totalViagem = distanciaViagem / gastoMedioCombustivel
const precoFinal = totalViagem * precoCombustivel

console.log(`O preço final do combustivel foi de R$${precoFinal.toFixed(2)}`)