const express = require("express");
const router = express.Router();

const usuarios = require('../models/usuariosModel');
const auth = require('../auth');

router.get('/api/usuarios', auth.authenticateJWT, async function (req, res, next) {
    try {
        // si llego hasta acá, es porque el token es válido y esta autenticado
         // ahora controlamos autorización, segun el rol
        const user = res.locals.users;
        if (user.rol !== "jefe"){
            return res.status(403).json({ Message: "Usuario no autorizado" });
        }

        const items = await usuarios.findAll();
        res.json(items);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener los usarios' });
    }
});

module.exports = router;