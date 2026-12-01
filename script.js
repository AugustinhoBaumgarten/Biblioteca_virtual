let cadastrarBotao  = document.getElementById("cadastrarBotao");
let entrarBotao = document.getElementById("entrarBotao");
let botaoEnviar = document.getElementById("botaoEnviar");
let botaoLogar = document.getElementById("botaoLogar");

let formulario = document.getElementById("formulario");
let formularioEntrar = document.getElementById("formularioEntrar");

let nomeInput = document.getElementById("nome-input")
let telefoneInput = document.getElementById("telefone-input")
let emailInput = document.getElementById("email-input")
let senhaInput = document.getElementById("senha-input")

let inputEntrarEmail = document.getElementById("inputEntrarEmail")
let inputEntrarSenha = document.getElementById("inputEntrarSenha")

let feedback = document.getElementById("feedback");

cadastrarBotao.addEventListener("click", function(){
    if(formularioEntrar.style.display === "flex"){
        formularioEntrar.style.display = "none";
        botaoLogar.style.display = "none";
    }/*confere se o formulario de entrar ta aberto e fecha*/
    if(formulario.style.display === "none"){
        formulario.style.display = "flex";
        botaoEnviar.style.display = "flex";
    }else{
        formulario.style.display = "none";
        botaoEnviar.style.display = "none";
    }


});

entrarBotao.addEventListener("click", function(){
    if(formulario.style.display === "flex"){
        formulario.style.display = "none";
        botaoEnviar.style.display = "none";
    }
    if(formularioEntrar.style.display === "none"){
        formularioEntrar.style.display = "flex";
        botaoLogar.style.display = "flex";
    }else{
        formularioEntrar.style.display = "none";
        botaoLogar.style.display = "none";
    }
});

/*CORRIGIR COR PARAGRAFO FEEDBACK DO CADASTRAR E COLOCAR FEEDBACK NO ENTRAR */

botaoEnviar.addEventListener("click", function(){
    if(nomeInput.value === "" || telefoneInput.value === "" || emailInput.value === "" || senhaInput.value === ""){
        feedback.style.color = "red";
        feedback.innerText = "**PREENCHA TODOS CAMPOS**";
    }else{
        feedback.value = ""
        feedback.style.color= "color: rgb(2, 100, 6)";
        feedback.innerText = "Formulário enviado com sucesso!";
    }
})