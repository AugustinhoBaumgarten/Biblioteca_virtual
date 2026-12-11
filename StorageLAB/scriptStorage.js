let campoTexto = document.getElementById("campoTexto");
let btnSalvar = document.getElementById("btnSalvar");
let textoSalvo = document.getElementById("textoSalvo");
let btnLimpar = document.getElementById("btnLimpar");

let memoriaNav = localStorage.getItem("textoDigitado");

if( memoriaNav !== null && memoriaNav !== ""){
    textoSalvo.innerText = memoriaNav;
}

btnSalvar.addEventListener("click", function(){
    let valorDigitado = campoTexto.value;
    campoTexto.value = "";

    localStorage.setItem("textoDigitado", valorDigitado);
    textoSalvo.innerText = valorDigitado;

});

btnLimpar.addEventListener("click", function(){
    localStorage.removeItem("textoDigitado");
    campoTexto.value = "";
    textoSalvo.innerText = "";
});