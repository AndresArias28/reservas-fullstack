const { Usuario } = require('../models');
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const dotenv = require('dotenv');

dotenv.config();

const generateToken = (user) => {
    return jwt.sign(
        { id: user.id, correo: user.correo },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
};

class AuthService {
    static async crearUsuario(name, correo, password) {

        const existing = await Usuario.findOne({ where: { correo } });
        if (existing) {
            return { status: 400, message: "El correo ya está registrado" };
        }
        // hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await Usuario.create({ nombre: name, correo: correo, contrasena: hashedPassword });

        const token = generateToken(user);

        return {
            user: {
                id: user.id,
                nombre: user.nombre,
                correo: user.correo,
            },
            token,
        };
    }

    static async obtenerUsuarios() {
        try {
            return await Usuario.findAll();
        } catch (error) {
            console.log(error);
        }
    }

    static async login(correo, contrasena) {
        const user = await Usuario.findOne({ where: { correo } });
        if (!user) {
            throw new Error("Credenciales inválidas");
        }

        const valid = await bcrypt.compare(contrasena, user.contrasena);
        if (!valid) {
            throw new Error("Credenciales inválidas");
        }

        const token = generateToken(user);

        return {
            usuario: {
                id: user.id,
                nombre: user.nombre,
                correo: user.correo,
            },
            token,
        };
    }
}

module.exports = AuthService;