import React, {useState, useEffect} from 'react';
import { libros_services } from '../services/libros.service';
import { useForm } from 'react-hook-form';

function LibroForm({onSave, onCancel, bookToEdit}) {
    const {register, setValue, formState: {errors}, handleSubmit, reset} = useForm() // useForm para manejar el formulario
    
    // useEffect para cargar los datos del libro a editar si bookToEdit tiene un valor
    useEffect(() => {
        if (bookToEdit) {
            setValue("Titulo", bookToEdit.Titulo);
            setValue("Autor", bookToEdit.Autor);
            setValue("AnioPublicacion", bookToEdit.AnioPublicacion);
        } else {
            reset(); // Limpiar el formulario si no hay libro a editar
        }
    }, [])

    // funcion para mandar los datos del libro a crear/editar a la API
    const onSubmit = async (data) => {
        data.AnioPublicacion = parseInt(data.AnioPublicacion, 10); // Asegurarse de que el año sea un número
        try {
            // Si bookToEdit no tiene un valor, significa que es un nuevo libro
            if (!bookToEdit) {
                const response = await libros_services.createLibro(data);
                if (response) {
                    await onSave(); // Llamar a la función onSave para actualizar la lista de libros y volver a la pantalla de consulta
                    reset(); // Limpiar el formulario
                } else {
                    console.error("No se pudo guardar el libro");
                }
            } else {
                const response = await libros_services.updateLibro(bookToEdit.IdLibro, data);
                if (response) {
                    await onSave(); // Llamar a la función onSave para actualizar la lista de libros y volver a la pantalla de consulta
                    reset(); // Limpiar el formulario
                } else {
                    console.error("No se pudo actualizar el libro");
                }
            }
        } catch (error) {
            console.error("Error al guardar el libro:", error);
        }
    }

    return (
        <>
            <h1 className="text-center mb-4">Formulario de Libro</h1>
            <form onSubmit={handleSubmit(onSubmit)}> 

                {/* Campo de Titulo y sus validaciones */}
                <div className="mb-3">
                    <label htmlFor="Titulo" className="form-label">Título:</label>
                    <input 
                        id="Titulo" 
                        name="Titulo" 
                        type="text" 
                        className={`form-control ${errors.Titulo ? 'is-invalid' : ''}`}
                        {...register("Titulo", { required: "El título es obligatorio" })}
                    />
                    {errors.Titulo && <div className="invalid-feedback">{errors.Titulo.message}</div>}
                </div>

                {/* Campo de Autor y sus validaciones */}
                <div className="mb-3">
                    <label htmlFor="Autor" className="form-label">Autor:</label>
                    <input 
                        id="Autor" 
                        name="Autor" 
                        type="text" 
                        className={`form-control ${errors.Autor ? 'is-invalid' : ''}`}
                        {...register("Autor", { required: "El autor es obligatorio" })}
                    />
                    {errors.Autor && <div className="invalid-feedback">{errors.Autor.message}</div>}
                </div>

                {/* Campo de año de publicacion y sus validaciones  */}
                <div className="mb-3">
                    <label htmlFor="AnioPublicacion" className="form-label">Año de Publicación:</label>
                    <input 
                        id="AnioPublicacion" 
                        name="AnioPublicacion" 
                        type="number" 
                        className={`form-control ${errors.AnioPublicacion ? 'is-invalid' : ''}`}
                        {...register("AnioPublicacion", { required: "El año de publicación es obligatorio", min: { value: 1600, message: "El año debe ser mayor a 1600" }, max: { value: new Date().getFullYear(), message: `El año no puede ser mayor al año actual (${new Date().getFullYear()})` } })}
                    />
                    {errors.AnioPublicacion && <div className="invalid-feedback">{errors.AnioPublicacion.message}</div>}
                </div>

                <button type="submit" className="btn btn-primary">Guardar</button>
                <button type="button" className="btn btn-secondary ms-2" onClick={() => {reset(); onCancel()}}>Cancelar</button>
            </form>
            
        </>
    );
}

export default LibroForm;