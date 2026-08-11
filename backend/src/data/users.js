const bcrypt = require("bcryptjs");

// Pre-hashed passwords (generated at startup for demo)
// Super Admin  → email: admin@wisdomquantums.com  | password: Admin@1234
// Customer     → email: abc@abcpvtltd.com          | password: Customer@1234

const SALT_ROUNDS = 10;

const rawUsers = [
  {
    id: 1,
    name: "Admin",
    email: "admin@wisdomquantums.com",
    rawPassword: "Admin@1234",
    role: "super_admin",
    company: "WisdomQuantums Solution Pvt. Ltd.",
    avatar: "A",
  },
  {
    id: 2,
    name: "ABC Pvt. Ltd.",
    email: "abc@abcpvtltd.com",
    rawPassword: "Customer@1234",
    role: "customer",
    company: "ABC Pvt. Ltd.",
    avatar: "AR",
  },
];

// Synchronously hash passwords once at module load (fine for in-memory demo)
const users = rawUsers.map((u) => ({
  id: u.id,
  name: u.name,
  email: u.email,
  password: bcrypt.hashSync(u.rawPassword, SALT_ROUNDS),
  role: u.role,
  company: u.company,
  avatar: u.avatar,
}));

/**
 * Find user by email (case-insensitive)
 */
function findByEmail(email) {
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
}

/**
 * Find user by id
 */
function findById(id) {
  return users.find((u) => u.id === id) || null;
}

/**
 * Safe user object (no password)
 */
function safeUser(user) {
  const { password, ...rest } = user;
  return rest;
}

module.exports = { findByEmail, findById, safeUser };
