// Carga las variables de entorno desde el archivo .env
import dotenv from 'dotenv';
dotenv.config();

// Importaciones necesarias para la app

import sequelize from './db.js';                // Conexión a la base de datos
import express from 'express';                  
import cors from 'cors';                        
import router from './routes/products.js';      // Rutas para productos
import path from 'path';                        // Utilidades para manejar rutas
import { fileURLToPath } from 'url';            // Convierte la URL del módulo a ruta de archivo


import Product from './models/Product.js';      // Modelo Product de Sequelize para cargar productos iniciales

const app = express();
const port = process.env.PORT || 3000;

// Se obtiene la ruta absoluta del directorio actual (por ser módulo ES)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, '../../frontend')));

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas de la API
app.use('/api/products', router);

// // Sincronización de BDD y carga de datos iniciales

sequelize.sync({ force: true })
    .then(async () => {
        console.log('Base de datos sincronizada. Tablas creadas/actualizadas.');

        const initialProducts = [
            { name: "Producto A", description: "Descripción A", price: 10.99, stock: 100 },
            { name: "Producto B", description: "Descripción B", price: 5.50, stock: 50 },
            { name: "Producto C", description: "Descripción C", price: 20.00, stock: 10 },
        ];

        // Solo carga productos si la tabla está vacía
        const count = await Product.count();
        if (count === 0) {
            await Product.bulkCreate(initialProducts);
            console.log('Productos iniciales cargados.');
        } else {
            console.log('Productos ya existen, no se cargaron.');
        }
    })
    .catch(err => {
        console.error('Error al sincronizar la base de datos:', err);
    });
    

// Iniciar servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`)
});
