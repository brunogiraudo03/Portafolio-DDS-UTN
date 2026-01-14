const express = require('express');
const cors = require('cors');
const { Sequelize, DataTypes } = require('sequelize');
const app = express();
const port = 3000; // Puerto para el backend

// Middlewares
app.use(cors()); // Habilita CORS
app.use(express.json()); // Permite a Express leer JSON

// Configuración de Sequelize con SQLite
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './reparacion.sqlite' // Archivo de base de datos
});

const Reparacion = sequelize.define('Reparacion', {
    idReparacion: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    fechaReparacion: {
        type: DataTypes.DATE,
        allowNull: false
    },
    nombreCliente: {
        type: DataTypes.STRING,
        maxLength: 50,
        allowNull: false
    },
    tipoEquipo: {
        type: DataTypes.STRING,
        maxLength: 30,
        allowNull: false
    },
    descricionProblema: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    estado: {
        type: DataTypes.STRING,
        maxLength: 25,
        allowNull: false
    },
    costoEstimado: {
        type: DataTypes.FLOAT,
    },
    pagado: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
},{
    // Opciones adicionales del modelo
    // timestamps: false // Descomentar si no quieren que Sequelize agregue campos createdAt y updatedAt
});

async function seedDatabase() {
    try {
        const reparacionesIniciales = [
            { fechaReparacion: '2023-10-01', nombreCliente: 'Juan Perez', tipoEquipo: 'Laptop', descricionProblema: 'Pantalla rota', estado: 'Pendiente', costoEstimado: 150.00, pagado: false },
            { fechaReparacion: '2023-10-02', nombreCliente: 'Maria Garcia', tipoEquipo: 'Celular', descricionProblema: 'Batería agotada', estado: 'En proceso', costoEstimado: 50.00, pagado: false },
            { fechaReparacion: '2023-10-03', nombreCliente: 'Carlos Lopez', tipoEquipo: 'Tablet', descricionProblema: 'No enciende', estado: 'Completada', costoEstimado: 100.00, pagado: true },
            { fechaReparacion: '2023-10-04', nombreCliente: 'Ana Rodriguez', tipoEquipo: 'Laptop', descricionProblema: 'Teclado dañado', estado: 'Pendiente' },
            { fechaReparacion: '2023-10-05', nombreCliente: 'Jose Fernandez', tipoEquipo: 'Celular', descricionProblema: 'Cámara rota', estado: 'En proceso' },
            { fechaReparacion: '2023-10-06', nombreCliente: 'Laura Diaz', tipoEquipo: 'Tablet', descricionProblema: 'Conexión Wi-Fi fallando', estado: 'Completada', costoEstimado: 75.00, pagado: true },
            { fechaReparacion: '2023-10-07', nombreCliente: 'Martin Martinez', tipoEquipo: 'Laptop', descricionProblema: 'Sobrecalentamiento constante', estado: 'Pendiente' },
        ];
        Reparacion.bulkCreate(reparacionesIniciales);
        console.log('Datos iniciales insertados en la base de datos.');
    }
    catch (error) {
        console.error('Error al insertar datos iniciales:', error);
    }
}


app.get('/', async (req, res) => {
    res.send('API de Reparaciones en funcionamiento!');
});

sequelize.sync({ force: true }) // Elimina y vuelve a crear la tabla cada vez que se inicia el servidor
    .then(() => {
        console.log('Base de datos sincronizada.');
        return seedDatabase(); // Llama a la función de seeding
    })
    .then(() => {
        app.listen(port, () => {
            console.log(`Servidor backend escuchando en http://localhost:${port}`);
        });
    })
    .catch((error) => {
        console.error('Error al sincronizar la base de datos:', error);
});

app.get('/reparaciones', async (req, res) => {
    try {
        const reparaciones = await Reparacion.findAll();
        res.json(reparaciones);
    } catch (error) {
        console.error('Error al obtener reparaciones:', error);
        res.status(500).json({ error: 'Error al obtener reparaciones' });
    }
});

app.get('/reparaciones/buscar/:cliente', async (req, res) => { 
    const cliente = req.params.cliente;
    try {
        const reparaciones = await Reparacion.findAll({
            where: {
                nombreCliente: cliente
            }
        });
        res.json(reparaciones);
    } catch (error) {
        console.error('Error al buscar reparaciones:', error);
        res.status(500).json({ error: 'Error al buscar reparaciones' });
    }
});
