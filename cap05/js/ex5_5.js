const frm = document.querySelector("form");
const resp1 = document.querySelector("#outResp1");
const resp2 = document.querySelector("#outResp2");

let listagemContas = "";
let somaContas = 0;
let numeroContas = 0;

frm.addEventListener("submit", (e) => {
    const descricao = frm.inDescricao.value;
    const valor = Number(frm.inValor.value);

    numeroContas++;
    listagemContas += `${descricao} - R$: ${valor.toFixed(2)}\n`;
    somaContas += valor;

    resp1.innerText = `${listagemContas} -------------------------`;
    resp2.innerText = `${numeroContas} Conta(s) - Total R$: ${somaContas.toFixed(2)}`;

    frm.inDescricao.value = "";
    frm.inValor.value = "";
    frm.inDescricao.focus();

    e.preventDefault(e);

  
});