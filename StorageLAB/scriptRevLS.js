let nomeTreino =  document.getElementById("nomeTreino");
let repeticoes = document.getElementById("repeticoes");
let btnAdicionar = document.getElementById("btnAdicionar");
let btnLimpar =  document.getElementById("btnLimpar");
let listaTreinos = document.getElementById("listaTreinos");

let treinos = [];

let memoriaLocal = "BDtreino";

if(memoriaLocal != null || memoriaLocal!= ""){

}






btnAdicionar.addEventListener("click", function(){

    let nome = nomeTreino.value.trim();
    let reps = Number(repeticoes.value);

    if (nome === "" || reps <= 0){
        alert("preencha o nome do treino e um número maior que zero");
            return
    }
    let novoTreino = {
        nome: nome,
        repeticoes: reps
    };

    treinos.push(novoTreino);
    localStorage.setItem("BDtreino", JSON.stringify(treinos));

    let li = document.createElement("li");
    li.innerText = novoTreino.nome + " - " + novoTreino.repeticoes + " reps";
    listaTreinos.appendChild(li);

    nomeTreino.value = "";
    repeticoes.value = "";
    
});