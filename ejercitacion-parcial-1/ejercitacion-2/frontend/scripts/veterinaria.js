document.addEventListener('DOMContentLoaded', () => {

    
    const API_URL = 'http://localhost:3000/api/pacientes'; // URL de la API de pacientes

    //Obtener todos los pacientes
    async function fetchPacientes(){
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error('Error al obtener los pacientes');
            }
            const pacientes = await response.json();
            renderPacientes(pacientes);
        } catch (error) {
            console.error(error);
        }

    }

    // Renderizar la lista de pacientes en la tabla
    function renderPacientes(pacientes) {
        const tableBody = document.getElementById('patientsTableBody');
        tableBody.innerHTML = ''; // Limpiar la tabla antes de renderizar

        pacientes.forEach(paciente => {
            const row = document.createElement('tr');
            row.setAttribute('data-id', paciente.IdPaciente);
            row.innerHTML = `
                <td>${paciente.IdPaciente}</td>
                <td>${paciente.NombreMascota}</td>
                <td>${paciente.Propietario}</td>
                <td>${paciente.Telefono}</td>
                <td>
                    <button class="btn btn-primary" onclick="editarPaciente(${paciente.IdPaciente})">Editar</button>
                    <button class="btn btn-danger" onclick="eliminarPaciente(${paciente.IdPaciente})">Eliminar</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }
    
    window.editarPaciente = function (idPaciente) {
        const rowToEdit = document.querySelector(`tr[data-id="${idPaciente}"]`);
        if (!rowToEdit) return;
    
        // Crear una nueva fila para el formulario
        const formRow = document.createElement('tr');
        formRow.innerHTML = `
            <td colspan="5">
                <form id="editForm-${idPaciente}" class="row g-3">
                    <div class="col-md-6">
                    <input type="text" class="form-control" id="nombreMascota-${idPaciente}" placeholder="Nombre de la Mascota" required>
                    <input type="text" class="form-control" id="propietario-${idPaciente}" placeholder="Propietario" required>
                    <input type="text" class="form-control" id="telefono-${idPaciente}" placeholder="Teléfono" required>
                    </div>
                    <div class="col-md-6">
                    <button type="submit" class="btn btn-success">Guardar</button>
                    <button type="button" class="btn btn-secondary" onclick="cancelarEdicion(${idPaciente})">Cancelar</button>
                    </div>
                </form>
            </td>
        `;
    
        // Insertar la fila del formulario debajo de la fila actual
        rowToEdit.insertAdjacentElement('afterend', formRow);
    
        // Manejar el envío del formulario
        const editForm = document.getElementById(`editForm-${idPaciente}`);
        editForm.addEventListener('submit', async (event) => {
            event.preventDefault();
    
            const nombreMascota = document.getElementById(`nombreMascota-${idPaciente}`).value;
            const propietario = document.getElementById(`propietario-${idPaciente}`).value;
            const telefono = document.getElementById(`telefono-${idPaciente}`).value;
    
            try {
                const response = await fetch(`${API_URL}/${idPaciente}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        NombreMascota: nombreMascota,
                        Propietario: propietario,
                        Telefono: telefono
                    })
                });
    
                if (!response.ok) {
                    throw new Error('Error al actualizar el paciente');
                }
    
                // Recargar la lista de pacientes
                fetchPacientes();
            } catch (error) {
                console.error('Error al actualizar el paciente:', error);
            }
        });
    };
    
    window.cancelarEdicion = function (idPaciente) {
        const formRow = document.querySelector(`tr[data-id="${idPaciente}"] + tr`);
        if (formRow) {
            formRow.remove();
        }
    };
    
    // Eliminar paciente
    window.eliminarPaciente = async function (idPaciente) {
        if (confirm('¿Estás seguro de que deseas eliminar este paciente?')) {
            try {
                const response = await fetch(`${API_URL}/${idPaciente}`, {
                    method: 'DELETE'
                });
    
                if (!response.ok) {
                    throw new Error('Error al eliminar el paciente');
                }
    
                // Recargar la lista de pacientes
                fetchPacientes();
            } catch (error) {
                console.error('Error al eliminar el paciente:', error);
            }
        }
    };

    // Buscar paciente por propietario
    document.getElementById('searchButton').addEventListener('click', async () => {
        const propietario = document.getElementById('searchInput').value.trim();

        if (propietario === '') {
            alert('Por favor, ingresa el nombre del propietario para buscar.');
            return;
        }

        try {
            const response = await fetch(`${API_URL}?propietario=${encodeURIComponent(propietario)}`);
            if (!response.ok) {
                throw new Error('Error al buscar pacientes por propietario');
            }

            const pacientes = await response.json();

            if (pacientes.length === 0) {
                document.getElementById('no-patients-message').style.display = 'block';
                document.getElementById('patientsTableBody').innerHTML = '';
            } else {
                document.getElementById('no-patients-message').style.display = 'none';
                renderPacientes(pacientes);
            }
        } catch (error) {
            console.error('Error al buscar pacientes:', error);
        }
    });


    function mostrarFormularioAgregarPaciente() {
        const container = document.getElementById('patientsListContainer');
        const addPatientButton = document.getElementById('addPatientButton');
    
        // Ocultar el botón "Agregar Paciente"
        addPatientButton.style.display = 'none';
    
        // Crear el formulario
        const formContainer = document.createElement('div');
        formContainer.classList.add('card', 'mt-4');
        formContainer.innerHTML = `
            <div class="card-body">
                <h5 class="card-title">Agregar Nuevo Paciente</h5>
                <form id="addPatientForm" class="row g-3">
                    <div class="col-md-4">
                        <label for="nombreMascota" class="form-label">Nombre de la Mascota</label>
                        <input type="text" class="form-control" id="nombreMascota" placeholder="Ej: Fido" required>
                    </div>
                    <div class="col-md-4">
                        <label for="propietario" class="form-label">Propietario</label>
                        <input type="text" class="form-control" id="propietario" placeholder="Ej: Juan Perez" required>
                    </div>
                    <div class="col-md-4">
                        <label for="telefono" class="form-label">Teléfono</label>
                        <input type="text" class="form-control" id="telefono" placeholder="Ej: 1122334455" required>
                    </div>
                    <div class="col-12">
                        <button type="submit" class="btn btn-success">Agregar</button>
                        <button type="button" class="btn btn-secondary" id="cancelAddPatient">Cancelar</button>
                    </div>
                </form>
            </div>
        `;
    
        // Insertar el formulario antes de la tabla
        container.insertAdjacentElement('beforebegin', formContainer);
    
        // Manejar el envío del formulario
        const addPatientForm = document.getElementById('addPatientForm');
        addPatientForm.addEventListener('submit', async (event) => {
            event.preventDefault();
    
            const nombreMascota = document.getElementById('nombreMascota').value.trim();
            const propietario = document.getElementById('propietario').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
    
            try {
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        NombreMascota: nombreMascota,
                        Propietario: propietario,
                        Telefono: telefono
                    })
                });
    
                if (!response.ok) {
                    throw new Error('Error al agregar el paciente');
                }
    
                // Recargar la lista de pacientes
                fetchPacientes();
    
                // Eliminar el formulario después de agregar
                formContainer.remove();
    
                // Volver a mostrar el botón "Agregar Paciente"
                addPatientButton.style.display = 'block';
            } catch (error) {
                console.error('Error al agregar el paciente:', error);
            }
        });
    
        // Manejar la cancelación del formulario
        const cancelAddPatientButton = document.getElementById('cancelAddPatient');
        cancelAddPatientButton.addEventListener('click', () => {
            formContainer.remove();
    
            // Volver a mostrar el botón "Agregar Paciente"
            addPatientButton.style.display = 'block';
        });
    }

    document.getElementById('addPatientButton').addEventListener('click', mostrarFormularioAgregarPaciente);
    // Cargar la lista inicial de pacientes cuando el DOM esté listo
    fetchPacientes();

}); // Fin DOMContentLoaded