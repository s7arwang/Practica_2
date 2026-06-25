import { Schema, model } from "mongoose";

const EsquemaProducto = new Schema({
    nombre: String,
    precio: Number,
    stock: Number,
    categoria: String
});

export const TablaProducto = model("Producto", EsquemaProducto);