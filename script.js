let cadastrarBotao  = document.getElementById("cadastrarBotao");
let entrarBotao = document.getElementById("entrarBotao");
let formulario = document.getElementById("formulario");
let formularioEntrar = document.getElementById("formularioEntrar");

cadastrarBotao.addEventListener("click", function(){
    if(formularioEntrar.style.display === "flex"){
        formularioEntrar.style.display = "none"
    }
    if(formulario.style.display === "none"){
        formulario.style.display = "flex";
    }else{
        formulario.style.display = "none";
    }
});

entrarBotao.addEventListener("click", function(){
    if(formulario.style.display === "flex"){
        formulario.style.display = "none"
    }
    if(formularioEntrar.style.display === "none"){
        formularioEntrar.style.display = "flex";
    }else{
        formularioEntrar.style.display = "none";
    }
});