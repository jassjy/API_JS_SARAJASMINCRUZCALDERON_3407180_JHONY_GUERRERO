import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('<h1>Primer endpoint ruta raiz</h1>');
});

app.get('/rutaejemplo', (req, res) => {
    res.status(200)
    res.json({"mensaje": "Hola desde la ruta ejemplo"});
});

app.listen(PORT, () => {
    console.log(`Servidor: is http://localhost:${PORT}`);
});