'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('vehicle_folder', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      company_id: { type: Sequelize.INTEGER, allowNull: false },
      vehicle_id: { type: Sequelize.INTEGER, allowNull: false },
      status: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 1 },
      is_deleted: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      createdAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.NOW },
      updatedAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.NOW },
    });

    await queryInterface.createTable('vehicle_files', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      folder_id: { type: Sequelize.INTEGER, allowNull: false },
      company_id: { type: Sequelize.INTEGER, allowNull: false },
      vehicle_id: { type: Sequelize.INTEGER, allowNull: false },
      file_name: { type: Sequelize.STRING, allowNull: false },
      status: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 1 },
      is_deleted: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      createdAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.NOW },
      updatedAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.NOW },
    });

    await queryInterface.addIndex('vehicle_folder', ['company_id']);
    await queryInterface.addIndex('vehicle_folder', ['vehicle_id']);
    await queryInterface.addIndex('vehicle_files', ['folder_id']);
    await queryInterface.addIndex('vehicle_files', ['company_id']);
    await queryInterface.addIndex('vehicle_files', ['vehicle_id']);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('vehicle_files');
    await queryInterface.dropTable('vehicle_folder');
  },
};
