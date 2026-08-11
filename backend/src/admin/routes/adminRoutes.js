const express = require("express");
const { protect, restrictTo } = require("../../shared/middleware/auth");

const router = express.Router();

// All admin routes require auth + super_admin role
router.use(protect, restrictTo("super_admin"));

/**
 * GET /api/admin/dashboard
 * Returns admin dashboard stats
 */
router.get("/dashboard", (req, res) => {
  res.json({
    success: true,
    data: {
      stats: {
        totalLeads: 248,
        totalClients: 86,
        activeProjects: 32,
        totalRevenue: 1245500,
        pendingInvoices: 11,
      },
      leadsOverview: [
        { label: "New", count: 69, percent: 28 },
        { label: "Contacted", count: 59, percent: 24 },
        { label: "Qualified", count: 50, percent: 20 },
        { label: "Proposal Sent", count: 45, percent: 18 },
        { label: "Negotiation", count: 25, percent: 10 },
      ],
      tasksOverview: {
        total: 153,
        completed: 65,
        inProgress: 58,
        pending: 30,
      },
      projectProgress: [
        { day: "Mon", value: 45 },
        { day: "Tue", value: 65 },
        { day: "Wed", value: 55 },
        { day: "Thu", value: 75 },
        { day: "Fri", value: 85 },
        { day: "Sat", value: 60 },
        { day: "Sun", value: 90 },
      ],
      recentActivities: [
        { id: 1, text: 'New lead "TechVision Pvt. Ltd." added', by: "Rahul Sharma", time: "10 mins ago" },
        { id: 2, text: 'Project "E-Commerce Website" updated', by: "Priya Mehta", time: "1 hour ago" },
        { id: 3, text: "Invoice #INV-2026-0087 created", by: "Amit Patel", time: "3 hours ago" },
        { id: 4, text: 'Payment received from "ABC Corp"', by: "System", time: "5 hours ago" },
      ],
      topProjects: [
        { name: "E-Commerce Website", client: "ABC Corp", manager: "Rahul Sharma", progress: 75, status: "In Progress", endDate: "20 Aug 2026" },
        { name: "CRM Development", client: "DigiGrowth Pvt. Ltd.", manager: "Priya Mehta", progress: 60, status: "In Progress", endDate: "28 Aug 2026" },
        { name: "Mobile App Development", client: "TechWave Solutions", manager: "Amit Patel", progress: 85, status: "In Progress", endDate: "15 Aug 2026" },
      ],
      revenue: {
        total: 1245500,
        received: 985200,
        pending: 260300,
        overdue: 65000,
      },
    },
  });
});

/**
 * GET /api/admin/users
 * Returns all system users (admin only)
 */
router.get("/users", (req, res) => {
  res.json({
    success: true,
    data: [
      { id: 1, name: "Admin", email: "admin@wisdomquantums.com", role: "super_admin", status: "Active" },
      { id: 2, name: "ABC Pvt. Ltd.", email: "abc@abcpvtltd.com", role: "customer", status: "Active" },
    ],
  });
});

module.exports = router;
