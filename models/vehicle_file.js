'use strict';

module.exports = (sequelize, DataTypes) => sequelize.define('VehicleFile', {
  folder_id: { type: DataTypes.INTEGER, allowNull: false },
  company_id: { type: DataTypes.INTEGER, allowNull: false },
  vehicle_id: { type: DataTypes.INTEGER, allowNull: false },
  file_name: { type: DataTypes.STRING, allowNull: false },
  status: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
  is_deleted: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
}, {
  tableName: 'vehicle_files',
  timestamps: true,
});
