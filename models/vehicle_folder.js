'use strict';

module.exports = (sequelize, DataTypes) => sequelize.define('VehicleFolder', {
  company_id: { type: DataTypes.INTEGER, allowNull: false },
  vehicle_id: { type: DataTypes.INTEGER, allowNull: false },
  status: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
  is_deleted: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
}, {
  tableName: 'vehicle_folder',
  timestamps: true,
});
