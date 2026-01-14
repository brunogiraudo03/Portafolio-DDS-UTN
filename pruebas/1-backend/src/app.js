import express from 'express';
import cors from 'cors';
import { usuariosRoutes } from './routers/usuarios.routes.js';


const app = express();
app.use(express.json());

const corsOptions = {
    origin: '*',
};

app.use(cors(corsOptions));

app.use("/usuarios", usuariosRoutes.router);

export default app;
