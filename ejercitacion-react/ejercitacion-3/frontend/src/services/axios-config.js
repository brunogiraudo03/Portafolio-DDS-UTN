// Archivo: frontend/src/services/axios-config.js
import axios from 'axios';

// Crea una instancia de Axios con la URL base de tu backend
const axiosAPI = axios.create({
  baseURL: 'http://localhost:4000/api/', // <-- ¡IMPORTANTE! Asegúrate de que este sea el puerto y la ruta de tu API
      headers: {
      'Content-Type': 'application/json',
      },
});

export default axiosAPI;
