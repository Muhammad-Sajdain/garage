'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('quotation_details', 'description', {
      type: Sequelize.TEXT,
      allowNull: true,
    });
    await queryInterface.changeColumn('quotation_details', 'type', {
      type: Sequelize.ENUM('Replace', 'Repair'),
      allowNull: false,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn('quotation_details', 'type', {
      type: Sequelize.ENUM('service', 'parts'),
      allowNull: false,
    });
    await queryInterface.changeColumn('quotation_details', 'description', {
      type: Sequelize.ENUM('Replace', 'Repair'),
      allowNull: true,
    });
  },
};
