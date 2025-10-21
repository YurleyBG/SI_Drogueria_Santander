import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Inventario= sequelize.define("inventario", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    id_producto: {
        type: DataTypes.INTEGER,
        allowNull:false,
    },
    stock: {
        type: DataTypes.INTEGER,
        defaultValue:0,
        allowNull:false,
    },
    id_categoria: {
        type: DataTypes.INTEGER,
        allowNull:false,
    },
    temperatura:{
        type:DataTypes.ENUM("Ambiente", "Cadena de frio", "Otro"),
        allowNull:true,
    },
    id_proveedor: {
        type: DataTypes.INTEGER,
        allowNull:false,
    },
    id_formaFarmaceutica:{
        type: DataTypes.INTEGER,
        allowNull:false,
    }

})


export default Inventario;