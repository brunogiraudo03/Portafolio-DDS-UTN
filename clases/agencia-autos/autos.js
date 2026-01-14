// Objetos de autos base
let autosAgencia = [{marca:'BMW', modelo:'X3', anio:2025, precio:120000000}, 
                    {marca:'Mercedes Benz', modelo:'Cl200', anio:2024, precio:80000000}, 
                    {marca:'Audi', modelo:'Rs3', anio:2023, precio:90000000}, 
                    {marca:'Volkswagen', modelo:'Golf mk3', anio:2021, precio:70000000},
                    {marca:'Toyota', modelo:'Corolla', anio:2022, precio:40000000} 
                    ]

function mostrarAutos() {
    const tablaBody = document.getElementById('tablaAutosBody');
    
    // Limpiar tabla al refresacar pagina
    tablaBody.innerHTML = '';
    
    // Generar las filas de la tabla
    autosAgencia.forEach(auto => {
        const fila = `
            <tr> 
                <th>${auto.marca}</th> 
                <th>${auto.modelo}</th> 
                <th>${auto.anio}</th> 
                <th>${auto.precio.toLocaleString('es-AR')}</th>
            </tr>`;

        // Agregar la fila al cuerpo de la tabla
        tablaBody.innerHTML += fila;


    })
}

function agregarAuto() {
    // Obtener referencias de inputs
    const marcaInput = document.getElementById('inputMarca');
    const modeloInput = document.getElementById('inputModelo');
    const anioInput = document.getElementById('inputAnio');
    const precioInput = document.getElementById('inputPrecio');
    
    // Obtener valores de inputs
    const marca = marcaInput.value.trim();
    const modelo = modeloInput.value.trim();
    const anioStr = anioInput.value;
    const precioStr = precioInput.value;
    
    // Validar campos vacíos
    if (!marca || !modelo || !anioStr || !precioStr) {
        alert("Por favor, complete los campos faltantes");
        return;
    }

    // Conversión de datos
    const anio = parseInt(anioStr);
    const precio = parseFloat(precioStr);

    // Validar datos convertidos
    if (isNaN(anio) || isNaN(precio) || anio <= 1900 || precio <0) {
        alert("Por favor, ingrese año y/o precio validos");
        return;
    }

    // Crear y agregar nuevo objeto auto
    const nuevoAuto = {
        marca: marca,
        modelo: modelo,
        anio: anio,
        precio: precio
    }
    autosAgencia.push(nuevoAuto);

    // actualizar tabla en el HTML
    mostrarAutos();

    // Limpiar formulario al agregar auto
    marcaInput.value = '';
    modeloInput.value = '';
    anioInput.value = '';
    precioInput.value = '';
}

function eliminarUltimoAuto() {
    if (autosAgencia.length > 0) {
        autosAgencia.pop();
        mostrarAutos();
        console.log("Se eliminó el ultimo auto. Array actual:", autosAgencia);
    } else {alert("No hay autos para eliminar")}
}


// Mostrar autos cuando el DOM finalice su carga
document.addEventListener('DOMContentLoaded', mostrarAutos);

// Vincular funcion agregarAuto a boton correspondiente
const btnAgregar = document.getElementById('btnAgregar');
btnAgregar.addEventListener('click', agregarAuto);

// Vincular funcion eliminarUltimoAuto a boton correspondiente
const btnEliminarUltimo = document.getElementById('btnEliminarUltimo');
btnEliminarUltimo.addEventListener('click', eliminarUltimoAuto);