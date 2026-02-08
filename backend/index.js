import express from 'express'
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import todoModel from './todoModel.js';

dotenv.config({
    path: "./.env",
});

const app = express();

await mongoose.connect(process.env.MONGODB_URI);

app.use(cors());
app.use(express.json());

app.listen(5000, () => {
    console.log('Server started on port 5000');
});

app.post("/todos", async (req, res) => {
  try {
    const { task } = req.body;
    const todo = await todoModel.create({ task : task });
    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/todos", async (req, res) => {
  try {
    const todos = await todoModel.find();
    res.status(200).json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



app.patch("/todos/:id", async (req, res) => {
    try {
        const todo = await todoModel.findByIdAndUpdate(req.params.id,req.body, {new: true});
        res.status(200).json(todo);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
})

app.delete("/todos/:id", async (req, res) => {
    try {
        const todo = await todoModel.findByIdAndDelete(req.params.id);
        res.status(200).json(todo);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
})


