import { Schema, model } from "mongoose";

const EsquemaCompra = new Schema({
    usuarioId: String,
    productoId: String,
    cantidad: Number,
    total: Number,
    direccionEntrega: String
});

export const TablaCompra = model("Compra", EsquemaCompra);