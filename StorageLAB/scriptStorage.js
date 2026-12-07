const input = document.getElementById("anotacaoInput");
const salvarBtn = document.getElementById("salvarBtn");
const limparBtn = document.getElementById("limparBtn");
const saida = document.getElementById("saidaTexto");


salvarBtn.addEventListener("click", function () {
    const texto = input.value;
    localStorage.setItem("anotacao", texto);
    const dados = {
    texto: texto,
    salvoEm: new Date().toLocaleTimeString("pt-BR")
};
localStorage.setItem("anotacaoObj", JSON.stringify(dados));
    const salvo = localStorage.getItem("anotacao");
    saida.innerText = salvo;
});

const salvoInicial = localStorage.getItem("anotacao");
if(salvoInicial) {
    saida.innerText = salvoInicial;
}

limparBtn.addEventListener("click", function () {
    localStorage.removeItem("anotacao");
    saida.innerText = "nada ainda";
});

const objSalvoTexto = localStorage.getItem("anotacaoObj");
if(objSalvoTexto) {
    const dadosObj = JSON.parse(objSalvoTexto);
    saida.innerText = dadosObj.texto + "(às " + dadosObj.salvoEm + ")";
}
