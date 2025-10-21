import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const pedido= sequelize.define("pedidos", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    direccion:{
        type:DataTypes.STRING(100),
        allowNull:true,
    },
    id_cliente:{
        type:DataTypes.INTEGER,
        allowNull:false,
    },
    idProductos:{
        type:DataTypes.INTEGER,
        allowNull:false,
    },
    fecha:{
        type:DataTypes.DATE,
        allowNull:true,
    },
    Estado:{
        type:DataTypes.ENUM("finalizado","Cancelado"),
        allowNull: false,
    },

   
})


export default pedido;