import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";


const Domicilios= sequelize.define("Domicilios", {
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
    Direccion: {
        type: DataTypes.STRING(255),
        allowNull:false,
    },
    Fecha_entrega:{
        type:DataTypes.DATE,
        allowNull:true,
    },
    Estado:{
        type:DataTypes.ENUM("procesando","Entregado","Cancelada","en Camino"),
        allowNull: false,
    },

})


export default Domicilios;