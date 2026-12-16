const entrada = require("readline-sync");

const notas = [];

for (let i = 0; i < 5; i++) {
    const notas = entrada.questionFloat(`Digite sua nota: ${i + 1}: `);
    notas.push(notas);
}

for (let i = 0; i < notas.length; i++) {
    console.log(`${i + 1} - ${alunos[i]}`);
}

function