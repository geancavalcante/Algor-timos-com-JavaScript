const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener("submit", (e)=> {
    e.preventDefault(e);
    const numero = Number(frm.inNumero.value);

    let temDivisor = false
    for(let i = 2; i <= numero / 2; i++){
    
        if((numero % i == 0)){  
            temDivisor = true
            break
        };
    };
    const resposta = numero > 1 && !temDivisor ? `${numero} é primo` : `${numero} não é primo`;
    resp.innerText = resposta;
    
});