const express = require("express");
const router = express.Router();

const Task = require("../models/Task");
const auth = require("../middleware/auth");

// CREATE TASK
router.post("/", auth, async (req, res) => {
  try {
    console.log("TASK ROUTE HIT"); // DEBUG

    if (req.user.role !== "admin") {
      return res.status(403).json("Only admin can create tasks");
    }

    const task = await Task.create({
      title: req.body.title,
      assignedTo: req.body.assignedTo,
      status: "todo"
    });

    res.json(task);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

module.exports = router;
// UPDATE STATUS
router.put("/:id", auth, async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) return res.status(404).json("Task not found");

  if (task.assignedTo.toString() !== req.user.id) {
    return res.status(403).json("Not your task");
  }

  task.status = req.body.status;
  await task.save();

  res.json(task);
});


// DASHBOARD
router.get("/dashboard", auth, async (req, res) => {
  const tasks = await Task.find({ assignedTo: req.user.id });

  const total = tasks.length;
  const done = tasks.filter(t => t.status === "done").length;
  const pending = total - done;

  res.json({ total, done, pending });
});