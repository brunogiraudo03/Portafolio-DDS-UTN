const express = require('express');

const app = express();

const port = 3000;

const routerProductos = require('./routers/producto.js');
app.use('/productos', routerProductos);

app.use(express.json());

app.listen(port, () => {
    console.log(`Servidor Express.js en funcionamiento en el puerto ${port}`);
});

app.get('/', (req, res) => {
    res.send('<img src="https://img.freepik.com/vector-premium/lindo-huevo-gallina-feliz-personaje-animado-huevo-gallina-concepto-pascua_92289-1205.jpg?w=360" alt="descripción_de_la_imagen">');
});

app.post('/servicios', (req, res) => {
    const servicio = req.body;
    res.send(`Guardar nuevo producto: ${JSON.stringify(servicio)}`);
});