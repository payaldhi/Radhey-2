const express = require('express');
const { createTodo, getTodos, updateTodo, deleteTodo } = require('../controllers/todoController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Route to create a new todo
router.post('/', protect, createTodo);

// Route to get all todos
router.get('/', protect, getTodos);

// Route to update a todo by ID
router.put('/:id', protect, updateTodo);

// Route to delete a todo by ID
router.delete('/:id', protect, deleteTodo);

module.exports = router;