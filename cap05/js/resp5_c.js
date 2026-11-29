const prompt = require("prompt-sync")();
const inNumero = Number(prompt("Número:"));

let i = 1;
let soma = 0;
let acumualador = "";

do{
    if(inNumero % i == 0){
        soma += i;
        acumualador = soma == inNumero ? acumualador += i : acumualador += i + ",";
    };
    i++

} while((soma < inNumero));

const resposta = soma == inNumero ? `${inNumero} é um Número Perfeito` : `${inNumero} Não é um Número Perfito`;
console.log(`\nDivisores do ${inNumero}:`+acumualador + ` Soma:${soma}`);
console.log(resposta);