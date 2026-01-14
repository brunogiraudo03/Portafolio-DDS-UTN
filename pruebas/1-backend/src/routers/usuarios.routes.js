import express from 'express';
import { userService } from '../services/usuarios.service.js';

const router = express.Router();


router.get('/obtenertodos', async (req, res) => {
    try {
        const usuarios = await userService.getAll();
        res.status(200).json(usuarios);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }   
});

router.get("/obtenerById/:id", async (req, res) => {
    try {
        const usuario = await userService.getById(req.params.id) // llamo al servicio de obtener por id
        res.json(usuario)
    } catch (error) {
        res.status(404).json({ error: "No existe ese usuario" })
    }
})

router.post("/crear", async (req, res) => {
    try {
        const usuario = await userService.createUser(req.body);
        res.status(201).json(usuario);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.put("/modificar", async (req, res) => {
    const { id } = req.query
    try {
        const response = await userService.updateUser(id, req.body)
        return res.json(response)
    } catch (error) {
        return res.status(500).json({ error: error.message })
    }
})

router.delete("/usuarioABorrar", async (req, res) => {
    const { id } = req.query // extraigo el query param
    try {
        const response = await userService.deleteUser(id) // invoco al servicio
        return res.json(response)
    } catch (error) {
        return res.status(400).json({ error: error.message })
    }
})

const usuariosRoutes = {
    router
};

export { usuariosRoutes };     
