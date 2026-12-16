// Receba nome e média. Use if, else if e else: de 70 a 100, aprovado; de 50 a menos de 70, recuperação; de
// 0 a menos de 50, reprovado. Fora de 0 a 100, nota inválida.
const entrada = require('readline-sync');

const nome = entrada.question("Nome do Aluno(a):") 
const n1 = entrada.questionFloat("Nota 1: ");
const n2 = entrada.questionFloat("Nota 2: ");
const n3 = entrada.questionFloat("Nota 3: ");
const n4 = entrada.questionFloat("Nota 4: ");

const media = (n1 + n2 + n3 + n4) / 4;



if (media >= 70 && media <= 100) {
    console.log(`Media: ${media} -> aprovado! 🎉`);
} else if (media >= 50 && media < 70) {
    console.log(`Media: ${media} -> recuperacao ⚠️`);
} else if (media >=0 && media <=50){
    console.log(`Media: ${media} -> reprovado ❌`);
} else {
    console.log(`nota invalida`)
}