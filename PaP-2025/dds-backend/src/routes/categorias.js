const express = require('express');
const router = express.Router();
const categorias = require('../models/categoriasModel');


// Obtener todas las categorías
router.get('/api/categorias', async (req, res) => {
    try {
        const categorias = await categorias.findAll();
        res.json(categorias);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener las categorías' });
    }
});

router.get('/api/categorias/:id', async function (req, res) {
    let categoria = await categorias.find(
        (x) => x.IdCategoria == req.params.id
    );
    if (categoria) res.json(categoria);
    else res.status(404).json({ message: 'Categoria no encontrada' })
})


module.exports = router;
