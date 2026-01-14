import { DataTypes } from 'sequelize';

const tareasAttributes = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    descripcion: {
        type: DataTypes.STRING,
        allowNull: false,
    },
};

const tareasMethods = {
    timestamps: false
    }

const tareasModel = {
    tareasAttributes,
    tareasMethods,
};

export default tareasModel;
