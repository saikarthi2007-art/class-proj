const Task = require("../models/task");

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      message: "Tasks fetched successfully",
      data: tasks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch tasks",
    });
  }
};

const createTask = async (req, res) => {
  try {
    const { taskName, description, assignedPerson, dueDate, status } = req.body;

    if (!taskName || !assignedPerson || !dueDate) {
      return res.status(400).json({
        success: false,
        message: "Task name, assigned person, and due date are required",
      });
    }

    const newTask = new Task({
      taskName,
      description: description || "",
      assignedPerson,
      dueDate,
      status: status || "Pending",
      user: req.user.id,
    });

    await newTask.save();

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: newTask,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    return res.status(500).json({
      success: false,
      message: "Failed to create task",
    });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { taskName, description, assignedPerson, dueDate, status } = req.body;

    const updates = {};
    if (taskName !== undefined) updates.taskName = taskName;
    if (description !== undefined) updates.description = description;
    if (assignedPerson !== undefined) updates.assignedPerson = assignedPerson;
    if (dueDate !== undefined) updates.dueDate = dueDate;
    if (status !== undefined) updates.status = status;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No fields provided to update",
      });
    }

    const updatedTask = await Task.findOneAndUpdate(
      { _id: id, user: req.user.id },
      updates,
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: updatedTask,
    });
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    return res.status(500).json({
      success: false,
      message: "Failed to update task",
    });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTask = await Task.findOneAndDelete({
      _id: id,
      user: req.user.id,
    });

    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID",
      });
    }
    return res.status(500).json({
      success: false,
      message: "Failed to delete task",
    });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
