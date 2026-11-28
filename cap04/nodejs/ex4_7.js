const prompt = require("prompt-sync")();
const numPessoas = Number(prompt("Nº Pessoas: "));
const numPeixes = Number(prompt("Nº Peixes: "));

let valorTotal;
const valorPessoa = numPessoas * 20;

if(numPeixes > numPessoas){
    valorTotal = valorPessoa + ((numPeixes - numPessoas) * 12)
};

console.log(`Pgar R$: ${valorTotal.toFixed(2)}`);
