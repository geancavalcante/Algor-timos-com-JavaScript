const prompt = require("prompt-sync")();

do{
    const inNumChinchilas = Number(prompt("Nº de Chinchilas: "));

    if(inNumChinchilas == 0){
        break
    }

    const inNumAno = Number(prompt("Nº Anos: "));
   
    if(!(inNumChinchilas > 2 || inNumAno < 1)){
        console.log("Número de Chinchilas ou Anos inválidos");
        console.log("Nº Min de Chinchilas: 2\nNº Min de Anos: 1\n");
        continue
    
    } else{

        let numChinchilas = inNumChinchilas;

        console.log(`1 º Anos: ${numChinchilas}`)
        for(let i = 2; i <= inNumAno; i++){
            numChinchilas *= 3
            console.log(`${i}º Anos: ${numChinchilas}`)
        };
    }
} while(true)