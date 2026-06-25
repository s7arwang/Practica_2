import { TablaProducto } from "../models/producto.models.js";

TablaProducto.create({
    nombre: "Laptop HP",
    precio: 12000,
    stock: 10,
    categoria: "Tecnologia"
});

export const testProducto = () => console.log("Controlador Producto funcionando");