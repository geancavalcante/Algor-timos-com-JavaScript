const prompt = require("prompt-sync")();
const ladoA = Number(prompt("Lado A: "));
const ladoB = Number(prompt("Lado B: "));
const ladoC = Number(prompt("Lado C: "));

if (ladoA > (ladoB + ladoC) || ladoB > (ladoA + ladoC) || ladoC > (ladoA + ladoB)){
    console.log("Lados não podem formar um triângulo.");
    return;

}else {
    console.log("Lados podem formar um triângulo.");

    if (ladoA == ladoB && ladoA == ladoC){
        console.log("Tipo: Equilátero");

    } else if (ladoA == ladoB || ladoA == ladoC || ladoB == ladoC){
        console.log("Tipo: Isóciles");

    } else{
        console.log("Tipo: Escaleno");
    };

};

