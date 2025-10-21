import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const proveedor=sequelize.define("Proveedores",{

    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    nombre:{
        type: DataTypes.STRING(100),
        allowNull: false,
        
    },
    telefono:{
        type: DataTypes.STRING(10),
        allowNull: false,

    },
    correo:{
        type: DataTypes.STRING(50),
        allowNull: false,

    },
    direccion: {
        type: DataTypes.STRING(40),
        allowNull: false,

    },
    Estado:{
        type: DataTypes.ENUM("activo", "inactivo"),
        allowNull: false,
    },
})

export default proveedor;