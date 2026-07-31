import express from "express"; // ES
import "dotenv/config";

const app = express();
const puerto = process.env.PORT || 3000;

// Ruta principal
app.get("/", (req, res) => {
    res.send("¡Bienvenido a mi servidor con Express!");
});

// Endpoint de saludo
app.get("/misaludo/:ficha", (req, res) => {

    const ficha = req.params.ficha;

    res.send(`
        <h1>¡Hola!</h1>
        <h3>Mi nombre es Sara Jasmin Cruz.</h3>
        <p>Soy aprendiz de ADSO y pertenezco a la ficha ${ficha}.</p>
    `);

});

// Endpoint clientes
app.get("/clientes/:id", (req, res) => {

    const id = req.params.id;

    res.send(`
        <h1>Cliente</h1>
        <p>El cliente tiene el ID: ${id}</p>
    `);

});

// Categorías
app.get("/categoria", (req, res) => {

    res.send("Estas son las categorías disponibles.");

});

// Productos por parámetros de ruta
app.get("/productos/:categoria/:id", (req, res) => {

    const categoria = req.params.categoria;
    const id = req.params.id;

    res.send(`El producto ${id} pertenece a la categoría ${categoria}.`);

});

// Libros por parámetro de ruta
app.get("/libros/:isbn", (req, res) => {

    const isbn = req.params.isbn;

    res.send(`El ISBN del libro es: ${isbn}`);

});


// ----------------------
// PARÁMETROS DE CONSULTA
// ----------------------

// Producto
// Prueba: http://localhost:3000/productos?categoria=tecnologia&id=10

app.get("/productos", (req, res) => {

    const categoria = req.query.categoria;
    const id = req.query.id;

    res.send(`Producto: ${id} | Categoría: ${categoria}`);

});


// Libro
// Prueba: http://localhost:3000/libros?isbn=978958000001

app.get("/libros", (req, res) => {

    const isbn = req.query.isbn;

    res.send(`ISBN recibido: ${isbn}`);

});


// Buscar
// Prueba: http://localhost:3000/buscar?categoria=tecnologia&marca=sony&fecha=2026-07-29

app.get("/buscar", (req, res) => {

    const categoria = req.query.categoria;
    const marca = req.query.marca;
    const fecha = req.query.fecha;

    res.send(`Categoría: ${categoria} | Marca: ${marca} | Fecha: ${fecha}`);

});


// Usuarios
// Prueba: http://localhost:3000/usuarios?nombre=Sara&edad=19

app.get("/usuarios", (req, res) => {

    const nombre = req.query.nombre;
    const edad = req.query.edad;

    res.send(`Nombre: ${nombre} - Edad: ${edad}`);

});


// Películas
// Prueba: http://localhost:3000/peliculas?titulo=Avatar&genero=Ciencia%20Ficcion

app.get("/peliculas", (req, res) => {

    const titulo = req.query.titulo;
    const genero = req.query.genero;

    res.send(`Película: ${titulo} | Género: ${genero}`);

});


// ----------------------
// LISTAS (ARRAYS)
// ----------------------

// Lista de categorías
app.get("/listacategorias", (req, res) => {

    const categorias = [
        "Tecnología",
        "Libros",
        "Ropa",
        "Hogar"
    ];

    res.send(categorias);

});


// Lista de aprendices
app.get("/aprendices", (req, res) => {

    const aprendices = [
        "Sara Jasmin Cruz",
        "Juan Pérez",
        "María Gómez",
        "Carlos López"
    ];

    res.send(aprendices);

});


// Iniciar servidor
app.listen(puerto, () => {

    console.log(`Servidor funcionando en el puerto ${puerto}`);
    console.log(`http://localhost:${puerto}`);
    console.log(`http://127.0.0.1:${puerto}`);

});



//Pruebas de las nuevas rutas:
//aolo si es necesario

`http://localhost:3000/listacategorias`
`http://localhost:3000/aprendices`


// Los parámetros de consulta (req.query) sirven para enviar información
// por la URL después del signo ?. Cada dato se escribe como clave=valor
// y, si hay más de uno, se separan con &. Con req.query podemos obtener
// esos datos y utilizarlos para hacer búsquedas o consultas.


// Los arrays o listas permiten guardar varios datos dentro de una sola
// variable. Cada elemento tiene una posición que comienza desde 0.
// En este ejemplo se utilizaron para almacenar categorías y nombres
// de aprendices, los cuales se enviaron al navegador con res.send().