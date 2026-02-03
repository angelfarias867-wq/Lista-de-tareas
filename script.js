const input = document.getElementById('inputTarea');
const lista = document.getElementById('lista');

function agregarTarea() {
    const texto = input.value.trim();

    if (texto === "") {
        alert("Por favor, escribe una tarea.");
        return;
    }

    // Crear el elemento de la lista
    const li = document.createElement('li');
    
    li.innerHTML = `
        <span onclick="marcarCompletada(this)">${texto}</span>
        <button class="btn-eliminar" onclick="eliminarTarea(this)">Eliminar</button>
    `;

    lista.appendChild(li);
    input.value = ""; // Limpiar input
}

function marcarCompletada(elemento) {
    elemento.parentElement.classList.toggle('completada');
}

function eliminarTarea(boton) {
    boton.parentElement.remove();
}

// Permitir agregar con la tecla Enter
input.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        agregarTarea();
    }
});