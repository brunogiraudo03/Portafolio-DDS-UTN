const express = require('express');
const router = express.Router();

const articulos = require('../models/articulosModel');
const { Op, ValidationError } = require('sequelize');

router.get('/api/articulos', async function (req, res) {
    // #swagger.tags = ['Articulos]
    // #swagger.summary = 'obtiene todos los articulos'
    // consulta de articulos con filtros y paginación

    let where = {};
    if (req.query.Nombre != undefined && req.query.Nombre !== "") {
        where.Nombre = {
            [Op.like]: "%" + req.query.Nombre + "%",
        };
    }
    if (req.query.Activo != undefined && req.query.Activo !== "") {
        where.Activo = req.query.Activo === "true";
    }
    const Pagina = req.query.Pagina ?? 1;
    const TamañPagina = 10;
    const { count, rows } = await articulos.findAndCountAll({
        attributes: [
            "IdArticulo",
            "Nombre",
            "Precio",
            "Stock",
            "FechaAlta",
            "Activo"
        ],
        order: [["Nombre", "ASC"]],
        where,
        offset: (Pagina -1) * TamañPagina,
        limit: TamañPagina
    });

    return res.json({ Items: rows, RegistrosTotal: count });
});

router.get('/api/articulos/:id', async function (req, res) {
    // #swagger.tags = ['Articulos']
    // #swagger.summary = 'obtiene un Articulo'
     // #swagger.parameters['id'] = { description: 'identificador del Articulo...' }
    let items = await articulos.findOne({
        attributes: [
            "IdArticulo",
            "Nombre",
            "Precio",
            "CodigoDeBarra",
            "IdCategoria",
            "Stock",
            "FechaAlta",
            "Activo"
        ],
        where: { IdArticulo: req.params.id },
    });
    res.json(items);
});

router.post('/api/articulos/', async (req, res) => {
    // #swagger.tags = ['Articulos']
    // #swagger.summary = 'agrega un Articulo'
    /*    #swagger.parameters['item'] = {
                    in: 'body',
                    description: 'nuevo Artículo',
                    schema: { $ref: '#/definitions/Articulos' }
        } */
    try {
        let item = await articulos.create({
            Nombre:  req.body.Nombre,
            Prcio: req.body.Precio,
            CadigoDeBarra: req.body.CodigoDeBarra,
            IdCategoria: req.body.IdCategoria,
            Stock: req.body.Stock,
            FechaAlta: req.body.FechaAlta,
            Activo: req.body.Activo
        });
        res.status(200).json(item.dataValues);
    } catch (err) {
        if (err instanceof ValidationError) {
            let message = '';
            err.errors.forEach((x) => message += (x.path ?? 'campo') + ": " + x.message + '/n');
            res.status(400).json({message : message});
        } else {
            throw err;
        }
    }
});

router.put('/api/articulos/:id', async (req, res) => {
    // #swagger.tags = ['Articulos]
    // #swagger.summary = 'actualiza un artículo'
    // # swagger.parameters['id'] = { description: 'identificador del artículo...' }
    /*  #swagger.parameters['Articulo'] = {
        in: 'body',
        description: 'Articulo a actualizar',
        shema: { $ref: '#/definitions/Articulos' }
    } */

        try {
            let item = await articulos.findOne({
                attributes: [
                    "IdArticulo",
                    "Nombre",
                    "Precio",
                    "CodigoDeBarra",
                    "IdCategoria",
                    "Stock",
                    "FechaAlta",
                    "Activo",
                ],
                where: { IdArticulo: req.params.id },
            });
            if (!item) {
                res.status(404).json({ message: "Articulo no encontrado" });
                return;
            }
            item.Nombre = req.body.Nombre;
            item.Precio = req.body.Precio;
            item.CodigoDeBarra = req.body.CodigoDeBarra;
            item.IdCategoria = req.body.IdCategoria;
            item.Stock = req.body.Stock;
            item.FechaAlta = req.body.FechaAlta;
            item.Activo = req.body.Activo;
            await item.save();
            res.sendStatus(204);
        } catch (err) {
            if (err instanceof ValidationError) {
                let message = '';
                err.errors.forEach((x) => message += x.path + ": " + x.message + '/n');
                res.status(400).json({message: message});
            } else {
                throw err;
            }
        }
});

router.delete('/api/articulos/:id', async (req, res) => {
    // #swagger.tags = ['Articulos']
    // #swagger.summary = 'elimina un Articulo'
    // #swagger.parameters['id'] = { description: 'identificador del Articulo..' }
    let bajaFisica = false;
    if (bajaFisica) {
        let filasBorradas = await articulos.destroy({
            where: { IdArticulo: req.params.id },
        });
        if (filasBorradas == 1) res.sendStatus(200);
        else res.sendStatus(404);
    } else {
        // baja lógica, si esta activo lo desactiva y viceversa
        try {
            let data = await articulos.sequelize.query(
                "UPDATE articulos SET Activo = case when Activo = 1 then 0 else 1 end WHERE IdArticulo = :IdArticulo",
                {
                    replacements: { IdArticulo: +req.params.id },
                }
            );
            res.sendStatus(200);
        } catch (err) {
            if (err instanceof ValidationError) {
                const message = err.errors.map((x) => x.message);
                res.status(404).json(message);
            } else {
                throw err;
            }
        }
    }
});

module.exports = router;