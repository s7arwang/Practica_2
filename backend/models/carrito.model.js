import { Schema, model } from "mongoose";

const EsquemaCarrito = new Schema({
    usuarioId: String,
    productoId: String,
    cantidad: Number,
    total: Number
});

export const TablaCarrito = model("Carrito", EsquemaCarrito);