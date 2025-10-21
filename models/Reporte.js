import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const reportes = sequelize.define("Reporte", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    totalVentasMensuales: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: true,
    },
    totalVentasSemanales: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
    },
    registros_totales: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    ProductoMasVendido: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    ProductoMenosVendido: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    total_Cuarentena: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
    },
    ingresos: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: true,
    },
    egresos: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: true,
    },
    fecha_generacion: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
    },
}, {

    timestamps: true 
});

export default reportes;