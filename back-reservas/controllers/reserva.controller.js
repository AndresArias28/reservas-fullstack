const ReservaService = require("../services/reserva.service")

const consultarDisponibilidad = async (req, res) => {
    const { fecha } = req.query;
    const userId = req.user.id;

    try {
        if (!fecha) {
            return res.status(400).json({ message: 'Parámetro "fecha" (YYYY-MM-DD) es requerido' });
        }
        const resultados = await ReservaService.consultarDisponibilidad({ fecha, userId });
        return res.json(resultados);
    } catch (error) {
        if (error?.code === 'BAD_DATE') {
            return res.status(400).json({ message: error.message });
        }

        console.error('GET /equipos error:', error);
        return res.status(500).json({ message: "Error al consultar disponibilidad" });
    }
};

const reservar = async (req, res) => {
    const { id_equipo, fecha_reserva } = req.body;
    try {
        const resultado = await ReservaService.reservar(id_equipo, fecha_reserva);
        res.json(resultado);
    } catch (error) {
        res.status(500).json({ message: "Error al crear reserva" });
    }
};

module.exports = {
    consultarDisponibilidad
};