import { DataTypes } from 'sequelize';

const usuariosAttributes = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nombre: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    apellido: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    usuario: {
        type: DataTypes.TEXT,
        allowNull: false,
        unique: true,
    },
    password: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    email: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    fecha_alta: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
};

const usuariosMethods = {
    timestamps: false
}

const usuariosModel = {
    usuariosAttributes,
    usuariosMethods,
};

export default usuariosModel;
