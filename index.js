console.log("DOGRU DOSYA CALISIYOR");
const express = require("express");
const app = express();

app.use(express.json());

const PORT = 3000;

let tasks = [
    {
        id: 1,
        title: "Learn Node.js",
        completed: false,
        createdAt: new Date()
    }
];

app.get("/", (req, res) => {
    res.send("Task API is running");
});

app.get("/tasks", (req, res) => {
    res.json(tasks);
});

app.post("/tasks", (req, res) => {
    const { title, completed } = req.body;

    if (!title) {
        return res.status(400).json({ message: "Title is required" });
    }

    const newTask = {
        id: tasks.length + 1,
        title: title,
        completed: completed === true,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});
app.delete("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({ message: "Task not found" });
    }

    tasks.splice(taskIndex, 1);

    res.json({ message: "Task deleted successfully" });
});


if (process.env.NODE_ENV !== "test") {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

module.exports = app;

