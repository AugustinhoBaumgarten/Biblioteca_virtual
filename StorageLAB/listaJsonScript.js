let nomeItem = document.getElementById("nomeItem");
let valor = document.getElementById("valor");
let data = document.getElementById("data");
let btnAdicionar = document.getElementById("btnAdicionar");
let btnLimpar = document.getElementById("btnLimpar");
let lista =  document.getElementById("lista");

let itens = []

let salvo = localStorage.getItem("infoChave");

if(salvo !== null){
    itens = JSON.parse(salvo)
}
renderizarLista();

function renderizarLista(){
    lista.innerHTML = "";
    itens.forEach(function(item){
        let li = document.createElement("li");
        li.innerText = "Nome: " + item.nome + " | valor: " + item.valor + " | data: " + item.data;
        lista.appendChild(li);

    });
};



btnAdicionar.addEventListener("click", function(){
    let informacao = {
        nome:nomeItem.value,
        valor:Number(valor.value),
        data:data.value
    };

    itens.push(informacao);

    let itensConverString = JSON.stringify(itens);
    localStorage.setItem("infoChave", itensConverString);

    
    renderizarLista()
    
});

btnLimpar.addEventListener("click", function(){
    localStorage.removeItem("infoChave");
    nomeItem.value = "";
    valor.value = "";
    data.value = "";
    lista.innerHTML = "";
    itens = [];
});

