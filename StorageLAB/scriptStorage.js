let titulo = document.querySelector("h1");
let btnEscuro = document.getElementById("btnEscuro");
let corpo = document.getElementById("corpo");

let temaSalvo = localStorage.getItem("tema");



if(temaSalvo === "escuro"){
    corpo.style.backgroundColor = "#121212";
    corpo.style.color = "#ffffff";
    titulo.innerText = "Escuro do (localStorage)";
}else{
        corpo.style.backgroundColor = "#ffffff";
        corpo.style.color = "#121212"
        titulo.innerText = "Padrão do (localStorage)";   
}



btnEscuro.addEventListener("click", function(){
    temaSalvo = localStorage.getItem("tema");

    if(temaSalvo != "escuro"){
    corpo.style.backgroundColor = "#121212";
    corpo.style.color = "#ffffff";
    titulo.innerText = "Escuro";
    localStorage.setItem("tema","escuro");
    
    }else{
        corpo.style.backgroundColor = "#ffffff";
        corpo.style.color = "#121212";
        titulo.innerText = "Padrão";
        localStorage.setItem("tema","padrao");
    }

});