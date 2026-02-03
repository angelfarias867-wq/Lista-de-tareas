const input = document.getElementById('inputTarea');
const lista = document.getElementById('lista');

function agregarTarea() {
    const valor = input.value.trim();

    if (valor !== "") {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${valor}</span>
            <button class="btn-borrar" onclick="this.parentElement.remove()">Eliminar</button>
        `;
        
        lista.appendChild(li);
        input.value = ""; 
    }
}

// Agregar con la tecla Enter
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') agregarTarea();
});