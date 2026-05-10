const express = require("express");

const router = express.Router();

const {
  createProject,
  getProjects,
  getProjectById,
  addMemberToProject,
  removeMemberFromProject,
  deleteProject,
} = require("../controllers/projectController");

const {
  protect,
} = require("../middleware/authMiddleware");

const allowRoles = require("../middleware/roleMiddleware");

router.post(
  "/",
  protect,
  allowRoles("admin"),
  createProject
);

router.get("/", protect, getProjects);

router.get(
  "/:id",
  protect,
  getProjectById
);

router.post(
  "/:id/members",
  protect,
  allowRoles("admin"),
  addMemberToProject
);

router.delete(
  "/:id/members/:userId",
  protect,
  allowRoles("admin"),
  removeMemberFromProject
);

router.delete(
  "/:id",
  protect,
  allowRoles("admin"),
  deleteProject
);

module.exports = router;