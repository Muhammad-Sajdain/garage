'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('tasks', 'type', {
      type: Sequelize.ENUM('Replace', 'Repair'),
      allowNull: false,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn('tasks', 'type', {
      type: Sequelize.ENUM('service', 'parts'),
      allowNull: false,
    });
  },
};
