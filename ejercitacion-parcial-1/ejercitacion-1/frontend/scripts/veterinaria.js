document.addEventListener('DOMContentLoaded', () => {

    const API_URL = 'http://localhost:3000/api/pacientes'; // URL de la API de pacientes

    // Obtener todos los pacientes
    async function fetchPacientes() {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            const tbody = document.getElementById('patientsTableBody');
            tbody.innerHTML = ''; // Limpiar el contenido de tbody
            data.forEach(paciente => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${paciente.IdPaciente}</td>
                    <td>${paciente.NombreMascota}</td>
                    <td>${paciente.Propietario}</td>
                    <td>${paciente.Telefono}</td>
                    <td>
                        <button class="btn btn-primary btn-sm" type="button" data-id="${paciente.IdPaciente}">Editar</button>
                        <button class="btn btn-danger btn-sm" type="button" data-id="${paciente.IdPaciente}">Eliminar</button>
                    </td>
                `;
                tbody.appendChild(row);
            });
        } catch (error) {
            console.error('Error al obtener los pacientes:', error);
            document.getElementById('no-patients-message').style.display = 'block';
        }
    }

    async function buscarporpropietario() {
        const propietario = document.getElementById('searchInput').value;
        const url = `${API_URL}/propietario?propietario=${propietario}`;
        try {
            const response = await fetch(url);
            const data = await response.json();
            const tbody = document.getElementById('patientsTableBody');
            tbody.innerHTML = ''; // Limpiar el contenido de tbody
            data.forEach(paciente => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${paciente.IdPaciente}</td>
                    <td>${paciente.NombreMascota}</td>
                    <td>${paciente.Propietario}</td>
                    <td>${paciente.Telefono}</td>
                    <td>
                        <button class="btn btn-primary btn-sm" type="button" data-id="${paciente.IdPaciente}">Editar</button>
                        <button class="btn btn-danger btn-sm" type="button" data-id="${paciente.IdPaciente}">Eliminar</button>
                    </td>
                `;
                tbody.appendChild(row);
            });
        } catch (error) {
            console.error('Error al obtener los pacientes:', error);
            document.getElementById('no-patients-message').style.display = 'block';
        }
    }

    // Obtener un paciente por ID
    async function obtenerPaciente(id) {
        const url = `${API_URL}/${id}`;
        try {
            const response = await fetch(url);
            const data = await response.json();
            console.log(data);
        } catch (error) {
            console.error('Error al obtener el paciente:', error);
        }
    }

    // Editar un paciente
    async function editarPaciente(id) {
        const url = `${API_URL}/${id}`;
        fetch(url, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                NombreMascota: document.getElementById('nombreMascota').value,
                Propietario: document.getElementById('propietario').value,
                Telefono: document.getElementById('telefono').value
            })
        })
            .then(response => response.json())
            .then(data => {
                console.log(data);
            })
            .catch(error => {
                console.error('Error al editar el paciente:', error);
            });
    }

    // Eliminar un paciente
    async function eliminarPaciente(id) {
        const url = `${API_URL}/${id}`; // URL de la API para eliminar el paciente
        try {
            const response = await fetch(url, {
                method: 'DELETE'
            });
            const data = await response.json();
            console.log(data);
        } catch (error) {
            console.error('Error al eliminar el paciente:', error);
        }
    }

    // Eventos de botones
    document.querySelectorAll('button[type="button"]').forEach(button => {
        button.addEventListener('click', () => {
            const id = button.dataset.id;
            if (button.classList.contains('btn-primary')) {
                editarPaciente(id);
            } else if (button.classList.contains('btn-danger')) {
                eliminarPaciente(id);
            }
        });
    });

    fetchPacientes();

    document.getElementById('searchButton').addEventListener('click', () => {
        buscarporpropietario();
    });    

    // Evento de búsqueda
    document.getElementById('searchInput').addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            buscarporpropietario();
        }
    });

}); // Fin DOMContentLoaded
