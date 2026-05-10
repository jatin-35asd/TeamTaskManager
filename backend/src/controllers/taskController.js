const db = require("../config/db");

const createTask = async (req, res) => {
  try {
    const { title, description, priority, due_date, project_id, assigned_to } =
      req.body;

    if (!title || !project_id || !assigned_to) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing",
      });
    }

    const [projects] = await db.query("SELECT * FROM projects WHERE id = ?", [
      project_id,
    ]);

    if (projects.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    const [users] = await db.query("SELECT * FROM users WHERE id = ?", [
      assigned_to,
    ]);

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Assigned user not found",
      });
    }

    const [projectMembers] = await db.query(
      `
    SELECT *
    FROM project_members
    WHERE project_id = ?
    AND user_id = ?
    `,
      [project_id, assigned_to],
    );

    if (projectMembers.length === 0) {
      return res.status(400).json({
        success: false,
        message: "User is not a member of this project",
      });
    }

    const [result] = await db.query(
      `
      INSERT INTO tasks
      (
        title,
        description,
        priority,
        due_date,
        project_id,
        assigned_to,
        created_by
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
      [
        title,
        description,
        priority || "medium",
        due_date,
        project_id,
        assigned_to,
        req.user.id,
      ],
    );

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      taskId: result.insertId,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getTasks = async (
  req,
  res
) => {
  try {
    let query = `
      SELECT
        t.id,
        t.title,
        t.description,
        t.status,
        t.priority,
        t.due_date,
        t.project_id,
        t.assigned_to,
        t.created_at,

        p.title AS project_name,

        u.name AS assigned_to_name

      FROM tasks t

      LEFT JOIN projects p
      ON t.project_id = p.id

      LEFT JOIN users u
      ON t.assigned_to = u.id
    `;

    let values = [];

    // MEMBER FILTER
    if (
      req.user.role ===
      "member"
    ) {
      query += `
        WHERE t.assigned_to = ?
      `;

      values.push(req.user.id);
    }

    query += `
      ORDER BY t.created_at DESC
    `;

    const [tasks] =
      await db.query(
        query,
        values
      );

    res.status(200).json({
      success: true,
      tasks,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message:
        "Failed to fetch tasks",
    });
  }
};

const getMyTasks = async (req, res) => {
  try {
    const [tasks] = await db.query(
      `
      SELECT
        t.*,
        p.title AS project_name
      FROM tasks t
      JOIN projects p
      ON t.project_id = p.id
      WHERE t.assigned_to = ?
      ORDER BY t.created_at DESC
      `,
      [req.user.id],
    );

    res.status(200).json({
      success: true,
      tasks,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const { status } = req.body;

    const [tasks] = await db.query("SELECT * FROM tasks WHERE id = ?", [id]);

    if (tasks.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    const task = tasks[0];

    if (req.user.role !== "admin" && task.assigned_to !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    await db.query(
      `
      UPDATE tasks
      SET status = ?
      WHERE id = ?
      `,
      [status, id],
    );

    res.status(200).json({
      success: true,
      message: "Task status updated",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM tasks WHERE id = ?", [id]);

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  createTask,
  getTasks,
  getMyTasks,
  updateTaskStatus,
  deleteTask,
};
