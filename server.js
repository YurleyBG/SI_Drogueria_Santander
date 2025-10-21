import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/db.js";
import Producto from "./models/Productos.js";
import Categoria from "./models/Categoria.js";
import Proveedor from "./models/Proveedor.js";
import DetalleVenta from "./models/DetallesVenta.js";
import  Devolucion from "./models/Devoluciones.js";
import  Domicilio from "./models/Domicilios.js";
import Pedido from "./models/Pedidos.js";
import  Inventario from "./models/Inventario.js";
import Usuario  from "./models/Usuario.js";
import Reporte from "./models/Reporte.js";
import Ventas from "./models/Ventas.js";
import forma_farmaceutica from "./models/FormaFarmaceutica.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json("funciona");
});

sequelize
.authenticate()
.then(() => console.log("✅ Conexión exitosa a la base de datos MariaDB"))
.catch((err) => console.error("❌ Error al conectar con la base de datos:", err));


sequelize
.sync({ alter: true }) 
.then(() => console.log("🧩 Tablas sincronizadas correctamente"))
.catch((err) => console.error("❌ Error al sincronizar tablas:", err));

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});