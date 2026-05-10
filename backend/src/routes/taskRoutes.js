const express = require("express");

const router = express.Router();

const {
  createTask,
  getTasks,
  getMyTasks,
  updateTaskStatus,
  deleteTask,
} = require("../controllers/taskController");

const {
  protect,
} = require("../middleware/authMiddleware");

const allowRoles = require("../middleware/roleMiddleware");

router.post(
  "/",
  protect,
  allowRoles("admin"),
  createTask
);

router.get("/", protect, getTasks);

router.get("/my-tasks", protect, getMyTasks);

router.put("/:id", protect, updateTaskStatus);

router.delete(
  "/:id",
  protect,
  allowRoles("admin"),
  deleteTask
);

module.exports = router;