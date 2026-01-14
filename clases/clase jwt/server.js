// server.js

const express = require('express');

const jwt = require('jsonwebtoken');

const app = express();

const PORT = process.env.PORT || 3001; // Usaremos 3001 para no chocar con otras demos
// Middleware para parsear JSON en las solicitudes

app.use(express.json());

// ¡MUY IMPORTANTE! En una aplicación real, esta clave debe ser compleja,

// larga y almacenada de forma segura en una variable de entorno.

const JWT_SECRET = 'clave-super-secreta-para-alumnos-utn-frc-dss-123';

// Simulación de "base de datos" de usuarios.

// En producción, las contraseñas NUNCA deben estar en texto plano. Usar bcrypt.

const users = [
{ id: 1, username: 'ana.perez', password: 'password123', role: 'alumno', nombre: 'Ana Pérez' },
{ id: 2, username: 'juan.lopez', password: 'password456', role: 'alumno', nombre: 'Juan López' },
{ id: 3, username: 'carlos.gomez', password: 'passdocente', role: 'docente', nombre: 'Carlos Gómez' },
{ id: 4, username: 'laura.diaz', password: 'passadmin', role: 'admin', nombre: 'Laura Díaz' }
];

console.log("Usuarios de prueba (usuario/contraseña):");

users.forEach(u => console.log(` - ${u.username} / ${u.password} (Rol: ${u.role})`));

console.log("-------------------------------------------");

// Aquí irán nuestras rutas y middlewares...

app.listen(PORT, () => {
    console.log(`Servidor del Mini Portal escuchando en http://localhost:${PORT}`);
    console.log("¡Recuerda! Las contraseñas están en texto plano SOLO para esta demo.");
});


// --- LOGIN ENDPOINT ---
app.post('/auth/login', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ message: 'Usuario y contraseña son requeridos.' });
    }

    const user = users.find(u => u.username === username && u.password === password);
    if (!user) {
        return res.status(401).json({ message: 'Credenciales incorrectas.' });
    }

    // Creamos el payload para el JWT

    const payload = {
        userId: user.id,
        username: user.username,
        role: user.role,
        nombre: user.nombre
    };

    // Firmamos el token
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' }); // Expira en 1 hora
    res.json({
        message: `¡Bienvenido ${user.nombre}! Login exitoso.`,
        token: token,
        user: payload // Devolvemos también la info del usuario por conveniencia
    });
});
