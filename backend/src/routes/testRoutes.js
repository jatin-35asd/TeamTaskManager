const express = require("express");

const router = express.Router();

const {
  protect,
} = require("../middleware/authMiddleware");

const allowRoles = require("../middleware/roleMiddleware");

router.get(
  "/admin-only",
  protect,
  allowRoles("admin"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Admin",
    });
  }
);

module.exports = router;