import { Task } from "../models/task.model.js";
export const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const newTask = await Task.create({
      title,
      description,
      userId: req.user._id,
    });

    return res.status(201).json({
      message: "Task created successfully",
      task: newTask,
    });

  } catch (error) {
    console.error("CREATE TASK ERROR:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user._id });

    return res.status(200).json({
      message: "Tasks fetched successfully",
      tasks,
    });

  } catch (error) {
    console.error("GET TASK ERROR:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedTask = await Task.findOneAndUpdate(
      { _id: id, userId: req.user._id },
      { ...req.body },
      { new: true }
    );

    return res.status(200).json({
      message: "Task updated successfully",
      task: updatedTask,
    });

  } catch (error) {
    console.error("UPDATE TASK ERROR:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    await Task.findOneAndDelete({ _id: id, userId: req.user._id });

    return res.status(200).json({ message: "Task deleted successfully" });

  } catch (error) {
    console.error("DELETE TASK ERROR:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
