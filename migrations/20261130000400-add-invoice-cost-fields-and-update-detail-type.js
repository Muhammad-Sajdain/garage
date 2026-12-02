'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('invoices', 'total_part_cost', {
      type: Sequelize.DECIMAL(10, 2), allowNull: false, defaultValue: 0,
    });
    await queryInterface.addColumn('invoices', 'total_material_cost', {
      type: Sequelize.DECIMAL(10, 2), allowNull: false, defaultValue: 0,
    });
    await queryInterface.addColumn('invoices', 'total_labour_charges', {
      type: Sequelize.DECIMAL(10, 2), allowNull: false, defaultValue: 0,
    });
    await queryInterface.changeColumn('invoice_details', 'type', {
      type: Sequelize.ENUM('Replace', 'Repair'), allowNull: false,
    });
    await queryInterface.addColumn('invoice_details', 'part_cost', {
      type: Sequelize.DECIMAL(10, 2), allowNull: false, defaultValue: 0,
    });
    await queryInterface.addColumn('invoice_details', 'material_cost', {
      type: Sequelize.DECIMAL(10, 2), allowNull: false, defaultValue: 0,
    });
    await queryInterface.addColumn('invoice_details', 'labour_charges', {
      type: Sequelize.DECIMAL(10, 2), allowNull: false, defaultValue: 0,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('invoice_details', 'labour_charges');
    await queryInterface.removeColumn('invoice_details', 'material_cost');
    await queryInterface.removeColumn('invoice_details', 'part_cost');
    await queryInterface.changeColumn('invoice_details', 'type', {
      type: Sequelize.ENUM('service', 'parts'), allowNull: false,
    });
    await queryInterface.removeColumn('invoices', 'total_labour_charges');
    await queryInterface.removeColumn('invoices', 'total_material_cost');
    await queryInterface.removeColumn('invoices', 'total_part_cost');
  },
};
