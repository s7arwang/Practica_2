import { TablaFavorito } from "../models/favorito.model.js";

TablaFavorito.create({
    usuarioId: "001",
    productoId: "001"
});

export const testFavorito = () => console.log("Controlador Favorito funcionando");