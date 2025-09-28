const db = require('../db/db');
async function createTableQuery() {
  const createTableText = `
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        password VARCHAR(255) NOT NULL
      );
    `;
  try {
    await db.query(createTableText);
    console.log('Table created successfully');
  } catch (error) {
    console.error('Error creating table:', error);
  }
}

async function insertUser(name, email, password) {
  const insertText = `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
  const values = [name, email, password];
  try {
    const { rows } = await db.query(insertText, values);
    const userId = rows[0].id;
    console.log('User inserted successfully with ID:', userId);
  } catch (error) {
    console.error('Error inserting user:', error);
  }
}
async function updateUser(id, name, email, password) {
  const updateText = `
      UPDATE users
      SET name = $1, email = $2, password = $3
      WHERE id = $4
      RETURNING *;
    `;
  const values = [name, email, password, id];
  try {
    const { rows } = await db.query(updateText, values);
    const userId = rows[0].id;
    console.log('User updated successfully with ID:', userId);
  } catch (error) {
    console.error('Error updating user:', error);
  }
}
async function deleteUser(id) {
  const deleteText = `
      DELETE FROM users
      WHERE id = $1
      RETURNING *;
    `;
  const values = [id];
  try {
    const { rows } = await db.query(deleteText, values);
    const userId = rows[0].id;
    console.log('User deleted successfully with ID:', userId);
  } catch (error) {
    console.error('Error deleting user:', error);
  }
}
async function getAllUsers() {
  const selectText = `
      SELECT * FROM users;
    `;
  try {
    const { rows } = await db.query(selectText);
    console.log('All users:', rows);
  } catch (error) {
    console.error('Error getting all users:', error);
  }
}
module.exports = {
  createTableQuery,
  insertUser,
  updateUser,
  deleteUser,
  getAllUsers,
};
