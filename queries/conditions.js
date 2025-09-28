const db = require('../db/db');
async function filterUsersByCondition(condition) {
  const selectText = `
     SELECT * FROM users
     WHERE ${condition};
   `;
  try {
    const { rows } = await db.query(selectText);
    console.log('Filtered users:', rows);
  } catch (error) {
    console.error('Error filtering users:', error);
  }
}
async function sortUsersByField(field, order = 'ASC') {
  const selectText = `
      SELECT * FROM users
      ORDER BY ${field} ${order};
    `;
  try {
    const { rows } = await db.query(selectText);
    console.log('Sorted users:', rows);
  } catch (error) {
    console.error('Error sorting users:', error);
  }
}

async function paginateUsers(page, limit) {
  const offset = (page - 1) * limit;
  const selectText = `
      SELECT * FROM users
      ORDER BY id 
      LIMIT ${limit} OFFSET ${offset};
    `;
  // here order by id is mandatory to get the correct pagination otherwise it will give random results
  try {
    const { rows } = await db.query(selectText);
    console.log('Paginated users:', rows);
  } catch (error) {
    console.error('Error paginating users:', error);
  }
}
module.exports = { filterUsersByCondition, sortUsersByField, paginateUsers };
