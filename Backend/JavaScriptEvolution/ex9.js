const entrada = require("readline-sync");

function Somar(a, b) {
    return (a + b);
};

function Subtrair(a, b) {
    return (a - b);
}
function Multiplicar(a, b) {
    return (a * b);
}
function Dividir(a, b) {
    return (a / b);
}

const a = entrada.questionFloat("Digite a: ");
const b = entrada.questionFloat("Digite b: ");
console.log(`===MENU DE OPERAÇÕES===`);
const resultado1 = Somar(a, b) 
const resultado2 = Subtrair(a,b)
const resultado3 = Multiplicar(a,b)
const resultado4 = Dividir(a, b)
console.log(` ${resultado1}`);
console.log(` ${resultado2}`);
console.log(` ${resultado3}`);
console.log(` ${resultado4}`);

I