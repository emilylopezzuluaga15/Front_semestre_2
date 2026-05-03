
const inputRojo = document.getElementById('rojo');
const inputVerde = document.getElementById('verde');
const inputAzul = document.getElementById('azul');

const textoRojo = document.getElementById('texto-rojo');
const textoVerde = document.getElementById('texto-verde');
const textoAzul = document.getElementById('texto-azul');

function actualizarColor() {
    let r = inputRojo.value;
    let g = inputVerde.value;
    let b = inputAzul.value;

    textoRojo.innerText = r;
    textoVerde.innerText = g;
    textoAzul.innerText = b;

    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}

inputRojo.addEventListener('input', actualizarColor);
inputVerde.addEventListener('input', actualizarColor);
inputAzul.addEventListener('input', actualizarColor);