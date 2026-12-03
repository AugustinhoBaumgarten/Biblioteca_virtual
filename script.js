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
    feedback.innerText = "";
    if(formularioEntrar.style.display === "flex"){
        formularioEntrar.style.display = "none";
        botaoLogar.style.display = "none";
    }/*confere se o formulario de entrar ta aberto e fecha*/
    if(formulario.style.display !== "flex"){
        formulario.style.display = "flex";
        botaoEnviar.style.display = "flex";
    }else{
        formulario.style.display = "none";
        botaoEnviar.style.display = "none";
    }


});

entrarBotao.addEventListener("click", function(){
    feedback.innerText = "";
    if(formulario.style.display === "flex"){
        formulario.style.display = "none";
        botaoEnviar.style.display = "none";
    }
    if(formularioEntrar.style.display !== "flex"){
        formularioEntrar.style.display = "flex";
        botaoLogar.style.display = "flex";
    }else{
        formularioEntrar.style.display = "none";
        botaoLogar.style.display = "none";

    }
});



botaoEnviar.addEventListener("click", function(){
    if(nomeInput.value === "" || telefoneInput.value === "" || emailInput.value === "" || senhaInput.value === ""){
        feedback.style.color = "red";
        feedback.innerText = "**PREENCHA TODOS CAMPOS**";
    }else{
        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        let emailDigitado = emailInput.value.trim();
        let emailExiste = usuarios.some(function(usuario) {
            return usuario.email === emailDigitado;
    
        });
        if (emailExiste){
            feedback.style.color = "red";
            feedback.innerText = "Este e-mail já está cadastrado!";
            return;
        }
        let novoUsuario = {
            nome: nomeInput.value.trim(),
            telefone: telefoneInput.value.trim(),
            email: emailDigitado,
            senha: senhaInput.value
        };

        usuarios.push(novoUsuario);
        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        nomeInput.value = "";
        telefoneInput.value = "";
        emailInput.value = "";
        senhaInput.value = "";

        feedback.style.color = "rgb(2, 100, 6)";
        feedback.innerText = "Cadastro realizado com sucesso!";

        }
    
  });
botaoLogar.addEventListener("click", function(){
    if(inputEntrarEmail.value === "" || inputEntrarSenha.value === ""){
        feedback.style.color = "red";
        feedback.innerText = "**PREENCHA TODOS CAMPOS**"; 
    }else{
        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        let usuarioEncontrado = usuarios.find(function(usuario){
            return usuario.email === inputEntrarEmail.value.trim() && usuario.senha === inputEntrarSenha.value;
        });

        if (!usuarioEncontrado){
            feedback.style.color = "red";
            feedback.innerText = "E-mail ou senha inválidos!";                
            inputEntrarEmail.value = "";
            inputEntrarSenha.value = "";
            return;
        }
 
        feedback.style.color= "rgb(2, 100, 6)";
        feedback.innerText = "Carregando . . .";

        
        setTimeout(function(){
        window.location.href = "pagina2.html"
        }, 1000);

    }
});

