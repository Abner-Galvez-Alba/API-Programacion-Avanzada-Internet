const express = require('express');
const taskRouter = require('./routes/tasks');
const app = express();
const port = 3000;

app.use(express.json()); // middleware

app.use('/task', taskRouter);

app.get('/', (req, res) => {
    res.json('Mi primer backend');
});

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});