require("dotenv").config();
const app = require("./src/app");

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log("╔══════════════════════════════════════════════╗");
  console.log("║   WisdomQuantums CRM — Backend Server        ║");
  console.log("╠══════════════════════════════════════════════╣");
  console.log(`║  🚀  Running on  http://localhost:${PORT}        ║`);
  console.log(`║  🌍  Environment: ${process.env.NODE_ENV}            ║`);
  console.log("╠══════════════════════════════════════════════╣");
  console.log("║  📋  Login Credentials:                       ║");
  console.log("║  👤  Super Admin:                             ║");
  console.log("║      Email   : admin@wisdomquantums.com       ║");
  console.log("║      Password: Admin@1234                     ║");
  console.log("║  👤  Customer (ABC Pvt. Ltd.):                ║");
  console.log("║      Email   : abc@abcpvtltd.com             ║");
  console.log("║      Password: Customer@1234                  ║");
  console.log("╚══════════════════════════════════════════════╝");
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received. Shutting down gracefully...");
  server.close(() => process.exit(0));
});

process.on("SIGINT", () => {
  console.log("\nSIGINT received. Shutting down gracefully...");
  server.close(() => process.exit(0));
});
