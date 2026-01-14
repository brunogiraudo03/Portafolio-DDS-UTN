const {Sequelize} = require('sequelize');   // IMPORTAR LIBRERIA SEQUELIZE
const sequelize = new Sequelize(            // IN
    {
        dialect: 'sqlite',
        storage: 'productos_app.sqlite',
        logging: false
    }
);

module.exports = sequelize;