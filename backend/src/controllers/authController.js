const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Admin Login
exports.login = async (req, res) => {
  try {
    const { name, password } = req.body;

    const admin = await Admin.findOne({ name }).select("+password");

    if (!admin) {
      return res.status(401).json({
        message: "Invalid name or password"
      });
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid name or password"
      });
    }

    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: admin._id,
        name: admin.name
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Change Password
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const admin = await Admin.findById(req.admin.id).select("+password");

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    const isMatch = await bcrypt.compare(
      currentPassword,
      admin.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Current password is incorrect"
      });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        message: "New password must be different"
      });
    }

    admin.password = await bcrypt.hash(newPassword, 10);

    await admin.save();

    res.json({
      message: "Password changed successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};