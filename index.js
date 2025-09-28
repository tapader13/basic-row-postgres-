const {
  allUsers,
  usersWithTheirPostCounts,
  averagePostCount,
} = require('./queries/aggregations');
const {
  filterUsersByCondition,
  sortUsersByField,
  paginateUsers,
} = require('./queries/conditions');
const {
  createTableQuery,
  insertUser,
  updateUser,
  deleteUser,
  getAllUsers,
} = require('./queries/crud');
const { usersPostsJoin, everyUserWithPosts } = require('./queries/joins');
const { createUserPostTable, insertPost } = require('./queries/relation');

async function executeQUERIES() {
  // Create the table if it doesn't exist
  //   await createTableQuery();
  // Insert multiple users
  //   await insertUser('John Doe', 'x7u3o@example.com', 'password123');
  //   await insertUser('Jane Smith', 'tVt4F@example.com', 'password456');
  //   await insertUser('Alice Johnson', 'FwN3o@example.com', 'password789');
  //   await insertUser('Bob Brown', 'H8jY3@example.com', 'password123');
  //   await insertUser('Charlie Davis', 'lQFbM@example.com', 'password456');
  // update user
  //   await updateUser(1, 'John Doe Updated', 'x7u3o@example.com', 'password123');
  // delete user
  //   await deleteUser(2);
  // all users get
  await getAllUsers();
}
async function conditonExecutionQUERIES() {
  // Filter users by condition
  //   await filterUsersByCondition("name = 'Alice Johnson'");
  //   await filterUsersByCondition("email LIKE '%@example.com'");
  //   await filterUsersByCondition("password = 'password123'");
  // sort users by field
  //   await sortUsersByField('name', 'ASC');
  //   await sortUsersByField('email', 'DESC');
  //   await sortUsersByField('id', 'ASC');
  // paginate users
  await paginateUsers(1, 2); // Page 1, 2 users per page
  await paginateUsers(2, 2); // Page 2, 2 users per page
}
async function relationQUERIES() {
  // Create the user_posts table if it doesn't exist
  //   await createUserPostTable();
  // Insert posts for users
  //   await insertPost(1, 'First Post', 'This is the content of the first post.');
  //   await insertPost(1, 'Second Post', 'This is the content of the second post.');
  //   await insertPost(3, 'Third Post', 'This is the content of the third post.');
  //   await insertPost(4, 'Fourth Post', 'This is the content of the fourth post.');
}
async function relationJoinQUERIES() {
  //   await usersPostsJoin();
  await everyUserWithPosts();
}
async function aggregationQUERIES() {
  //   await allUsers();
  //   await usersWithTheirPostCounts();
  await averagePostCount();
}
async function main() {
  //   await executeQUERIES();
  //   await conditonExecutionQUERIES();
  //   await relationQUERIES();
  //   await relationJoinQUERIES();
  await aggregationQUERIES();
}
main();
