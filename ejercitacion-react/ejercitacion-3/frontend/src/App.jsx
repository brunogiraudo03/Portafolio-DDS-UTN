import { useState, useEffect } from 'react';
import axiosAPI from './services/axios-config'; // Importa nuestra instancia configurada de axios
import TicketList from './components/TicketList';
import TicketForm from './components/TicketForm';
// 'bootstrap/dist/css/bootstrap.min.css' se puede eliminar si ya se carga por CDN en index.html

function App() {
  const [tickets, setTickets] = useState([]); // Estado para almacenar la lista de tickets
  const [mensaje, setMensaje] = useState("Cargando tickets..."); // Mensaje para el usuario (cargando, error, no encontrados)
  const [mostrarFormulario, setMostrarFormulario] = useState(false); // Controla la visibilidad del formulario

  // Función asíncrona para cargar los tickets desde el backend
  async function cargarTickets() {
    try {
      setMensaje("Cargando tickets..."); // Mensaje mientras se obtienen los datos
      // Usamos axiosAPI.get('/tickets') porque baseURL ya está configurada
      const response = await axiosAPI.get('/tickets'); 
      setTickets(response.data); // Actualiza el estado con los datos recibidos
      // Ajuste del mensaje si la lista está vacía
      if (response.data.length === 0) {
        setMensaje("No se encontraron tickets.");
      } else {
        setMensaje(""); // Limpiamos el mensaje si hay tickets
      }
    } catch (error) {
      console.error("Error al cargar los tickets:", error);
      setMensaje("Error al cargar los tickets. Inténtelo de nuevo más tarde."); // Mensaje de error
    }
  }

  // useEffect para realizar la petición GET inicial al montar el componente
  useEffect(() => {
    cargarTickets();
  }, []); // El array vacío [] asegura que se ejecuta solo una vez al montar

  // Manejador para el botón "Agregar Nuevo Ticket"
  const handleAgregarNuevoTicket = () => {
    setMostrarFormulario(true); // Muestra el formulario
    setMensaje(""); // Limpia mensajes al abrir el formulario
  };

  // Manejador para guardar un ticket (desde TicketForm.jsx)
  const handleSaveTicket = async (ticketData) => {
    try {
      setMensaje("Creando ticket...");
      // Petición POST al backend
      await axiosAPI.post('/tickets', ticketData); 
      setMensaje("Ticket creado exitosamente.");
      setMostrarFormulario(false); // Oculta el formulario
      await cargarTickets(); // **Recarga la lista para actualizar la tabla dinámicamente**
    } catch (error) {
      console.error("Error al crear el ticket:", error);
      if (error.response && error.response.data && error.response.data.message) {
          setMensaje(`Error: ${error.response.data.message}`);
      } else {
          setMensaje("Error al crear el ticket. Inténtelo de nuevo.");
      }
    }
  };

  // Manejador para cancelar el formulario
  const handleCancelForm = () => {
    setMostrarFormulario(false); // Oculta el formulario
    setMensaje(""); // Limpia mensajes
    cargarTickets(); // Vuelve a cargar los tickets por si se habían filtrado o algo
  };

  return (
    <div className="container mt-4">
      <div className="card p-4">
        <h2 className="mb-4">Gestión de Tickets</h2>

        {/* Botón para agregar nuevo ticket (visible si el formulario no está activo) */}
        {!mostrarFormulario && (
          <div className="mb-3">
            <button
              className="btn btn-success"
              onClick={handleAgregarNuevoTicket}
            >
              Agregar Nuevo Ticket
            </button>
          </div>
        )}

        {/* Mensajes al usuario (Cargando..., No se encontraron tickets, Errores) */}
        {mensaje && <div className="alert alert-info">{mensaje}</div>}

        {/* Renderizado condicional: Muestra el formulario O la tabla de tickets */}
        {mostrarFormulario ? (
          <TicketForm onSave={handleSaveTicket} onCancel={handleCancelForm} />
        ) : (
          // Pasa tickets y el mensaje de carga/no encontrados al componente TicketList
          <TicketList tickets={tickets} mensaje={mensaje} /> 
        )}
      </div>
    </div>
  );
}

export default App;