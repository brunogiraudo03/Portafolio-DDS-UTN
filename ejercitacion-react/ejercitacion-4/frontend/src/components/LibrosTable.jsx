// Este componente recibe la lista de libros y los manejadores de acciones como props
const LibrosTable = ({libros, onDelete, onEdit})  => {

    // Función para confirmar la eliminación de un libro
    const deleteLibro = (id) => {
        if (window.confirm("¿Estás seguro de que deseas eliminar este libro?")) {
            onDelete(id);
        }
    };

    return (
        <>
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th scope="col">ID</th>
                        <th scope="col">Título</th>
                        <th scope="col">Autor</th>
                        <th scope="col">Año</th>
                        <th scope="col">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {libros.map((libro) => (
                        <tr key={libro.IdLibro}>
                            <td>{libro.IdLibro}</td>
                            <td>{libro.Titulo}</td>
                            <td>{libro.Autor}</td>
                            <td>{libro.AnioPublicacion}</td>
                            <td>
                                <button className="btn btn-primary me-2" onClick={() => onEdit(libro.IdLibro)}>
                                    <i class="bi bi-pencil-square"></i>
                                </button>
                                <button className="btn btn-danger" onClick={() => deleteLibro(libro.IdLibro)}>
                                    <i class="bi bi-trash3"></i>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}

export default LibrosTable;