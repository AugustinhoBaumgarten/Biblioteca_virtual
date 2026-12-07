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


/*PARTE LÓGICA DO PDF PARA LEITURA.HTML INICIO*/

let livrosPdf = {
    estrelas: {
        titulo: "Está Chovendo Estrelas",
        pdf: "content/estrelas.pdf"
    },
    gatsby: {
        titulo: "The Great Gatsby",
        pdf: "content/gatsby.pdf"
    },
    wolf: {
        titulo: "The Wolf Wilder",
        pdf: "content/wolf.pdf"
    },
    cinzas: {
        titulo: "Cinzas na Boca",
        pdf: "content/cinzas.pdf"
    },
    floresta: {
        titulo: "Sussurros na Floresta",
        pdf: "content/floresta.pdf"
    },
    verde: {
        titulo: "O Livro da Capa Verde",
        pdf: "content/verde.pdf"
    },
    hitoria: {
        titulo: "História de uma Fita Azul",
        pdf: "content/138-historia-de-uma-fita-azul (1).pdf"
    },
    casa: {
        titulo: "A casa do mal",
        pdf: "content/A Casa do Mal - Dean R. Koontz.pdf"
    }
};


let capasComPdf = document.querySelectorAll(".capas[data-livro]");
if (capasComPdf.length > 0) {
    capasComPdf.forEach(function(capa) {
        capa.addEventListener("click", function() {
            let chaveLivro = capa.getAttribute("data-livro");
            localStorage.setItem("livroAtual", chaveLivro);
            window.location.href = "leitura.html";
        });
    });
}

let visorPdf = document.getElementById("visorPdf");
if (visorPdf){
    let chaveSalva = localStorage.getItem("livroAtual");
    let dadosLivro = livrosPdf[chaveSalva];
    let tituloEl = document.getElementById("tituloLivroLeitura");
    let avisoEl = document.getElementById("avisoPdf");
    let linkPdfEl = document.getElementById("linkAbrirPdf");

    if (dadosLivro) {
        tituloEl.innerText = dadosLivro.titulo;
        visorPdf.style.display = "block";
        visorPdf.src = dadosLivro.pdf;
        if(linkPdfEl){
            linkPdfEl.href = dadosLivro.pdf;
            linkPdfEl.style.display = "inline-block";
        }
        avisoEl.innerText = "";
    }else {
        tituloEl.innerText = "Nenhum livro selecionado";
        visorPdf.style.display = "none";
        if(linkPdfEl){
            linkPdfEl.style.display = "none";
        }
        avisoEl.innerText = "Volte para a coletânea e clique em uma capa para abrir o pdf.";
    }
}


/*PARTE LÓGICA DO PDF PARA LEITURA.HTML FIM*/



if(cadastrarBotao){
    
    
    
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

}

if(entrarBotao){
    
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
    
}

if(botaoEnviar){
    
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
}

if(botaoLogar){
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
    
}
