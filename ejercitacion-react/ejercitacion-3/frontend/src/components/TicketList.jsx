// Archivo: frontend/src/components/TicketList.jsx
import React from 'react';

// Recibe 'tickets' y 'mensaje' como props
function TicketList({ tickets, mensaje }) { 
    return (
        <div className="mt-4">
            {/* Mensajes de carga o de no encontrados, manejados por App.jsx y pasados como prop */}
            {mensaje && <div className="alert alert-info">{mensaje}</div>}

            {tickets.length > 0 ? (
                <div className="table-responsive">
                    <table className="table table-striped table-hover">
                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Nombre de la Tarea</th>
                                <th>Fecha</th>
                                <th>Prioridad</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* Usa map() para generar las filas dinámicamente, asignando una key única */}
                            {tickets.map((ticket) => (
                                <tr key={ticket.idTicket}> 
                                    <td>{ticket.idTicket}</td>
                                    <td>{ticket.nombreTarea}</td>
                                    <td>{ticket.fecha}</td>
                                    <td>{ticket.prioridad}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                // Muestra "No se encontraron tickets" solo si no hay un mensaje activo de carga o error
                !mensaje && <div className="alert alert-warning">No se encontraron tickets.</div>
            )}
        </div>
    );
}

export default TicketList;