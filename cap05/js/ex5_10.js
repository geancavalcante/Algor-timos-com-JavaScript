const prompt = require("prompt-sync")();
const inValor = Number(prompt(`Valor R$: `));
const inNumParcelas = Number(prompt("Nº de Parcelas: "));

for(let i = 1; i <= inNumParcelas; i++){  
    const valorParcela = Math.floor(inValor / inNumParcelas); 

    if (i == inNumParcelas){
        const centavos = inValor % inNumParcelas;
        const valorTotal = valorParcela + centavos;

        console.log(`${i}º Parcela R$ ${valorTotal.toFixed(2)}`);

    } else{      
        console.log(`${i}º Parcela R$: ${valorParcela.toFixed(2)}`);

    };
   
};

