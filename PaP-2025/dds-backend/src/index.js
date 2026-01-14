import express from 'express';
import cors from 'cors';
import { categorias_router } from './routes/categorias.routes.js';
import { articulos_router } from './routes/articulos.routes.js';
import { inicializarBase } from './databases/initialize.js';
import { seguridad_router } from './routes/seguridad.routes.js';
import { usuarios_router } from './routes/usuarios.routes.js';

const app = express();
const PORT = process.env.PORT || 4000;
app.use(express.json());
app.use(cors())

app.use('/api/categorias', categorias_router.router);
app.use('/api/articulos', articulos_router.router);
app.use('/api/seguridad', seguridad_router.router);
app.use('/api/usuarios', usuarios_router.router);

app.listen(PORT, () => {
    // Inicializar la base de datos
    inicializarBase()
        .then(() => console.log('Base de datos inicializada correctamente'))
        .catch(err => console.error('Error al inicializar la base de datos:', err));
    console.log(`Server is running on http://localhost:${PORT}`);
});