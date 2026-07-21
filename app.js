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

app.listen(puerto, ()=>{
    console.log(`Servidor funcionando !! en el puerto ${puerto}`); 
});

