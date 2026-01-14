const express = require('express');
const routerProductos = express.Router();

routerProductos.get('/:id', (req, res) => {
    const productoId = req.params.id;
    res.send(`
        <div>
            <h1>Producto con ID: ${productoId}</h1>
            <img src="https://img.freepik.com/vector-premium/lindo-huevo-gallina-feliz-personaje-animado-huevo-gallina-concepto-pascua_92289-1205.jpg?w=360" alt="descripción_de_la_imagen">
        </div>
    `);
});

module.exports = routerProductos;