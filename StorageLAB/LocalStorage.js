let tituloTreino = document.getElementById("tituloTreino");
let duracaoMin = document.getElementById("duracaoMin");
let btnAdd = document.getElementById("btnAdd");
let btnLimpar = document.getElementById("btnLimpar");
let listaTreinos = document.getElementById("listaTreinos");


let treinos = [];

let dadosSalvos = localStorage.getItem("chaveTreinos");

try{
    if(dadosSalvos !== null){
        treinos = JSON.parse(dadosSalvos);
    }
}catch{
    treinos = [];
}

function renderizarTreinos(){
    listaTreinos.innerHTML = "";
    treinos.forEach(function(item){
        let li = document.createElement("li");
        li.innerText = item.titulo + " - " + item.duracao  + " - "
 + " min";
     listaTreinos.appendChild(li);   
   });
}
renderizarTreinos();

btnAdd.addEventListener("click", function(){
    let novoTreino = {
        titulo: tituloTreino.value,
        duração: Number(duracaoMin.value)
    };
    treinos.push(novoTreino);

    localStorage.setItem("chaveTreinos", JSON.stringify(treinos) )
    tituloTreino.value = "";
    duracaoMin.value = "";
});