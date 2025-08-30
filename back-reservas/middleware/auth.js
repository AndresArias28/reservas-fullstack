const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

module.exports = function auth(req, res, next) {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
    if (!token) return res.status(401).json({ message: 'No token provided' });

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        // Suponiendo que guardaste { id, correo } en el token:
        req.user = { id: payload.id, correo: payload.correo };
        next();
    } catch {
        return res.status(401).json({ message: 'Token inválido o expirado' });
    }
};
