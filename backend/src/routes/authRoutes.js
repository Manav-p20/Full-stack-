const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController.js");
const { protect } = require("../middleware/auth");

// Create first admin
router.post("/create-admin", adminController.createAdmin);

// Admin login
router.post("/postadminlogin", adminController.login);

// Change password
router.post(
    "/changepassword",
    protect,
    adminController.changePassword
);

module.exports = router;