// Atrapar el formulario por su ID
const userInput = document.getElementById('userInput');

// Variables globales para contar las tareas (empiezan en cero)
let pendientes = 0;
let completadas = 0;

// Buscamos el contenedor donde se van a ir guardando las tareas en el HTML
const listaTareas = document.getElementById('list-container');

// Creamos los elementos de texto para los contadores desde JavaScript
const textoPendientes = document.createElement('p');
const textoCompletadas = document.createElement('p');

// Les asignamos un texto inicial
textoPendientes.innerText = "Tareas pendientes: 0";
textoCompletadas.innerText = "Tareas completadas: 0";

// Los inyectamos de forma dinámica al final del documento
document.body.appendChild(textoPendientes);
document.body.appendChild(textoCompletadas);


// Tu base exacta con el evento 'submit'
userInput.addEventListener('submit', (evento) => {
    // 1. Evitamos que la página se recargue sola al darle Enter o presionar el botón
    evento.preventDefault();

    // 2. Buscamos la caja de texto que está adentro del formulario
    const cajaTexto = userInput.querySelector('input[type="text"]');
    let textoTarea = cajaTexto.value;

    // Si el usuario no escribió nada, le asignamos el nombre por defecto "Tarea"
    if (textoTarea === "") {
        textoTarea = "Tarea";
    }

    // 3. Obtener la fecha del sistema en una sola línea
    // .toLocaleDateString() convierte el objeto de fecha al formato local (día/mes/año)
    let fechaActual = new Date().toLocaleDateString();

    // 4. Fabricamos una nueva tarea copiando exactamente la estructura del HTML
    
    // Creamos el contenedor principal de la tarea con tu clase de CSS
    const nuevaTarea = document.createElement('div');
    nuevaTarea.classList.add('task-container'); 

    // Creamos el cuadrito para marcar (checkbox)
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    // Creamos la etiqueta de texto principal para el nombre de la tarea
    const etiquetaTexto = document.createElement('label');
    etiquetaTexto.innerText = textoTarea;

    // Creamos una etiqueta span secundaria exclusivamente para adjuntar la fecha
    //Modificando elementos desde el DOM
    const etiquetaFecha = document.createElement('span');
    etiquetaFecha.innerText = " [" + fechaActual + "]";
    etiquetaFecha.style.fontSize = "12px"; // Aplicamos un tamaño sutil
    etiquetaFecha.style.color = "#64748b"; // Un color gris profesional que no opaque el texto principal
    etiquetaFecha.style.marginLeft = "8px"; // Espaciado horizontal para separar del texto

    // Creamos la imagen del bote de basura usando tu misma ruta e imagen
    const botonBorrar = document.createElement('img');
    botonBorrar.src = "./imagenes/bote-de-basura.png";
    botonBorrar.alt = "Delete task";
    botonBorrar.classList.add('delete-btn'); // Mantiene tus estilos de diseño originales

    // 5. Ensamblamos la estructura insertando los elementos en el orden correcto
    nuevaTarea.appendChild(checkbox);
    nuevaTarea.appendChild(etiquetaTexto);
    nuevaTarea.appendChild(etiquetaFecha); // Agregamos la fecha justo después del texto
    nuevaTarea.appendChild(botonBorrar);

    // Guardamos la nueva tarea renderizada dentro del contenedor general de la pantalla
    listaTareas.appendChild(nuevaTarea);

    // Como acabamos de añadir una tarea, sumamos 1 a pendientes
    pendientes = pendientes + 1;
    actualizarContadores();

    // Limpiamos la caja de texto para dejarla lista para una nueva entrada
    cajaTexto.value = "";


    // --- EVENTO PARA EL CHECKBOX (SABER SI ESTÁ REALIZADA O NO) ---
    checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            // Si el usuario la marca, disminuye pendientes y aumenta completadas
            pendientes = pendientes - 1;
            completadas = completadas + 1;
        } else {
            // Si la desmarca, incrementa pendientes y disminuye completadas
            pendientes = pendientes + 1;
            completadas = completadas - 1;
        }
        // Refrescamos los números en la pantalla llamando a la función
        actualizarContadores();
    });


    // --- EVENTO PARA LA IMAGEN DEL BOTE DE BASURA (BORRAR TAREA) ---
    botonBorrar.addEventListener('click', () => {
        // Antes de destruirla, verificamos su estado para descontar del marcador correspondiente
        if (checkbox.checked) {
            completadas = completadas - 1;
        } else {
            pendientes = pendientes - 1;
        }
        
        // Removemos el nodo completo de la tarea del DOM de forma permanente
        nuevaTarea.remove();
        // Refrescamos los números en la pantalla
        actualizarContadores();
    });
});


// Función auxiliar modular para actualizar el contenido de texto de los contadores
function actualizarContadores() {
    textoPendientes.innerText = "Tareas pendientes: " + pendientes;
    textoCompletadas.innerText = "Tareas completadas: " + completadas;
}