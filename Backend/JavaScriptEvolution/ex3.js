const nomeProduto = "Salgado";    
let precoUnitario = 6.50;               
let quantidadeVendida = 3;             


let valorTotal = precoUnitario * quantidadeVendida;


console.log(`${nomeProduto} | R$ ${precoUnitario.toFixed(2)} | Quantidade: ${quantidadeVendida}`);
console.log(`Total: R$ ${valorTotal.toFixed(2)}`);