const frm = document.querySelector("form");
const resp1 = document.querySelector("#outResp1");
const resp2 = document.querySelector("#outResp2");
const resp3 = document.querySelector("#outResp3");

const listaNumerosErros = [];
let erros = 0;
let chances = 6;
const numeroEscolhido = Math.floor(Math.random() * 100) + 1;


frm.addEventListener("submit", (e) => {
    e.preventDefault();
    const numeroSorteado = Number(frm.inNumero.value);
    console.log(numeroEscolhido)

    if (numeroSorteado == numeroEscolhido){
        resp1.innerText = "";
        resp2.innerText = "";
        resp3.innerText = "";
        resp3.innerText = `Parabéns! Você acertou!`;
        return;

    }else {

        if (listaNumerosErros.includes(numeroSorteado)){
            resp3.innerText = `Ops...Esse número ja foi utilizado. Tente novamente.`
        } else{

            listaNumerosErros.push(`${numeroSorteado} `)
            chances = chances - 1;
            erros = listaNumerosErros.length

            resp1.innerText = erros;
            resp2.innerText = chances;
            console.log(chances)

            if(chances == 0){
                console.log('OPAS')
                resp1.innerText = erros + ` (${listaNumerosErros})`
                resp3.innerText = `Game Over! Você perdeu suas chances. O número sorteado era ${numeroEscolhido}`;
                return;
            }

            const dica = numeroSorteado > numeroEscolhido ? "Tente um número menor" : "Tente um número maior";
            resp3.innerText = dica;    
        }
    }
})
