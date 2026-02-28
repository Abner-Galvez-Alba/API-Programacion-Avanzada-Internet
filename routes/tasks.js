const express = require('express');
const router = express.Router();
const taskController = require('../controllers/tasksController');

router.get('/', taskController.getAllTasks);

router.post('/', taskController.createTasks);

router.delete('/:id', taskController.deleteTasks);

router.put('/:id', taskController.updateTask);

module.exports = router;