const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener("submit", (e)=> {
    const numero = Number(frm.inNumero.value);

    let numerosDivisores = 0;
    for(let i = 1; i <= numero; i++){
    
        if((numero % i == 0)){  
            numerosDivisores++;

        } else{
            continue;
        };
    };
    const resposta = numerosDivisores > 2 ? `${numero} não é primo` : `${numero} é primo`;
    resp.innerText = resposta;
    e.preventDefault(e);
});