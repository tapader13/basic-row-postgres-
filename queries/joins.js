const db = require('../db/db');
async function usersPostsJoin() {
  const joinText = `
      SELECT u.id AS user_id, u.name, u.email, p.id AS post_id, p.title, p.content, p.created_at
      FROM users u
      JOIN user_posts p ON u.id = p.user_id;
    `;
  try {
    const { rows } = await db.query(joinText);
    console.log('Users and posts joined:', rows);
  } catch (error) {
    console.error('Error joining users and posts:', error);
  }
}
async function everyUserWithPosts() {
  const joinText = `
      SELECT u.id AS user_id, u.name, u.email, p.id AS post_id, p.title, p.content, p.created_at
      FROM users u
      LEFT JOIN user_posts p ON u.id = p.user_id;
    `;
  try {
    const { rows } = await db.query(joinText);
    console.log('Users and posts joined:', rows);
  } catch (error) {
    console.error('Error joining users and posts:', error);
  }
}
module.exports = { usersPostsJoin, everyUserWithPosts };
