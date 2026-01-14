// src/components/Publicacion.js

import React, { useState } from 'react'; // 1. Importar useState
function Publicacion({ autor, titulo, contenido }) {
    const [likes, setLikes] = useState(0)
    const handleLike = () => {
        setLikes(prevLikes => prevLikes + 1)
    };

    return (
        <div style={{ border: '1px solid #ccc', margin: '10px', padding: '10px', borderRadius: '5px' }}>
        <h3>{titulo}</h3>
        <h4>Por: {autor}</h4>
        <p>{contenido}</p>
        <button onClick={handleLike}>Me Gusta 👍</button>
        <span style={{ marginLeft: '10px' }}>({likes} {likes === 1 ? 'like' : 'likes'})</span>
        </div>
    );
}

// Definimos el componente funcional 'Publicacion'.
// Usamos desestructuración para acceder directamente a las props 'autor', 'titulo' y 'contenido'.

export default Publicacion;