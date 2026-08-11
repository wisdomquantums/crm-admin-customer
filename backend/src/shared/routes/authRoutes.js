const express = require("express");
const { login, getMe, logout } = require("../../controllers/authController");
const { protect } = require("../middleware/auth");

const router = express.Router();

// Public
router.post("/login", login);

// Protected
router.get("/me", protect, getMe);
router.post("/logout", protect, logout);

module.exports = router;
