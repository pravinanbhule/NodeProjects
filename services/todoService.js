const { Todo } = require('../models');
const { AppError, NotFoundError } = require('../utils/errors');
const getTodos = async (userId) => {
    // Logic to get all todos
    const todos = await Todo.findAll({ where: { userId } });
    return todos;
};
const getTodoById = async (id, userId) => {
    // Logic to get a todo by ID
    if (!id) {
        throw new AppError("ID is required", 400);
    }
    const todo = await Todo.findOne({ where: { id } });
    if (!todo) {
        throw new NotFoundError("Todo not found");
    }
    if (todo.userId !== userId) {
        throw new AppError("Unauthorized to access this todo", 403);
    }

    return todo;
};

const createTodo = async (todo) => {
    // Logic to create a new todo
    if (!todo.title || todo.title.trim() === "" || todo.completed === undefined) {
        throw new AppError("Some of the required fields are missing", 400);
    }
    const newTodo = await Todo.create(todo);
    return newTodo;
};

const updateTodo = async (id, todo) => {
    // Logic to update a todo
    if (!id) {
        throw new AppError("ID is required", 400);
    }
    const todoToUpdate = await Todo.findOne({ where: { id } });
    if (!todoToUpdate) {
        throw new NotFoundError("Todo not found");
    }
    if (todo.userId && todo.userId !== todoToUpdate.userId) {
        throw new AppError("Unauthorized to update this todo", 403);
    }
    if (todo.title !== undefined && (todo.title.trim() === "")) {
        throw new AppError("Title cannot be empty", 400);
    }
    await todoToUpdate.update(todo);
    return todoToUpdate;
};

const deleteTodo = async (id, userId) => {
    // Logic to delete a todo
    if (!id) {
        throw new AppError("ID is required", 400);
    }
    const todoToDelete = await Todo.findOne({ where: { id } });
    if (!todoToDelete) {
        throw new NotFoundError("Todo not found");
    }
    if (todoToDelete.userId !== userId) {
        throw new AppError("Unauthorized to delete this todo", 403);
    }
    await todoToDelete.destroy();
    return { message: 'Todo deleted' };
};

module.exports = {
    getTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo
};