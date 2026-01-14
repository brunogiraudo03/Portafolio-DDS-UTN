// Archivo: frontend/src/components/TicketForm.jsx
import React from 'react';
import { useForm } from 'react-hook-form'; // Importa useForm

// Recibe onSave y onCancel como props desde App.jsx
function TicketForm({ onSave, onCancel }) { 
  // Inicializa react-hook-form
  const { register, handleSubmit, reset, formState: { errors } } = useForm(); 

  // Función que se ejecuta al enviar el formulario (manejada por handleSubmit de react-hook-form)
  const onSubmit = (data) => {
    // Asegúrate de que la fecha tenga el formato correcto YYYY-MM-DD
    // El input type="date" ya devuelve este formato, pero si viniera de otro tipo, sería necesario.
    // data.fecha = new Date(data.fecha).toISOString().split('T')[0]; // Esto puede ser redundante si el input type="date" ya lo formatea

    // Llama al callback onSave del padre, pasando los datos del formulario
    onSave(data); 
    reset(); // Limpia el formulario después de enviar
  };

  return (
    <div className="card p-4 mt-3">
      <h4 className="mb-3">Crear Nuevo Ticket</h4>
      {/* Usa handleSubmit de react-hook-form */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label htmlFor="nombreTarea" className="form-label">Nombre de la Tarea:</label>
          <input
            type="text"
            className={`form-control ${errors.nombreTarea ? 'is-invalid' : ''}`}
            id="nombreTarea"
            // Registra el input y aplica validaciones
            {...register('nombreTarea', { required: 'El Nombre de la Tarea es obligatorio.' })}
          />
          {errors.nombreTarea && <div className="invalid-feedback">{errors.nombreTarea.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="fecha" className="form-label">Fecha:</label>
          <input
            type="date"
            className={`form-control ${errors.fecha ? 'is-invalid' : ''}`}
            id="fecha"
            {...register('fecha', { required: 'La Fecha es obligatoria.' })}
          />
          {errors.fecha && <div className="invalid-feedback">{errors.fecha.message}</div>}
        </div>
        <div className="mb-3">
          <label htmlFor="prioridad" className="form-label">Prioridad (1-10):</label>
          <input
            type="number"
            className={`form-control ${errors.prioridad ? 'is-invalid' : ''}`}
            id="prioridad"
            {...register('prioridad', {
              required: 'La Prioridad es obligatoria.',
              min: { value: 1, message: 'La Prioridad debe ser al menos 1.' },
              max: { value: 10, message: 'La Prioridad no puede ser mayor a 10.' },
              valueAsNumber: true // Convierte el valor a número automáticamente
            })}
          />
          {errors.prioridad && <div className="invalid-feedback">{errors.prioridad.message}</div>}
        </div>
        <div className="d-flex justify-content-end">
          <button type="submit" className="btn btn-primary me-2">
            <i className="fa fa-plus"></i> Crear Ticket
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            <i className="fa fa-times"></i> Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default TicketForm;