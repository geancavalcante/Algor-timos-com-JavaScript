const frm = document.querySelector("form");
const resp1 = document.querySelector("span");
const resp2 = document.querySelector("pre");

const listaPacientes = [];
let pacienteAtendimento = "";

frm.addEventListener("submit", (e) => {
    const nomePaciente = frm.inPaciente.value;
    listaPacientes.push(nomePaciente);
  
    let lista = "";
    listaPacientes.forEach((paciente, i) => {
        lista += `${i + 1} - ${paciente}\n`;
    });

    


    resp1.innerText = pacienteAtendimento;
    resp2.innerText = lista;

    e.preventDefault();
})

frm.btUrgencia.addEventListener("click", (e) => {
    const nomePaciente = frm.inPaciente.value;
    listaPacientes.unshift(nomePaciente);

    let lista = "";
    listaPacientes.forEach((paciente, i) => lista += `${i + 1} - ${paciente}\n`);

    resp1.innerText = pacienteAtendimento;
    resp2.innerText = lista;

})

frm.btAtender.addEventListener("click", (e) =>{


    if(listaPacientes.length == 0){
        alert("Não há paciente na lista de espera!");
        return;

    };

    const pacineteAtendido = listaPacientes.shift()
    pacienteAtendimento = pacineteAtendido;


    let lista = "";
    listaPacientes.forEach((paciente, i) => {
        lista += `${i + 1} - ${paciente}\n`
    })

    resp1.innerText = pacienteAtendimento
    resp2.innerText = lista
})