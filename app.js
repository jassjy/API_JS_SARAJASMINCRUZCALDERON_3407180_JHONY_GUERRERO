import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// Endpoint raíz
app.get('/', (req, res) => {
    res.send('<h1>Primer endpoint ruta raiz</h1>');
});

// Endpoint ejemplo
app.get('/rutaejemplo', (req, res) => {
    res.status(200)
    res.json({"mensaje": "Hola desde la ruta ejemplo"});
});

// Endpoint 1: Obtener usuario por ID
app.get('/usuario/:id', (req, res) => {
    const id = req.params.id;
    
    if (id === '1') {
        res.status(200).json({
            "estado": "éxito",
            "usuario": {
                "id": 1,
                "nombre": "Jesús",
                "email": "jesus@email.com"
            }
        });
    } else if (id === '2') {
        res.status(200).json({
            "estado": "éxito",
            "usuario": {
                "id": 2,
                "nombre": "María",
                "email": "maria@email.com"
            }
        });
    } else {
        res.status(404).json({
            "estado": "error",
            "mensaje": "Usuario no encontrado"
        });
    }
});

// Endpoint 2: Crear nuevo usuario (POST) - SIN express.json()
app.post('/usuario', (req, res) => {
    // Sin express.json(), req.body NO se parsea automáticamente
    // Podemos usar req.query o req.params como alternativa
    
    // Opción 1: Usar query parameters (URL: /usuario?nombre=Carlos&email=carlos@email.com)
    const nombre = req.query.nombre;
    const email = req.query.email;
    
    // Validar datos
    if (!nombre || !email) {
        return res.status(400).json({
            "estado": "error",
            "mensaje": "Faltan datos: nombre y email son obligatorios. Usa query params: ?nombre=XXX&email=XXX"
        });
    }
    
    // Simular creación exitosa
    const nuevoUsuario = {
        id: Math.floor(Math.random() * 1000),
        nombre: nombre,
        email: email,
        fecha_creacion: new Date().toISOString()
    };
    
    res.status(201).json({
        "estado": "éxito",
        "mensaje": "Usuario creado correctamente (usando query params)",
        "usuario": nuevoUsuario
    });
});

// Inicio del servidor
app.listen(PORT, () => {
    console.log(`Servidor: is http://localhost:${PORT}`);
});