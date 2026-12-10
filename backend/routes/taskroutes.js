const express = require("express");
const router = express.Router();

const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} = require("../controller/taskcontroller");
const authmiddleware = require("../middleware/authmiddle");

router.get("/", authmiddleware, getTasks);
router.post("/", authmiddleware, createTask);
router.patch("/:id", authmiddleware, updateTask);
router.delete("/:id", authmiddleware, deleteTask);

module.exports = router;
