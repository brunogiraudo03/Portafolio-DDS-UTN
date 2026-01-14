import React, { useState, useEffect } from "react";
import { libros_services } from "./services/libros.service";
import LibrosTable from "./components/LibrosTable";
import { useForm } from "react-hook-form";
import LibroForm from "./components/LibroForm";

function LibrosPage() {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm(); // useForm para manejar el formulario de búsqueda

  const [loading, setLoading] = useState(true); // para manejar el estado de carga
  const [libros, setLibros] = useState([]); // para almacenar la lista de libros
  const [bookToEdit, setBookToEdit] = useState(null); // Estado para manejar el libro a editar si es necesario
  const [accion, setAccion] = useState("C"); // accion puede ser "A", "M", "C"

  // funcion para obtener los libros desde el servicio, con o sin filtro por titulo
  const fetchLibros = async (search) => {
      try {
        if (search) {
          const response = await libros_services.getLibrosByTitulo(search);
          setLibros(response);
        } else {
          const response = await libros_services.getLibros();
          setLibros(response);
        }
      } catch (error) {
        console.error("Error al obtener los libros:", error);
      } finally {
        setLoading(false);
      }
    
  };

    // useEffect para cargar los libros al montar el componente, sin filtro
  useEffect(() => {
    fetchLibros();
  }, []);

    // funcion para manejar el submit del formulario de busqueda
  const onSubmit = async (data) => {
    setLoading(true);
    await fetchLibros(data.search); // si ingreso algo en el campo de busqueda, llamo al servicio para filtrar los libros
  };

    // funcion para manejar la eliminación de un libro
  const handleDeleteLibro = async (id) => {
    try {
      const response = await libros_services.deleteLibro(id); // llamo al servicio
      if (!response.error) { // si no hay error, elimino el libro de la lista
        setLibros(libros.filter(libro => libro.IdLibro !== id)); // actualizo el estado de libros para eliminar el libro eliminado
      } else {
        console.error("No se pudo eliminar el libro");
      }
    } catch (error) {
      console.error("Error al eliminar el libro:", error);
    }
  }

  // funcion para manejar la edición de un libro, solo busca el libro por id y lo guarda en el estado bookToEdit
  // luego cambia la acción a "M" para mostrar el formulario de edición
  const onEdit = async (id) => {
    const libro = await libros_services.getLibroById(id);
    setBookToEdit(libro);
    setAccion("M");
  }

  return (
    <>
      {accion === "C" && (
        <>
          <h1 className="text-center mb-4">Lista de Libros</h1>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row mb-3">
              <div className="col-6">
                <label htmlFor="search" className="form-label">
                  Título:
                </label>
                <input
                  id="search"
                  name="search"
                  type="text"
                  className="form-control"
                  {...register("search", { required: false })}
                />
                <span className="text-danger">
                  {errors?.search && errors.search.message}
                </span>
              </div>
              <div className="col-3 mt-4">
                <button type="submit" className="btn btn-primary w-100">
                  Buscar
                </button>
              </div>
              <div className="col-3 mt-4">
                <button type="button" className="btn btn-success w-100" onClick={() => setAccion("A")}>
                  Crear
                </button>
              </div>
            </div>
          </form>
          {loading ? (
            <p>Cargando libros...</p>
          ) : libros.length > 0 ? (
            <LibrosTable libros={libros} onDelete={handleDeleteLibro} onEdit={onEdit}/>
          ) : (
            <p>No hay libros disponibles que cumplan con lo solicitado.</p>
          )}
        </>
      )}

      {/* Aquí puedes agregar mensajes de éxito, error u otros componentes auxiliares si lo deseas */}

      {accion === "A" && (
        < LibroForm
            onSave={async () => {
                setAccion("C");
                setLoading(true);
                await fetchLibros();
            }}
            onCancel={() => setAccion("C")}
            bookToEdit={null} // No hay libro para editar al crear uno nuevo
        />
      )}

      {accion === "M" && (
        < LibroForm
            onSave={async () => {
                setAccion("C");
                setLoading(true);
                await fetchLibros();
            }}
            onCancel={() => setAccion("C")}
            bookToEdit={bookToEdit} // Pasar el libro a editar
        />
      )}
    </>
  );
}

export default LibrosPage;
