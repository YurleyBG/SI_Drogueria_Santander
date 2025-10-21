import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Devoluciones= sequelize.define("Devoluciones", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    id_cliente: {
        type: DataTypes.INTEGER,
        allowNull:false,
    },
    id_venta: {
        type: DataTypes.INTEGER,
        allowNull:false,
    },
    fecha: {
        type: DataTypes.DATE,
        allowNull:false,
    },
    motivo: {
        type: DataTypes.STRING(255),
        allowNull:false,
    },
    Estado:{
        type:DataTypes.ENUM("procesando","finalizada","Cancelada"),
        allowNull: false,
    },

})


export default Devoluciones;