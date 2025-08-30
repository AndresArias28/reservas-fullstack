'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Usuario extends Model {

    static associate(models) {
      Usuario.hasMany(models.Reserva, { foreignKey: "id_usuario" });
    }
  }
  Usuario.init({
    nombre: { type: DataTypes.STRING, allowNull: false },
  correo: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
  contrasena: { type: DataTypes.STRING, allowNull: false },
  }, {
    sequelize,
    modelName: 'Usuario', tableName: 'Usuarios'
  });
  return Usuario;
};