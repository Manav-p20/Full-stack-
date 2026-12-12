
// const Admin = require("../models/Admin");
// const env = require("./env");
// const { assertStrongPassword } = require("../utils/password");

// async function createFirstAdmin() {

//   // Check if an admin already exists
//   const adminExists = await Admin.findOne();

//   if (adminExists) {
//     console.log("Admin already exists");
//     return;
//   }

//   // Get admin details from .env
//   const name = env.admin.name;
//   const password = env.admin.password;

//   // Check if details are available
//   if (!name || !password) {
//     console.log("Please add admin details in .env file");
//     return;
//   }

//   try {
//     // Check password strength
//     assertStrongPassword(password);

//     // Create new admin
//     await Admin.create({
//       name: name,
//       password: password
//     });

//     console.log("First admin created successfully!");

//   } catch (error) {
//     console.log("Admin creation failed:", error.message);
//   }
// }

// module.exports = createFirstAdmin;
