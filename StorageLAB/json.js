let campoDescricao = document.getElementById("campoDescricao");
let campoQuantidade = document.getElementById("campoQuantidade");
let campoData = document.getElementById("campoData");
let btnSalvar = document.getElementById("btnSalvar");
let btnLimpar = document.getElementById("btnLimpar");
let resultado = document.getElementById("resultado");


btnSalvar.addEventListener("click", function(){
    let registro = {
        descricao: campoDescricao.value,
        quantidade:Number(campoQuantidade.value),
        data:campoData.value
    };

    let registroJSON = JSON.stringify(registro);
    localStorage.setItem("registroSalvo", registroJSON);


    let objetoRecuperado = JSON.parse(localStorage.getItem("registroSalvo"));
    resultado.innerText = 
    "Descrição:" + objetoRecuperado.descricao +
    " | Quantidade: " + objetoRecuperado.quantidade +
    " | Data: " + objetoRecuperado.data;
});