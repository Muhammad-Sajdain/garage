'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('quotations', 'total_part_cost', {
      type: Sequelize.DECIMAL(10, 2), allowNull: false, defaultValue: 0,
    });
    await queryInterface.addColumn('quotations', 'total_material_cost', {
      type: Sequelize.DECIMAL(10, 2), allowNull: false, defaultValue: 0,
    });
    await queryInterface.addColumn('quotations', 'total_labour_charges', {
      type: Sequelize.DECIMAL(10, 2), allowNull: false, defaultValue: 0,
    });

    await queryInterface.changeColumn('quotation_details', 'description', {
      type: Sequelize.ENUM('Replace', 'Repair'), allowNull: true,
    });
    await queryInterface.addColumn('quotation_details', 'part_cost', {
      type: Sequelize.DECIMAL(10, 2), allowNull: false, defaultValue: 0,
    });
    await queryInterface.addColumn('quotation_details', 'material_cost', {
      type: Sequelize.DECIMAL(10, 2), allowNull: false, defaultValue: 0,
    });
    await queryInterface.addColumn('quotation_details', 'labour_charges', {
      type: Sequelize.DECIMAL(10, 2), allowNull: false, defaultValue: 0,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('quotation_details', 'labour_charges');
    await queryInterface.removeColumn('quotation_details', 'material_cost');
    await queryInterface.removeColumn('quotation_details', 'part_cost');
    await queryInterface.changeColumn('quotation_details', 'description', {
      type: Sequelize.TEXT, allowNull: true,
    });
    await queryInterface.removeColumn('quotations', 'total_labour_charges');
    await queryInterface.removeColumn('quotations', 'total_material_cost');
    await queryInterface.removeColumn('quotations', 'total_part_cost');
  },
};
