let nota1 = 7.5;
let nota2 = 7.5;
let nota3 = 7.5;

let aluno = "Pedro"

let media = (nota1 + nota2 + nota3) / 3;

console.log(`A média foi de ${media.toFixed(1)}`)

if (media < 5) {
    console.log(`O aluno ${aluno} foi reprovado.`);
}
else if (media >= 5 && media <= 7) {
    console.log(`O aluno ${aluno} está de recuperação.`);
}
else {
    console.log(`O aluno ${aluno} foi aprovado!`);
}
