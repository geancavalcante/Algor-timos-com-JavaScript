const prompt = require("prompt-sync")();
const velocidadePermitida = Number(prompt("Digite a Velocidade Permitida: "));
const VelocidadeCondutor = Number(prompt("Digite a Velocidade do Condutor: "));

const multa = (velocidadePermitida * 0.20) + velocidadePermitida;

if (VelocidadeCondutor > velocidadePermitida && VelocidadeCondutor <= multa){
    console.log("Situação: Multa Leve");

} else if (VelocidadeCondutor > multa){
    console.log("Situação: Multa Grave");

} else {
    console.log("Situação: Sem multa");
};