const prompt = require("prompt-sync")();
const numero = Number(prompt("Número (centena): "));

if(numero < 100 || numero >= 1000){
    console.log("Erro...deve ser uma centena");
    return
};

const centena = Math.floor(numero * 0.01);
const dezena = Math.floor((numero % 100) / 10) * 10;
const sobra = Math.floor(numero % 100) % 10;
const valor = (sobra * 100) + (dezena + centena);

console.log(`Invertido: ${valor}`);






