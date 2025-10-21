import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const categoria= sequelize.define("Categorias", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  descripcion: {
    type: DataTypes.STRING(255),
    allowNull:true,

  },

})

export default categoria;