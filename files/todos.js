const express = require('express');
const Todo    = require('../models/Todo');
const protect = require('../middleware/auth');
const router  = express.Router();

router.use(protect); // all todo routes require auth

/**
 * @swagger
 * tags:
 *   name: Todos
 *   description: Todo management
 *
 * /todos:
 *   get:
 *     summary: Get all todos (with optional filters)
 *     tags: [Todos]
 *     parameters:
 *       - in: query
 *         name: completed
 *         schema: { type: boolean }
 *         description: Filter by completion status
 *       - in: query
 *         name: priority
 *         schema: { type: string, enum: [low, medium, high] }
 *         description: Filter by priority
 *     responses:
 *       200: { description: List of todos }
 */
router.get('/', async (req, res) => {
  try {
    const filter = { user: req.user._id };
    if (req.query.completed !== undefined) filter.completed = req.query.completed === 'true';
    if (req.query.priority)               filter.priority  = req.query.priority;

    const todos = await Todo.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: todos.length, data: todos });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/**
 * @swagger
 * /todos/{id}:
 *   get:
 *     summary: Get a single todo by ID
 *     tags: [Todos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Todo found }
 *       404: { description: Todo not found }
 */
router.get('/:id', async (req, res) => {
  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });
    if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' });
    res.json({ success: true, data: todo });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/**
 * @swagger
 * /todos:
 *   post:
 *     summary: Create a new todo
 *     tags: [Todos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title:       { type: string, example: Buy groceries }
 *               description: { type: string, example: Milk, eggs, bread }
 *               priority:    { type: string, enum: [low, medium, high], example: high }
 *               dueDate:     { type: string, format: date, example: "2025-12-31" }
 *     responses:
 *       201: { description: Todo created }
 */
router.post('/', async (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;
    const todo = await Todo.create({ user: req.user._id, title, description, priority, dueDate });
    res.status(201).json({ success: true, data: todo });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

/**
 * @swagger
 * /todos/{id}:
 *   put:
 *     summary: Update a todo
 *     tags: [Todos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:       { type: string }
 *               description: { type: string }
 *               priority:    { type: string, enum: [low, medium, high] }
 *               dueDate:     { type: string, format: date }
 *               completed:   { type: boolean }
 *     responses:
 *       200: { description: Todo updated }
 *       404: { description: Todo not found }
 */
router.put('/:id', async (req, res) => {
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' });
    res.json({ success: true, data: todo });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

/**
 * @swagger
 * /todos/{id}/toggle:
 *   patch:
 *     summary: Toggle todo complete / incomplete
 *     tags: [Todos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Todo toggled }
 *       404: { description: Todo not found }
 */
router.patch('/:id/toggle', async (req, res) => {
  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });
    if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' });
    todo.completed = !todo.completed;
    await todo.save();
    res.json({ success: true, data: todo, message: `Marked as ${todo.completed ? 'complete' : 'incomplete'}` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/**
 * @swagger
 * /todos/{id}:
 *   delete:
 *     summary: Delete a todo
 *     tags: [Todos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Todo deleted }
 *       404: { description: Todo not found }
 */
router.delete('/:id', async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!todo) return res.status(404).json({ success: false, message: 'Todo not found' });
    res.json({ success: true, message: 'Todo deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
