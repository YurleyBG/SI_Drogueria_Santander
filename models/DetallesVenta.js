import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const DVentas= sequelize.define("DetalleVentas", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    id_venta: {
        type: DataTypes.INTEGER,
        allowNull:false,
    },
    id_Producto: {
        type: DataTypes.INTEGER,
        allowNull:false,
    },
    Cantidad: {
        type: DataTypes.INTEGER,
        defaultValue:0,
        allowNull:false,
    },
    subTotal: {
        type: DataTypes.DECIMAL(10,2),
        defaultValue:0,
        allowNull:false,
    },

})

export default DVentas;