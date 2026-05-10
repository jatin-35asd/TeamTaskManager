const db = require("../config/db");

const getDashboardStats =
  async (req, res) => {
    try {
      // TOTAL PROJECTS
      const [projects] =
        await db.query(
          `
          SELECT COUNT(*) AS totalProjects
          FROM projects
        `
        );

      // TOTAL TASKS
      const [tasks] =
        await db.query(
          `
          SELECT COUNT(*) AS totalTasks
          FROM tasks
        `
        );

      // COMPLETED TASKS
      const [completed] =
        await db.query(
          `
          SELECT COUNT(*) AS completedTasks
          FROM tasks
          WHERE status = 'completed'
        `
        );

      // MEMBERS
      const [members] =
        await db.query(
          `
          SELECT COUNT(*) AS totalMembers
          FROM users
          WHERE role = 'member'
        `
        );

      res.status(200).json({
        success: true,

        stats: {
          totalProjects:
            projects[0]
              .totalProjects,

          totalTasks:
            tasks[0].totalTasks,

          completedTasks:
            completed[0]
              .completedTasks,

          totalMembers:
            members[0]
              .totalMembers,
        },
      });
    } catch (error) {
      console.log(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to load dashboard",
      });
    }
  };

module.exports = {
  getDashboardStats,
};