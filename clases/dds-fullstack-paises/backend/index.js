const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;
const {Sequelize, DataTypes} = require('sequelize');

// Middlewares
app.use(cors());            // Se habilita Cors en el servidor
app.use(express.json());    // Permite que Express entienda JSON en la request

// Configuracion sequelize
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite'
})

// Modelo de Country (país)
const Country = sequelize.define('Country', {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true // Los nombres deben ser únicos
    },
    flag: {
        type: DataTypes.STRING,     // URL de c/bandera
        allowNull: true             // Por si no tiene URL
    },
    population: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    currency: {
        type: DataTypes.STRING,
        allowNull: true
    }
});

// Sincronizar modelo con BDD
sequelize.sync({ force: true })
    .then(() => {
        console.log('Base de datos sincronizada. Tablas creadas/actualizadas.');
        seedDatabase(); // Se agregan datos iniciales
    })
    .catch(err => {
        console.error('Error al sincronizar la base de datos:', err);
    });

async function seedDatabase() {
    try {
        const count = await Country.count();
    if (count === 0) {
        console.log('Base de datos vacía. Insertando datos iniciales...');
        const latinAmericanCountries = [
            { name: 'Argentina', flag: 'https://flagcdn.com/ar.svg', population: 45376763, currency: 'ARS' },
            { name: 'Bolivia', flag: 'https://flagcdn.com/bo.svg', population: 11693337, currency: 'BOB' },
            { name: 'Brasil', flag: 'https://flagcdn.com/br.svg', population: 212559417, currency: 'BRL' },
            { name: 'Chile', flag: 'https://flagcdn.com/cl.svg', population: 19116209, currency: 'CLP' },
            { name: 'Colombia', flag: 'https://flagcdn.com/co.svg', population: 50882884, currency: 'COP' },
            { name: 'Ecuador', flag: 'https://flagcdn.com/ec.svg', population: 17643060, currency: 'USD' },
            { name: 'México', flag: 'https://flagcdn.com/mx.svg', population: 128932753, currency: 'MXN' },
            { name: 'Paraguay', flag: 'https://flagcdn.com/py.svg', population: 7132530, currency: 'PYG' },
            { name: 'Perú', flag: 'https://flagcdn.com/pe.svg', population: 32971846, currency: 'PEN' },
            { name: 'Uruguay', flag: 'https://flagcdn.com/uy.svg', population: 3473727, currency: 'UYU' }
        ];
        await Country.bulkCreate(latinAmericanCountries);
        console.log('Datos iniciales insertados correctamente.');
    } else {
        console.log('La base de datos ya contiene datos. Saltando inserción inicial.');
    }
    } catch (error) {
        console.error('Error al insertar datos iniciales:', error);
    }
}

// Ruta de prueba
app.get('/', (req, res) => {
    res.send("Backend de países funcinando!!")
});

// Ruta para obtener países
app.get('/api/countries', async (req, res) => {
    try {
        const countries = await Country.findAll();    // Busca todos los países en la BDD
        res.json(countries);                    // Los envía como JSON
    } catch (error) {
        console.error('Error al obtener los países: ', error);
        res.status(500).json({error: 'Error interno del servidor al obtener países'})
    }
});

// Se inicia el servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});

