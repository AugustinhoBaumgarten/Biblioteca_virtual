let nomeTreino = document.getElementById("nomeTreino");
let repeticoes = document.getElementById("repeticoes");
let btnAdicionar = document.getElementById("btnAdicionar");
let btnLimpar = document.getElementById("btnLimpar");
let listaTreinos = document.getElementById("listaTreinos");


let treinos = []

let dadosSalvos = localStorage.getItem("chaveTreino");

try{
    if(dadosSalvos !== null && dadosSalvos !== ""){
        treinos = JSON.parse(dadosSalvos);
    }
}
catch{
    treinos = [];
};

function renderizarLista(){
    listaTreinos.innerHTML = ""

    treinos.forEach(item => {

    let li = document.createElement("li");
    li.innerText = item.nome + " - " + item.repeticoes + "reps";
    listaTreinos.appendChild(li);
  
    });
}

btnAdicionar.addEventListener("click", function(){
    let nomeT = nomeTreino.value.trim(); 
    let reps = Number(repeticoes.value);

    if(nomeT === "" || reps <= 0){
        alert("Campo(s) em branco, preencha e adicione")
        return;
    };

    let novoTreino = {
        nome: nomeT,
        repeticoes: reps
    };

    treinos.push(novoTreino);

    let treinosConvString = JSON.stringify(treinos);

    localStorage.setItem("chaveTreino", treinosConvString);

    nomeTreino.value = "";
    repeticoes.value = "";
    
    renderizarLista();

});

    renderizarLista();

btnLimpar.addEventListener("click", function(){
    treinos = [];
    localStorage.removeItem("chaveTreino");
    
    renderizarLista();
});