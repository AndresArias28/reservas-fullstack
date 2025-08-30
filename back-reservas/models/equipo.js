'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Equipo extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Equipo.hasMany(models.Reserva, { foreignKey: "id_equipo" });
    }
  }
  Equipo.init({
    nombre: DataTypes.STRING,
    descripcion: DataTypes.STRING,
    disponible: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'Equipo',
  });
  return Equipo;
};