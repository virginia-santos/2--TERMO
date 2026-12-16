// Receba o valor de uma compra. Aplique desconto de 0% abaixo de R$ 100; 5% de R$ 100 a menos de R$
// 300; 10% de R$ 300 a menos de R$ 500; 15% a partir de R$ 500. Mostre valor original, desconto e total.
const entrada = require('readline-sync');

const compra = entrada.questionFloat("Valor Total da Compra: ");



if (compra <=100 ) { 
    console.log(`Compra: R$ ${compra} | Desconto: 0% | Total: `);
} else if (media >= 50 && media < 70) {
    console.log(`Media: ${media} -> recuperacao ⚠️`);
} else if (media >=0 && media <=50){
    console.log(`Media: ${media} -> reprovado ❌`);
} else {
    console.log(`nota invalida`)
}