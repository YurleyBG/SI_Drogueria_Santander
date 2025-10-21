import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";


const ventas= sequelize.define("ventas",{

    id: {
        type:DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    fecha: {
        type: DataTypes.DATE,
        allowNull: false,
        
    },
    id_vendedor:{
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    Estado:{
        type:DataTypes.ENUM("procesando","finalizada","Cancelada"),
        allowNull: false,
    },
    total:{
        type:DataTypes.DECIMAL(10,2),
        defaultValue:0,

    },
    MetodoPago: {
        type:DataTypes.ENUM("Efectivo","Debito","Nequi", "Otro"),
        allowNull:true,
    }
    
})

export default ventas;