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
        li.innerText = "* Serviço: " + item.servicoManutencao + "\n" +
        "* Quilometragem: " + item.km + "\n" + 
        "* Data: " + item.dataObj + "\n" + 
        "* Custo($): " + item.custoObj;
        listaServicos.appendChild(li); 
    });
}


btnRegistrar.addEventListener("click", function(){
    let valorServico = servico.value.trim();
    let valorKm = Number(quilometragem.value);
    let valorData = data.value.trim();
    let valorCusto = Number(custo.value);


    if(valorServico === "" || valorKm <= 0 || valorData === "" || Number.isNaN(valorCusto) || valorCusto < 0 ){
        alert("Preencha os campos (serviço // quilometragem // Data // valor)")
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
    const ok = confirm("Tem certeza que deseja apagar todo o histórico?");
    if(ok){
        listaTotal = [];
        servico.value = "";
        quilometragem.value = "";
        data.value = "";
        custo.value = ""
        listaServicos.innerHTML = ""
        localStorage.removeItem("chaveMoto");
    }
});

rastrearDados()
