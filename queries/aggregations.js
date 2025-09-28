const db = require('../db/db');
async function allUsers() {
  const selectText = `
        SELECT COUNT(*) AS total FROM users;
      `;
  try {
    const { rows } = await db.query(selectText);
    console.log('All users:', rows);
  } catch (error) {
    console.error('Error getting all users:', error);
  }
}
async function usersWithTheirPostCounts() {
  const selectText = `
        SELECT u.id, u.name, COUNT(p.id) AS post_count
        FROM users u
        LEFT JOIN user_posts p ON u.id = p.user_id
        GROUP BY u.id, u.name;
      `;
  try {
    const { rows } = await db.query(selectText);
    console.log('Users with their post counts:', rows);
  } catch (error) {
    console.error('Error getting users with their post counts:', error);
  }
}
async function averagePostCount() {
  const selectText = `
        SELECT  AVG(post_count) AS average_post_count
        FROM
        (SELECT u.id, u.name, COUNT(p.id) AS post_count
        FROM users u
        LEFT JOIN user_posts p ON u.id = p.user_id
        GROUP BY u.id, u.name) AS subquery;
      `;
  try {
    const { rows } = await db.query(selectText);
    console.log('Average post count:', rows);
  } catch (error) {
    console.error('Error getting average post count:', error);
  }
}
module.exports = { allUsers, usersWithTheirPostCounts, averagePostCount };
