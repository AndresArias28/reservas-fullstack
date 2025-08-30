const AuthService = require("../services/auth.service")

//regsiter2
const register = async (req, res) => {
    try {
        const { nombre, correo, contrasena } = req.body;

        const {usuario, token} = await AuthService.crearUsuario(nombre, correo, contrasena);
        res.status(201).json({
            message: "Usuario registrado exitosamente",
            usuario,
            token,
        });
    } catch (error) {
        if (error.message === "El correo ya está registrado") {
            return res.status(400).json({ message: error.message });
        }
        console.error(error);
        res.status(500).json({ message: "Error en el servidor" });
    }
}

const getUsers = async (req, res) => {
    try {
        const users = await AuthService.obtenerUsuarios();
        res.json(users);
    } catch (error) {
        res.json({ error: error.message });
    }
};

// Login
const login = async (req, res) => {
    try {
        const { correo, contrasena } = req.body;

        const { usuario, token } = await AuthService.login(correo, contrasena);
        if (!usuario) {
            return res.status(401).json({ message: "Credenciales inválidas" });
        }
        
        res.status(200).json({
            message: "Login exitoso",
            user: { id: usuario.id, name: usuario.nombre, email: usuario.correo },
            token
        });
    } catch (err) {
        if (err.message === "Credenciales inválidas") {
            return res.status(401).json({ message: err.message });
        }
        console.error(err);
        res.status(500).json({ message: "Error en el servidor" });
    }
};

module.exports = {
    register,
    login,
    getUsers
};
