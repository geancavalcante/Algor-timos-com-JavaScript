const prompt = require("prompt-sync")();
const inFruta = String(prompt("Frutas: "));
const inNumero = Number(prompt("Número: "));

let respota = "";
for(let i = 1; i < inNumero; i++){
    respota += `${inFruta} * `;
};

console.log(respota + `${inFruta}`);



