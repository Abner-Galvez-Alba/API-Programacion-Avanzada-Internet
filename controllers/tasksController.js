const fs = require('fs');
const path = require('path');
const { title } = require('process');

const taskFile = path.join(__dirname, '../data/task.txt');

const readTasks = () => {
    try {
        if(!fs.existsSync(taskFile)){
            return [];
        }

        const data = fs.readFileSync(taskFile, "utf-8");

        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

const savetasks = (tasks) => {
    fs.writeFileSync(taskFile, JSON.stringify(tasks, null, 2));
}

exports.createTasks = (req, res) => {
    const newTask = {
        id: Date.now(),
        title: req.body.title,
        completed: false
    }

    const tasks = readTasks();

    tasks.push(newTask);
    savetasks(tasks);
    res.json(newTask);
}

exports.getAllTasks = (req, res) => {
    const tasks = readTasks();
    res.json(tasks);
}

exports.deleteTasks = (req, res) => {
    let tasks = readTasks();
    const id = parseInt(req.params.id);

    tasks = tasks.filter(task => task.id !== id);
    savetasks(tasks);

    res.json({message: 'Tarea eliminada con exito, no ha quedado registro de esta tarea y se ha eliminado por siempre de la faz de la tierra.'});
}

exports.updateTask = (req, res) => {
    let tasks = readTasks();
    const id = parseInt(req.params.id);

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({ message: "Tarea no encontrada" });
    }

    if (req.body.title !== undefined) {
        tasks[taskIndex].title = req.body.title;
    }

    if (req.body.completed !== undefined) {
        tasks[taskIndex].completed = req.body.completed;
    }

    savetasks(tasks);

    res.json(tasks[taskIndex]);
}