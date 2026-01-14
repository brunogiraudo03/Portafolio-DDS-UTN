import { DataTypes, Model } from 'sequelize';
import sequelize from "../db.js";

class Product extends Model {}

Product.init({
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    description:{
        type: DataTypes.STRING,
        allowNull: false,

    },
    price:{
        type: DataTypes.FLOAT,
        allowNull: false,
        
    },
    stock:{
        type: DataTypes.INTEGER,
        allowNull: false,
        
    }
},
{
    sequelize,
    modelName: 'Product',
    tableName: 'products',
    timestamps: false,
});

export default Product;