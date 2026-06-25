import { TablaCompra } from "../models/compra.model.js";

TablaCompra.create({
    usuarioId: "001",
    productoId: "001",
    cantidad: 2,
    total: 24000,
    direccionEntrega: "Aguascalientes"
});

export const testCompra = () => console.log("Controlador Compra funcionando");