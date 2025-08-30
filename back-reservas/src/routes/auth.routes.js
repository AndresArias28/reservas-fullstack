const { Router } = require('express');
const { login, register, getUsers } = require('../../controllers/auth.controller');
const auth = require('../../middleware/auth');
const {consultarDisponibilidad} = require('../../controllers/reserva.controller');

const router = Router();

router.post('/login', login);
router.post('/register', register);
router.get('/users', getUsers);
router.get('/reservas/disponibilidad', auth, consultarDisponibilidad);

module.exports = router;
