let campoDescricao = document.getElementById("campoDescricao");
let campoQuantidade = document.getElementById("campoQuantidade");
let campoData = document.getElementById("campoData");
let btnSalvar = document.getElementById("btnSalvar");
let btnLimpar = document.getElementById("btnLimpar");
let resultado = document.getElementById("resultado");

let salvo = localStorage.getItem("registroSalvo");

if(salvo !== null){
    let objetoRecuperado = JSON.parse(salvo);
    resultado.innerText = 
    "Descrição:" + objetoRecuperado.descricao +
    " | Quantidade: " + objetoRecuperado.quantidade +
    " | Data: " + objetoRecuperado.data;
};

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
    "Descrição: " + objetoRecuperado.descricao +
    " | Quantidade: " + objetoRecuperado.quantidade +
    " | Data: " + objetoRecuperado.data;

    campoDescricao.value = "";
    campoQuantidade.value = "";
    campoData.value = "";
});

btnLimpar.addEventListener("click", function(){
    localStorage.removeItem("registroSalvo");
    campoDescricao.value = "";
    campoQuantidade.value = "";
    campoData.value = "";
    resultado.innerText = "";
});