const bcrypt = require("bcryptjs");
const { findByEmail, safeUser } = require("../shared/data/users");
const { signToken } = require("../shared/utils/jwt");

/**
 * POST /api/auth/login
 * Body: { email, password }
 */
async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    // 1. Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    // 2. Find user
    const user = findByEmail(email);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // 3. Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // 4. Sign token
    const token = signToken({ id: user.id, role: user.role });

    // 5. Respond
    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: safeUser(user),
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/auth/me
 * Protected — returns current user from token
 */
function getMe(req, res) {
  res.status(200).json({
    success: true,
    user: req.user,
  });
}

/**
 * POST /api/auth/logout
 * Client-side logout — just a confirmation (token invalidation happens on client)
 */
function logout(req, res) {
  res.status(200).json({
    success: true,
    message: "Logged out successfully.",
  });
}

module.exports = { login, getMe, logout };
