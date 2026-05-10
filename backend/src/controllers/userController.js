const db = require(
  "../config/db"
);

const getMembers =
  async (req, res) => {
    try {
      const [members] =
        await db.query(
          `
          SELECT
            id,
            name,
            email,
            role,
            created_at

          FROM users

          WHERE role = 'member'

          ORDER BY created_at DESC
        `
        );

      res.status(200).json({
        success: true,
        members,
      });
    } catch (error) {
      console.log(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch members",
      });
    }
  };

module.exports = {
  getMembers,
};