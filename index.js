const express = require('express');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Datos quemados
let estudiantes = [
    {
        id: 1,
        nombre: "Juan Pérez",
        carrera: "Desarrollo de Software"
    },
    {
        id: 2,
        nombre: "María López",
        carrera: "Diseño Gráfico"
    }
];

// GET ALL
app.get('/api/estudiantes', (req, res) => {
    res.status(200).json({
        total: estudiantes.length,
        estudiantes
    });
});

// GET BY ID
app.get('/api/estudiantes/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const estudiante = estudiantes.find(
        e => e.id === id
    );

    if (!estudiante) {
        return res.status(404).json({
            mensaje: "Estudiante no encontrado"
        });
    }

    res.status(200).json(estudiante);
});

// POST
app.post('/api/estudiantes', (req, res) => {

    const { nombre, carrera } = req.body;

    if (!nombre || !carrera) {
        return res.status(400).json({
            mensaje: "Nombre y carrera son obligatorios"
        });
    }

    const nuevoEstudiante = {
        id: estudiantes.length > 0
            ? estudiantes[estudiantes.length - 1].id + 1
            : 1,
        nombre,
        carrera
    };

    estudiantes.push(nuevoEstudiante);

    res.status(201).json({
        mensaje: "Estudiante creado",
        estudiante: nuevoEstudiante
    });
});

// PUT
app.put('/api/estudiantes/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const indice = estudiantes.findIndex(
        e => e.id === id
    );

    if (indice === -1) {
        return res.status(404).json({
            mensaje: "Estudiante no encontrado"
        });
    }

    const { nombre, carrera } = req.body;

    estudiantes[indice] = {
        ...estudiantes[indice],
        nombre,
        carrera
    };

    res.status(200).json({
        mensaje: "Estudiante actualizado",
        estudiante: estudiantes[indice]
    });
});

// DELETE
app.delete('/api/estudiantes/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const indice = estudiantes.findIndex(
        e => e.id === id
    );

    if (indice === -1) {
        return res.status(404).json({
            mensaje: "Estudiante no encontrado"
        });
    }

    const eliminado = estudiantes[indice];

    estudiantes.splice(indice, 1);

    res.status(200).json({
        mensaje: "Estudiante eliminado",
        estudiante: eliminado
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});