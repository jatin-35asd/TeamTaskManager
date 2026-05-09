const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  console.log("Root route hit");

  res.status(200).json({
    success: true,
    message: "TeamTaskManager API Running",
  });
});

module.exports = app;