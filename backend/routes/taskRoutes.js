const router = require("express").Router();
const Task = require("../models/Task");
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// Create task
router.post("/", auth, async (req, res) => {
  const task = await Task.create({
    ...req.body,
    user: req.user._id
  });
  res.json(task);
});

// Get all tasks
router.get("/", auth, async (req, res) => {
  const tasks =
    req.user.role === "admin"
      ? await Task.find().populate("user")
      : await Task.find({ user: req.user._id });

  res.json(tasks);
});

// Update
router.put("/:id", auth, async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true
  });
  res.json(task);
});

// Delete
router.delete("/:id", auth, async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
