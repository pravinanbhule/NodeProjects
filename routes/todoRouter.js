const express = require('express');
const router = express.Router();
const authenticateToken = require('../middlewares/auth');
// Import controllers
const { todoController } = require('../controllers');

// Apply authentication middleware to all routes in this router
router.use(authenticateToken);
// Define routes
router.get('/', todoController.getTodos);
router.get('/:id', todoController.getTodoById);
router.post('/', todoController.createTodo);
router.put('/:id', todoController.updateTodo);
router.delete('/:id', todoController.deleteTodo);

module.exports = router;