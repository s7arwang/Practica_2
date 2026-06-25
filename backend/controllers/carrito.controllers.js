import { TablaCarrito } from "../models/carrito.model.js";

TablaCarrito.create({
    usuarioId: "001",
    productoId: "001",
    cantidad: 2,
    total: 24000
});

export const testCarrito = () => console.log("Controlador Carrito funcionando");