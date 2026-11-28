const prompt = require("prompt-sync")();
const inValor = Number(prompt("Digite o Valor: "));

const valor1 = 1.00;
const valor2 = 1.75;
const valor3 = 3.00;


let troco;
if (inValor < valor1){
    console.log("Valor insuficinte");
    return

} else if (inValor >= valor1 && inValor <=valor2){
    troco = inValor - valor1;
    console.log("Tempo: 30 min");

} else if (inValor >= valor2 && inValor <= valor3){
    troco = inValor - valor2;
    console.log("Tempo: 60 min");

} else {
    troco = inValor - valor3;
    console.log("Tempo: 120 min");
};
console.log(`Troco R$: ${troco.toFixed(2)}`);