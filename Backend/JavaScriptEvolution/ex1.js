// Solicite nome, idade e cidade. Exiba uma mensagem personalizada com os três dados.
const entrada= require('readline-sync');

const nome = entrada.question("Digite seu nome: ");
const idade = entrada.questionInt("Digite sua idade: ");
const cidade = entrada.question("Digite sua cidade: ");

console.log(`Nome: ${nome} | Idade: ${idade} | Cidade: ${cidade}`);
console.log(`Olá, ${nome}! Voce tem ${idade} anos e mora em ${cidade}`);