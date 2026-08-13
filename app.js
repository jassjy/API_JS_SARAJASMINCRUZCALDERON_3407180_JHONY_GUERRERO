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



// Endpoint 1: Obtener usuario por ID (GET)
app.get('/usuario/:id', (req, res) => {
    const id = req.params.id;
    
    if (id === '1') {
        res.status(200).json({
            "estado": "éxito",
            "usuario": {
                "id": 1,
                "nombre": "Juan Pérez",
                "email": "juan@email.com"
            }
        });
    } else if (id === '2') {
        res.status(200).json({
            "estado": "éxito",
            "usuario": {
                "id": 2,
                "nombre": "María García",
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


// Endpoint 2: Obtener usuario por registro (GET)
//Como ejemplo para mostrar cómo se pueden pasar parámetros de consulta en la URL, se implementa este endpoint que recibe nombre y email como parámetros de consulta. 
//http://localhost:3000/usuario?nombre=Sara&email=s4nsy150@gmail.com
app.get('/usuario', (req, res) => {
    const { nombre, email } = req.query;

    if (nombre && email) {
        res.status(200).json({
            "estado": "éxito",        

            "usuario": {
                "nombre": nombre,
                "email": email
            }
        });
    } else {
        res.status(400).json({
            "estado": "error",

            "mensaje": "Debes proporcionar nombre y email como parámetros de consulta"
        });
    }
});


// Endpoint 2: Actualizar usuario (PUT)
app.put('/usuario/:id', (req, res) => {
    const id = req.params.id;
    const { nombre, email } = req.query;
    
    // Validar que el ID exista
    if (id !== '1' && id !== '2') {
        return res.status(404).json({
            "estado": "error",
            "codigo": 404,
            "mensaje": `Usuario con ID ${id} no encontrado`
        });
    }
    
    // Validar que se envíen datos para actualizar
    if (!nombre && !email) {
        return res.status(400).json({
            "estado": "error",
            "codigo": 400,
            "mensaje": "Debes proporcionar al menos un campo para actualizar (nombre o email)"
        });
    }
    
    // Simular actualización exitosa
    res.status(200).json({
        "estado": "éxito",
        "codigo": 200,
        "mensaje": `Usuario ID ${id} actualizado correctamente`,
        "datos_actualizados": {
            "id": id,
            "nombre": nombre || "No se actualizó",
            "email": email || "No se actualizó"
        }
    });
});

// Endpoint 3: Eliminar usuario (DELETE)
app.delete('/usuario/:id', (req, res) => {
    const id = req.params.id;
    
    // Validar que el ID exista
    if (id !== '1' && id !== '2') {
        return res.status(404).json({
            "estado": "error",
            "codigo": 404,
            "mensaje": `Usuario con ID ${id} no encontrado para eliminar`
        });
    }
    
    // Simular eliminación exitosa
    res.status(200).json({
        "estado": "éxito",
        "codigo": 200,
        "mensaje": `Usuario ID ${id} eliminado correctamente`,
        "usuario_eliminado": {
            "id": id,
            "nombre": id === '1' ? "Juan Pérez" : "María García"
        }
    });
});


// Inicio del servidor
app.listen(PORT, () => {
    console.log(`Servidor: is http://localhost:${PORT}`);
});

