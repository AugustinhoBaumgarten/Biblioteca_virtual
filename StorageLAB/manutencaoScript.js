let servico = document.getElementById("servico");
let quilometragem = document.getElementById("quilometragem");
let btnRegistrar = document.getElementById("btnRegistrar");
let btnLimpar = document.getElementById("btnLimpar");
let listaServicos = document.getElementById("listaServicos");

listaTotal = []

btnRegistrar.addEventListener("click", function(){
    let valorServico = servico.value.trim();
    let valorKm = Number(quilometragem.value);

    if(valorServico === 0 || valorKm <= 0){
        alert("Preencha os campos (serviço e quilometragem)")
        return;
    }

    let novoServico = {
        servicoManutecao: valorServico,
        km: valorKm
    };

    listaTotal.push(novoServico);

    listaTotalConverStr = JSON.stringify(listaTotal);

    localStorage.setItem("")
});