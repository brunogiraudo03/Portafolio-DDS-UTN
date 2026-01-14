// src/App.js
import React, { useState, useEffect } from 'react';
import Publicacion from './components/Publicacion';
import FormularioNuevaPublicacion from './components/FormularioNuevaPublicacion';
import './App.css';

// Estos serían los datos que "vendrían de una API"
const datosSimuladosApi = [
  { id: 1, autor: 'Ana coder', titulo: 'Mi primer día con React', contenido: '¡Hoy empecé a aprender React y estoy emocionada! Los componentes son geniales.' },
  { id: 2, autor: 'Luis Dev', titulo: 'useEffect al rescate', contenido: 'Descubriendo cómo useEffect puede manejar efectos secundarios. Muy potente.' },
];

function App() {
  const [publicaciones, setPublicaciones] = useState([]); // Inicia vacío, se llenará desde el "API"
  const [isLoading, setIsLoading] = useState(true); // Estado para la carga

  // useEffect para simular la carga de datos al montar el componente
  useEffect(() => {
    console.log("App.js: useEffect ejecutándose para cargar datos iniciales.");
    // Simulamos una llamada a API
    setTimeout(() => {
      setPublicaciones(datosSimuladosApi); // Cargamos los datos simulados
      setIsLoading(false); // Finalizamos la carga
      console.log("App.js: Datos cargados, isLoading es false.");
    }, 1500); // Esperamos 1.5 segundos
  }, []);

  const handleNuevaPublicacion = (nuevaPublicacionData) => {
    const nuevaPublicacionConId = {
      ...nuevaPublicacionData,
      id: Date.now()
    };
    setPublicaciones(prevPublicaciones => [nuevaPublicacionConId, ...prevPublicaciones]);
  };

  // Renderizado condicional basado en isLoading y la cantidad de publicaciones
  let contenidoPublicaciones;
  if (isLoading) {
    contenidoPublicaciones = <p>Cargando publicaciones...</p>;
  } else if (publicaciones.length === 0) {
    contenidoPublicaciones = <p>No hay publicaciones aún. ¡Sé el primero en agregar una!</p>;
  } else {
    contenidoPublicaciones = publicaciones.map(pub => (
      <Publicacion
        key={pub.id}
        autor={pub.autor}
        titulo={pub.titulo}
        contenido={pub.contenido}
      />
    ));
  }

  return (
    <div className="App">
      <h1>Muro de Novedades Interactivo</h1>
      <FormularioNuevaPublicacion onNuevaPublicacion={handleNuevaPublicacion} />
      <h2>Publicaciones Recientes</h2>
      {contenidoPublicaciones}
    </div>
  );
}

export default App;