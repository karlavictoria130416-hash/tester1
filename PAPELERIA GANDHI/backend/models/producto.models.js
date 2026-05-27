import { Schema, model } from "mongose";


const EsquemaProductos = new Schema({
    producto: String,
    stock: Number,
    precio: Number,
})

export const TablaProdctos = new model("TablaProdctos", EsquemaProductos) 