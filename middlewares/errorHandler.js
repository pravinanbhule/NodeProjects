const { stack } = require("sequelize/lib/utils");

const errorHandler = (err, req, res, next) => {
    console.error(err.stack);
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal Server Error';
    res.status(statusCode).json({ error: message, stack: process.env.NODE_ENV === 'production' ? undefined : err.stack });
}
module.exports = errorHandler;