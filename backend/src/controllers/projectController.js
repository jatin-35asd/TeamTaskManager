const db = require("../config/db");

/*
========================================
CREATE PROJECT
========================================
*/
const createProject = async (
  req,
  res
) => {
  try {
    const {
      title,
      description,
    } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message:
          "Project title is required",
      });
    }

    const [result] =
      await db.query(
        `
        INSERT INTO projects
        (title, description, created_by)
        VALUES (?, ?, ?)
      `,
        [
          title,
          description,
          req.user.id,
        ]
      );

    res.status(201).json({
      success: true,
      message:
        "Project created successfully",
      projectId:
        result.insertId,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message:
        "Server Error",
    });
  }
};

/*
========================================
GET PROJECTS
========================================
*/
const getProjects = async (
  req,
  res
) => {
  try {
    // ADMIN
    if (
      req.user.role ===
      "admin"
    ) {
      const [projects] =
        await db.query(`
          SELECT
            p.id,
            p.title,
            p.description,
            p.created_at,

            COUNT(t.id) AS total_tasks,

            SUM(
              CASE
                WHEN t.status = 'completed'
                THEN 1
                ELSE 0
              END
            ) AS completed_tasks

          FROM projects p

          LEFT JOIN tasks t
          ON p.id = t.project_id

          GROUP BY p.id

          ORDER BY p.created_at DESC
        `);

      return res.status(200).json({
        success: true,
        projects,
      });
    }

    // MEMBER
    const [projects] =
  await db.query(`
    SELECT
      p.id,
      p.title,
      p.description,
      p.created_at,

      COUNT(t.id) AS total_tasks,

      SUM(
        CASE
          WHEN t.status = 'completed'
          THEN 1
          ELSE 0
        END
      ) AS completed_tasks

    FROM projects p

    JOIN project_members pm
    ON p.id = pm.project_id

    LEFT JOIN tasks t
    ON p.id = t.project_id

    WHERE pm.user_id = ?

    GROUP BY p.id

    ORDER BY p.created_at DESC
  `, [req.user.id]);

    res.status(200).json({
      success: true,
      projects,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message:
        "Server Error",
    });
  }
};

/*
========================================
GET SINGLE PROJECT
========================================
*/
const getProjectById =
  async (req, res) => {
    try {
      const { id } =
        req.params;

      const [projects] =
        await db.query(
          `
          SELECT
            p.*,
            u.name AS created_by_name
          FROM projects p

          JOIN users u
          ON p.created_by = u.id

          WHERE p.id = ?
        `,
          [id]
        );

      if (
        projects.length === 0
      ) {
        return res
          .status(404)
          .json({
            success: false,
            message:
              "Project not found",
          });
      }

      // TASKS
      const [tasks] =
        await db.query(
          `
          SELECT
            t.*,
            u.name AS assigned_to_name

          FROM tasks t

          LEFT JOIN users u
          ON t.assigned_to = u.id

          WHERE t.project_id = ?

          ORDER BY t.created_at DESC
        `,
          [id]
        );

      // MEMBERS
      const [members] =
        await db.query(
          `
          SELECT
            u.id,
            u.name,
            u.email,
            u.role

          FROM project_members pm

          JOIN users u
          ON pm.user_id = u.id

          WHERE pm.project_id = ?
        `,
          [id]
        );

      res.status(200).json({
        success: true,
        project: projects[0],
        tasks,
        members,
      });
    } catch (error) {
      console.log(error);

      res.status(500).json({
        success: false,
        message:
          "Server Error",
      });
    }
  };

/*
========================================
ASSIGN MEMBER TO PROJECT
========================================
*/
const addMemberToProject =
  async (req, res) => {
    try {
      const { id } =
        req.params;

      const { userId } =
        req.body;

      // PROJECT EXISTS
      const [projects] =
        await db.query(
          `
          SELECT *
          FROM projects
          WHERE id = ?
        `,
          [id]
        );

      if (
        projects.length === 0
      ) {
        return res
          .status(404)
          .json({
            success: false,
            message:
              "Project not found",
          });
      }

      // MEMBER EXISTS
      const [users] =
        await db.query(
          `
          SELECT *
          FROM users
          WHERE id = ?
          AND role = 'member'
        `,
          [userId]
        );

      if (
        users.length === 0
      ) {
        return res
          .status(404)
          .json({
            success: false,
            message:
              "Member not found",
          });
      }

      // ALREADY ASSIGNED?
      const [existing] =
        await db.query(
          `
          SELECT *
          FROM project_members
          WHERE project_id = ?
          AND user_id = ?
        `,
          [id, userId]
        );

      if (
        existing.length > 0
      ) {
        return res
          .status(400)
          .json({
            success: false,
            message:
              "Member already assigned",
          });
      }

      // INSERT
      await db.query(
        `
        INSERT INTO project_members
        (project_id, user_id)
        VALUES (?, ?)
      `,
        [id, userId]
      );

      res.status(200).json({
        success: true,
        message:
          "Member assigned successfully",
      });
    } catch (error) {
      console.log(error);

      res.status(500).json({
        success: false,
        message:
          "Server Error",
      });
    }
  };

/*
========================================
REMOVE MEMBER
========================================
*/
const removeMemberFromProject =
  async (req, res) => {
    try {
      const { id, userId } =
        req.params;

      await db.query(
        `
        DELETE FROM project_members

        WHERE project_id = ?
        AND user_id = ?
      `,
        [id, userId]
      );

      res.status(200).json({
        success: true,
        message:
          "Member removed successfully",
      });
    } catch (error) {
      console.log(error);

      res.status(500).json({
        success: false,
        message:
          "Server Error",
      });
    }
  };

/*
========================================
DELETE PROJECT
========================================
*/
const deleteProject =
  async (req, res) => {
    try {
      const { id } =
        req.params;

      // DELETE TASKS
      await db.query(
        `
        DELETE FROM tasks
        WHERE project_id = ?
      `,
        [id]
      );

      // DELETE MEMBERS
      await db.query(
        `
        DELETE FROM project_members
        WHERE project_id = ?
      `,
        [id]
      );

      // DELETE PROJECT
      await db.query(
        `
        DELETE FROM projects
        WHERE id = ?
      `,
        [id]
      );

      res.status(200).json({
        success: true,
        message:
          "Project deleted successfully",
      });
    } catch (error) {
      console.log(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to delete project",
      });
    }
  };

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  addMemberToProject,
  removeMemberFromProject,
  deleteProject,
};