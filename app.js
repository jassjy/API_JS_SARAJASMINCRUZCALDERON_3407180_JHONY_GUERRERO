const express = require("express");
const app = express();
const fs = require("fs");
const path = require("path");

app.use(express.json());

const PORT = process.env.PORT || 3030;
const rutaArchivo = path.join(__dirname, "aprendices.json");

// Endpoint principal
app.get("/", (req, res) => {
    res.send("Hola 3407180 del SENA");
});

// LISTAR todos los aprendices
app.get("/api/aprendices", (req, res) => {
    fs.readFile(rutaArchivo, "utf-8", (error, data) => {
        if (error) {
            return res.status(500).json({ mensaje: "Error al leer datos" });
        }
        const aprendices = JSON.parse(data);
        res.json(aprendices);
    });
});

// CREAR un nuevo aprendiz
app.post("/api/aprendices", (req, res) => {
    const nuevoAprendiz = req.body;

    fs.readFile(rutaArchivo, "utf-8", (error, data) => {
        if (error) {
            return res.status(500).json({ mensaje: "Error al leer datos" });
        }

        const aprendices = JSON.parse(data);
        aprendices.push(nuevoAprendiz);

        fs.writeFile(rutaArchivo, JSON.stringify(aprendices, null, 2), (error) => {
            if (error) {
                return res.status(500).json({ mensaje: "Error al guardar" });
            }
            res.status(201).json(nuevoAprendiz);
        });
    });
});

// EDITAR un aprendiz por ID
app.put("/api/aprendices/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const datosActualizados = req.body;

    fs.readFile(rutaArchivo, "utf-8", (error, data) => {
        if (error) {
            return res.status(500).json({ mensaje: "Error al leer datos" });
        }

        const aprendices = JSON.parse(data);
        const index = aprendices.findIndex(a => a.id === id);

        if (index === -1) {
            return res.status(404).json({ mensaje: "Aprendiz no encontrado" });
        }

        aprendices[index] = { ...aprendices[index], ...datosActualizados };

        fs.writeFile(rutaArchivo, JSON.stringify(aprendices, null, 2), (error) => {
            if (error) {
                return res.status(500).json({ mensaje: "Error al guardar" });
            }
            res.json(aprendices[index]);
        });
    });
});

// ELIMINAR un aprendiz por ID
app.delete("/api/aprendices/:id", (req, res) => {
    const id = parseInt(req.params.id);

    fs.readFile(rutaArchivo, "utf-8", (error, data) => {
        if (error) {
            return res.status(500).json({ mensaje: "Error al leer datos" });
        }

        const aprendices = JSON.parse(data);
        const index = aprendices.findIndex(a => a.id === id);

        if (index === -1) {
            return res.status(404).json({ mensaje: "Aprendiz no encontrado" });
        }

        aprendices.splice(index, 1);

        fs.writeFile(rutaArchivo, JSON.stringify(aprendices, null, 2), (error) => {
            if (error) {
                return res.status(500).json({ mensaje: "Error al guardar" });
            }
            res.json({ mensaje: "Aprendiz eliminado" });
        });
    });
});

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});