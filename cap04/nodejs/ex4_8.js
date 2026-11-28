const prompt = require("prompt-sync")();
const valor = Number(prompt("Valor da Compra: "));

let numParcelas;
let valorParcelado;

numParcelas = Math.floor(valor / 20);
numParcelas = numParcelas == 0 ? 1 : numParcelas > 6 ? 6 : numParcelas;
valorParcelado = valor / numParcelas;

console.log(`Pode pagar em ${numParcelas}x de R$ ${valorParcelado.toFixed(2)}`);


