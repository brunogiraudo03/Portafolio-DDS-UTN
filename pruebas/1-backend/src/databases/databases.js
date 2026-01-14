import { Sequelize } from 'sequelize';
import tareasModel from '../models/tareas.js';
import usuariosModel from '../models/usuarios.js';

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './db.sqlite',
});

sequelize.define('Tareas', tareasModel.tareasAttributes, tareasModel.tareasMethods);
sequelize.define('Usuarios', usuariosModel.usuariosAttributes, usuariosModel.usuariosMethods);

sequelize.models.Tareas.belongsTo(sequelize.models.Usuarios,{
    foreignKey: 'usuario_id'
});

export default sequelize;
