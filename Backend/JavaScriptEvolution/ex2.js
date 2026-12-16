// Solicite dois números. Mostre soma, subtração, multiplicação, divisão e resto. Evite divisão por zero.
const entrada = require('readline-sync');

const n1 = entrada.questionFloat("Digite o primeiro numero:");
const n2 = entrada.questionFloat("Digite o segundo numero:");

const Soma = (n1 + n2);
const Subtracao = (n1 - n2);
const Multiplicacao = (n1 * n2);


if (n2 !== 0) {
  const Divisao = (n1 / n2);
  const Resto = (n1 % n2);
  console.log(`${n1} e ${n2} -> Soma: ${Soma} | Subtracao: ${Subtracao} | Multiplicacao: ${Multiplicacao} | Divisao: ${Divisao.toFixed(2)} | Resto: ${Resto}`);
} else {
   console.log(`${n1} e ${n2} -> Soma: ${Soma} | Subtracao: ${Subtracao} | Multiplicacao: ${Multiplicacao} | Divisao: ERRO (divisao por zero) | Resto: Não foi possivel calcular o resto. Escolha um numero diferente de zero`);
}
