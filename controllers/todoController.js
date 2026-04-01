const { todoService } = require('../services');

const getTodos = async (req, res, next) => {
    // Logic to get all todos
    try {
        const user = req.user; // Assuming user info is added to req by auth middleware
        const todos = await todoService.getTodos(user.id);
        res.json({ todos });
    } catch (err) {
        next(err);
    }
}
const getTodoById = async (req, res, next) => {
    // Logic to get a todo by ID
    try {
        const user = req.user; // Assuming user info is added to req by auth middleware
        const todo = await todoService.getTodoById(req.params.id, user.id);
        res.json({ todo });
    } catch (err) {
        next(err);
    }
}
const createTodo = async (req, res, next) => {
    // Logic to create a new todo
    try {
        const user = req.user; // Assuming user info is added to req by auth middleware
        const todo = await todoService.createTodo({ ...req.body, userId: user.id });
        res.json({ todo });
    } catch (err) {
        next(err);
    }
}

const updateTodo = async (req, res, next) => {
    // Logic to update a todo
    try {
        const user = req.user; // Assuming user info is added to req by auth middleware
        const todo = await todoService.updateTodo(req.params.id, { ...req.body, userId: user.id });
        res.json({ todo });
    } catch (err) {
        next(err);
    }
}


const deleteTodo = async (req, res, next) => {
    // Logic to delete a todo
    try {
        const user = req.user; // Assuming user info is added to req by auth middleware
        await todoService.deleteTodo(req.params.id, user.id);
        res.json({ message: 'Todo deleted' });
    } catch (err) {
        next(err);
    }
}

module.exports = {
    getTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo
};