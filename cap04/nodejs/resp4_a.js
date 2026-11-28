const prompt = require("prompt-sync")();
const numero = Number(prompt("Digite um número: "));

console.log("\nif...else:")
if (numero % 2 == 0){
    console.log(`${numero} é par\n`);

} else {
    console.log(`${numero} é impar\n`);
}; 

console.log("ternário:")
resultado = numero % 2 == 0 ? `${numero} é par\n` : `${numero} é impar\n`;
console.log(resultado)

