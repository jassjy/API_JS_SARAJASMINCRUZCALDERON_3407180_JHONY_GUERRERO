import express from "express"

const app = express();
const puerto = 3000;

app.get("/" , (req,res)=>{
    res.send("Hola Instructor Jonny")
});

app.listen(puerto, ()=>{
    console.log("Servidor funcionando !!")
});

