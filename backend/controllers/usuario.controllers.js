import { TablaUsuario } from "../models/usuario.models.js";

TablaUsuario.create({
    nombre: "Victor",
    correo: "Victor@gmail.com",
    telefono: "38878298",
    direccion: "Aguascalientes"
});

export const testUsuario = () => console.log("Controlador Usuario funcionando");