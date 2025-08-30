const { Equipo, Reserva } = require('../models');

class ReservaService {
    static async consultarDisponibilidad({ fecha, userId }) {
        // 1) Validación de fecha (YYYY-MM-DD)
        if (!fecha || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
            const err = new Error('Parámetro "fecha" (YYYY-MM-DD) es requerido');
            err.code = 'BAD_DATE';
            throw err;
        }

        const equipos = await Equipo.findAll({
            attributes: ['id', 'nombre', 'descripcion', 'disponible'],
            order: [['nombre', 'ASC']]
        });

        // 2) Consultar reservas en la fecha dada
        const reservas = await Reserva.findAll({
            attributes: ['id_equipo', 'id_usuario'],
            where: { fecha_reserva: fecha }
        });

        // 3) Filtrar equipos no disponibles
        const equiposReservados = reservas.map(reserva => reserva.id_equipo);
        const usuarioTieneReserva = userId ? reservas.some(r => r.id_usuario === userId) : false;

        const payload = equipos.map(e => ({
            id: e.id,
            nombre: e.nombre,
            descripcion: e.descripcion,
            // Estado final por fecha
            disponible: Boolean(e.disponible) && !equiposReservados.includes(e.id),
        }));

        return {
            fecha,
            usuarioTieneReserva,
            equipos: payload,
        };
    }
}

module.exports = ReservaService;
