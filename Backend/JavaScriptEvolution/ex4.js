// 
const entrada = require('readline-sync');

const nomeAluno = entrada.question("Digite seu nome:");
const nt1 = entrada.questionFloat("Digite a primeira nota:");
const nt2 = entrada.questionFloat("Digite a segunda nota:")
const nt3 = entrada.questionFloat("Digite a terceira nota:");
const nt4 = entrada.questionFloat("Digite a quarta nota:");

const media = (nt1 + nt2 + nt3 + nt4) / 4 ;

console.log(`${nomeAluno} | ${nt1}, ${nt2}, ${nt3}, ${nt4} -> Media: ${media.toFixed(2)}`);