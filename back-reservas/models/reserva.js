'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Reserva extends Model {

    static associate(models) {
      Reserva.belongsTo(models.Usuario, { foreignKey: "id_usuario" });
      Reserva.belongsTo(models.Equipo, { foreignKey: "id_equipo" });
    }
  }
  Reserva.init({
    fecha_reserva: DataTypes.DATEONLY,
    id_usuario: DataTypes.INTEGER,
    id_equipo: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Reserva',
  });
  return Reserva;
};