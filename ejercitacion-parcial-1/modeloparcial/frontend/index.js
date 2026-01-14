// URL del backend
const API_URL = 'http://localhost:3000/reparaciones';

// Función para obtener los datos del backend y renderizarlos en la tabla
async function cargarReparaciones() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error('Error al obtener las reparaciones');
        }

        const reparaciones = await response.json();
        const tablaReparaciones = document.getElementById('tabla-reparaciones');

        // Limpiar la tabla antes de agregar nuevas filas
        tablaReparaciones.innerHTML = '';

        // Generar las filas dinámicamente
        reparaciones.forEach(reparacion => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${reparacion.idReparacion}</td>
                <td>${new Date(reparacion.fechaReparacion).toLocaleDateString()}</td>
                <td>${reparacion.nombreCliente}</td>
                <td>${reparacion.tipoEquipo}</td>
                <td>${reparacion.descricionProblema}</td>
                <td>${reparacion.estado}</td>
                <td>$${reparacion.costoEstimado?.toLocaleString() || '0'}</td>
                <td>${reparacion.pagado ? 'SI' : 'NO'}</td>
            `;
            tablaReparaciones.appendChild(fila);
        });
    } catch (error) {
        console.error('Error:', error);
    }
}

// Función para buscar reparaciones por nombre de cliente
async function buscarPorCliente() {
    const cliente = document.getElementById('cliente').value.trim();

    if (!cliente) {
        alert('Por favor, ingresa un nombre de cliente para buscar.');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/buscar/${encodeURIComponent(cliente)}`);
        if (!response.ok) {
            throw new Error('Error al buscar reparaciones');
        }

        const reparaciones = await response.json();
        const tablaReparaciones = document.getElementById('tabla-reparaciones');

        // Limpiar la tabla antes de agregar nuevas filas
        tablaReparaciones.innerHTML = '';

        if (reparaciones.length === 0) {
            // Mostrar mensaje si no se encuentran resultados
            const fila = document.createElement('tr');
            fila.innerHTML = `<td colspan="8" class="text-center">No se encontraron reparaciones para el cliente "${cliente}".</td>`;
            tablaReparaciones.appendChild(fila);
            return;
        }

        // Generar las filas dinámicamente con los resultados
        reparaciones.forEach(reparacion => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${reparacion.idReparacion}</td>
                <td>${new Date(reparacion.fechaReparacion).toLocaleDateString()}</td>
                <td>${reparacion.nombreCliente}</td>
                <td>${reparacion.tipoEquipo}</td>
                <td>${reparacion.descricionProblema}</td>
                <td>${reparacion.estado}</td>
                <td>$${reparacion.costoEstimado?.toLocaleString() || '0'}</td>
                <td>${reparacion.pagado ? 'SI' : 'NO'}</td>
            `;
            tablaReparaciones.appendChild(fila);
        });
    } catch (error) {
        console.error('Error:', error);
    }
}

// Agregar evento al botón de búsqueda
document.querySelector('.btn-primary').addEventListener('click', buscarPorCliente);

// Agregar evento al input para buscar al presionar Enter
document.getElementById('cliente').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault(); // Evitar que el formulario se envíe automáticamente
        buscarPorCliente(); // Llamar a la función de búsqueda
    }
});

// Llamar a la función al cargar la página
document.addEventListener('DOMContentLoaded', cargarReparaciones);