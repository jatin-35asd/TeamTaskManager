const express = require("express");

const router = express.Router();

const {
  getMembers,
} = require(
  "../controllers/userController"
);

const {
  protect,
} = require(
  "../middleware/authMiddleware"
);

// GET ALL MEMBERS
router.get(
  "/",
  protect,
  getMembers
);

module.exports = router;