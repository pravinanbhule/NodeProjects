const Sequelize = require('sequelize');

const config = require('config');
const dbConfig = config.get('database.config');
const dbOptions = config.get('database.options');
const sequelize = new Sequelize(...dbConfig, { ...dbOptions, define: { timestamps: false, freezeTableNames: true } });

module.exports = {
    sequelize
};
