
mensajeGlobal = "¡Bienvenido a tu lista de tareas!";
let contadorTareasAgregadas = 0;

function inicializarLista() {
    const mensajeInicial = mensajeGlobal;
    mostrarMensaje(mensajeInicial);
    mostrarTareasIniciales();
    configurarBotonAgregarTarea(); // Nueva función para el botón
    }

function mostrarMensaje(texto) {
    const elementoMensaje = document.getElementById('mensaje');
    elementoMensaje.textContent = texto;
}

function mostrarTareasIniciales() {

    const tareas = ["Comprar víveres", "Estudiar JavaScript", "Hacer ejercicio", "Llamar a un amigo", "Tomar un café"];
    const listaTareasElemento = document.getElementById('lista-tareas');

    // Ciclo for para iterar sobre el array de tareas
    for (let i = 0; i < tareas.length; i++) {
        const tareaTexto = tareas[i];
        const elementoLista = document.createElement('li'); 
        elementoLista.textContent = tareaTexto;
        listaTareasElemento.appendChild(elementoLista);
    }
}

function configurarBotonAgregarTarea() {
    const botonAgregar = document.getElementById('boton-agregar-tarea');
    let option = contadorTareasAgregadas;
    botonAgregar.addEventListener('click', function() {
        option++;
        // Vamos a usar un switch para mostrar diferentes mensajes
        switch (option) {
            case 1:
                mostrarMensaje("¡Excelente! Vamos a agregar una nueva tarea.");
                break;
            case 2:
                mostrarMensaje("Listo! Quieres agregar otra mas?");
                break;
            case 3:
                mostrarMensaje("Agregada! Vuelve a tocar si quieres seguir");
            default:
                mostrarMensaje("Tarea agregada!");
        }
    });
}

inicializarLista();

console.log("Variable global mensajeGlobal:", mensajeGlobal);
