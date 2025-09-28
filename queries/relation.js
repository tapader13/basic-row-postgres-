const db = require('../db/db');
async function createUserPostTable() {
  const createText = `
      CREATE TABLE IF NOT EXISTS user_posts (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        title VARCHAR(100) NOT NULL,
        content TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;

  try {
    await db.query(createText);
    console.log('Table created successfully');
  } catch (error) {
    console.error('Error creating table:', error);
  }
}
async function insertPost(userId, title, content) {
  const insertText = `
      INSERT INTO user_posts (user_id, title, content)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
  const values = [userId, title, content];
  try {
    const { rows } = await db.query(insertText, values);
    const postId = rows[0].id;
    console.log('Post inserted successfully with ID:', postId);
  } catch (error) {
    console.error('Error inserting post:', error);
  }
}
module.exports = { createUserPostTable, insertPost };
