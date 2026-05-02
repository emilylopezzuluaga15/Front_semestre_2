const btn = document.getElementById("btn-cambiar");
const textoColor = document.getElementById("color-hex");
const cuerpoPagina = document.body;

const hexValores = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

btn.addEventListener("click", function() {
    let hexColor = "#";

    for (let i = 0; i < 6; i++) {
        hexColor += hexValores[generarNumeroAleatorio()];
    }

    textoColor.textContent = hexColor;
    cuerpoPagina.style.backgroundColor = hexColor;
});

function generarNumeroAleatorio() {
    return Math.floor(Math.random() * hexValores.length);
}