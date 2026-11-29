const prompt = require("prompt-sync")();

do{
    const ano = Number(prompt("Ano: "));
    if (ano == 0){
        break
    };

    switch(ano){
        case 1942:
        case 1946:
            console.log(`Não houve Copa em ${ano} (Segunda Guerra Mundial)`);
            continue;
        
        default:
            if(ano >= 1930 && ano % 4 == 2){
                console.log(`Sim! ${ano} é ano de Copa do Mundo!`);
            } else{
                console.log(`Não...${ano} não é ano de Copa do Mundo.`);
            };
    };

} while(true)
