let cuenta = 0;

function aumentar() {
    cuenta++;
    document.getElementById("numero").innerHTML = cuenta;
    document.getElementById("numero").style.color = cuenta >= 10 ? "red" : "black";
}

function disminuir() {
    cuenta--;
    document.getElementById("numero").innerHTML = cuenta;
    document.getElementById("numero").style.color = cuenta >= 10 ? "red" : "black";
}

function reiniciar() {
    cuenta = 0;
    document.getElementById("numero").innerHTML = cuenta;
    document.getElementById("numero").style.color = cuenta >= 10 ? "red" : "black";
}