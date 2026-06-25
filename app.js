import mongoose from "mongoose";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { testUsuario } from "./backend/controllers/usuario.controllers.js";
import { testProducto } from "./backend/controllers/producto.controllers.js";
import { testFavorito } from "./backend/controllers/favorito.controllers.js";
import { testCarrito } from "./backend/controllers/carrito.controllers.js";
import { testCompra } from "./backend/controllers/compra.controllers.js";

dotenv.config();

mongoose.connect(process.env.url_db)

.then(() => console.log("Funciono la base de datos"))
.catch((error) => console.log("No funciona la base de datos"));

const app = express();

app.use(cors());

app.listen(4000, () =>
    console.log("Servidor funcionando correctamente")
);

testUsuario();
testProducto();
testFavorito();
testCarrito();
testCompra();