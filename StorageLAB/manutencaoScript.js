let servico = document.getElementById("servico");
let quilometragem = document.getElementById("quilometragem");
let data = document.getElementById("data");
let custo = document.getElementById("custo");
let btnRegistrar = document.getElementById("btnRegistrar");
let btnLimpar = document.getElementById("btnLimpar");
let listaServicos = document.getElementById("listaServicos");

let listaTotal = [];


let bancoDeDados = localStorage.getItem("chaveMoto");

try{ if(bancoDeDados !== "" && bancoDeDados !== null){
    listaTotal = JSON.parse(bancoDeDados);
}
}catch{
    listaTotal = []
}

function rastrearDados(){
    listaServicos.innerHTML = "";

    listaTotal.forEach(item => {
        let li = document.createElement("li");
        li.innerText = "Serviço: " + item.servicoManutencao + " - " + " Quilometragem: " + item.km + "km" + " - " + "Data: " + item.dataObj + " - " + "Custo($): " + item.custoObj;
        listaServicos.appendChild(li); 
    });
}


btnRegistrar.addEventListener("click", function(){
    let valorServico = servico.value.trim();
    let valorKm = Number(quilometragem.value);
    let valorData = data.value.trim();
    let valorCusto = Number(custo.value);


    if(valorServico === "" || valorKm <= 0 || valorData === "" || valorCusto < 0){
        alert("Preencha os campos (serviço e quilometragem)")
        return;
    }

    let novoServico = {
        servicoManutencao: valorServico,
        km: valorKm,
        dataObj: valorData,
        custoObj:valorCusto
    };

    listaTotal.push(novoServico);


    localStorage.setItem("chaveMoto", JSON.stringify(listaTotal));
    
    servico.value = "";
    quilometragem.value = "";
    data.value = "";
    custo.value = ""

    rastrearDados()


    
});

btnLimpar.addEventListener("click", function(){
    listaTotal = [];
    servico.value = "";
    quilometragem.value = "";
    data.value = "";
    custo.value = ""
    listaServicos.innerHTML = ""
    localStorage.removeItem("chaveMoto");
});

rastrearDados()
