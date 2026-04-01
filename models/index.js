const { sequelize } = require('../database/db');
const Todo = require('./todoModel');
const User = require('./userModel');
const db = {
    Todo,
    User,
    sequelize
};

module.exports = db;