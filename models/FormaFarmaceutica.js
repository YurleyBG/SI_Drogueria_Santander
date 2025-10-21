import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const FFarmaceutica= sequelize.define("forma_farmaceutica", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    forma:{
        type:DataTypes.STRING(100),
        allowNull:true,
    },
   
})


export default FFarmaceutica;