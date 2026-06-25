import { Schema, model } from "mongoose";

const EsquemaUsuario = new Schema({
    nombre: String,
    correo: String,
    telefono: String,
    direccion: String
});

export const TablaUsuario = model("Usuario", EsquemaUsuario);