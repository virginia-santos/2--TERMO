const entrada = require("readline-sync");

const alunos = [];

for (let i = 0; i < 5; i++) {
    const nome = entrada.question(`Digite o nome do aluno ${i + 1}: `);
    alunos.push(nome);
}

console.log("\n=== ALUNOS ===");

for (let i = 0; i < alunos.length; i++) {
    console.log(`${i + 1} - ${alunos[i]}`);
}