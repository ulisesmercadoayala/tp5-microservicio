const express = require('express');

const app = express();
const PORT = 3000;

// Base de datos simulada en memoria
const libros = [
    { id: 1, titulo: 'La Odisea', stock: 3 },
    { id: 2, titulo: 'El Principito', stock: 5 },
    { id: 3, titulo: 'Harry Potter y la piedra filosofal', stock: 0 } // Sin stock para probar el 404
];

// Ruta GET para consultar un libro por ID y verificar disponibilidad
app.get('/api/libros/:id', (req, res) => {
    const idBuscado = parseInt(req.params.id);
    const libro = libros.find(l => l.id === idBuscado);

    if (libro && libro.stock > 0) {
        return res.status(200).json(libro);
    }

    return res.status(404).json({
        mensaje: 'El libro no existe o no tiene stock disponible'
    });
});

app.listen(PORT, () => {
    console.log(`[ms-catalogo] Servidor corriendo en http://localhost:${PORT}`);
});