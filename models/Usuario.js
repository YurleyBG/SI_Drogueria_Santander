import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";


const usuario= sequelize.define("usuario", {
    id: {
        type:DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,

    },
    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    direccion : {
        type: DataTypes.STRING(100),
        allowNull: false,

    },
    telefono:{
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    correo: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    cedula:{
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
    },
    username:{
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    password:{
        type: DataTypes.STRING(100),
        allowNull: false,

    },
    rol:{
        type: DataTypes.STRING(50),
        allowNull: false,

    },
    estado:{
        type: DataTypes.ENUM("Activo", "Inactivo"),
        allowNull: true,

    },
})

export default usuario;