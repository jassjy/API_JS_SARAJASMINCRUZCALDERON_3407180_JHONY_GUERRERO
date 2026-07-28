import express from "express"
//import {configDotenv} from "dotenv"
//configDotenv();
import "dotenv/config";

//const express = require
const app = express();
const puerto = process.env.PORT || 3030;


app.get("/" , (req,res)=>{
    res.send("Hola Instructor Jhonny Guerrero")
});



app.get("/saludo" , (req,res)=>{
    res.send(`<h1>Hola Ficha 3407180</h1><p>Soy Aprendiz</p>`)
});



app.get("/categoria", (req, res) => {
    res.send("Listado de categorías");
});



app.get("/productos/:categoria/:id", (req, res) => {
    const categoria = req.params.categoria;
    const id = req.params.id;
//Nuevos endpoint
    res.send(`Producto ${id} de la categoría ${categoria}`);
});


app.get("/libros/:isbn", (req, res) => {
    const isbn = req.params.isbn;

    res.send(`Libro con ISBN: ${isbn}`);
});



app.listen(puerto, ()=>{
    console.log(`Servidor http://localhost:${puerto}
        http://127.0.01:${puerto}`)
});

