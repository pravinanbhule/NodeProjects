const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;
const { todoRouter, userRouter } = require('./routes');
const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

// Middleware
app.use(express.json());
app.use(logger);
// Routes
app.get('/', (req, res) => {
    res.send('Welcome to the Todo List API');
});
app.use('/api/todos', todoRouter);
app.use('/api/users', userRouter);
// Error handling middleware
app.use(errorHandler);
module.exports = app;