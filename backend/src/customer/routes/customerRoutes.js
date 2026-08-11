const express = require("express");
const { protect, restrictTo } = require("../../shared/middleware/auth");

const router = express.Router();

// All customer routes require auth + customer role
router.use(protect, restrictTo("customer"));

/**
 * GET /api/customer/dashboard
 * Returns customer dashboard data
 */
router.get("/dashboard", (req, res) => {
  res.json({
    success: true,
    data: {
      stats: {
        activeProjects: 2,
        completedProjects: 5,
        activeServices: 4,
        pendingInvoices: 1,
      },
      projectProgress: {
        name: "E-Commerce Website Development",
        status: "In Progress",
        startDate: "01 Aug 2026",
        expectedCompletion: "05 Sep 2026",
        manager: "Rahul Sharma",
        overallProgress: 78,
      },
      timeline: [
        { id: 1, phase: "Requirement Analysis", dates: "01 Aug – 03 Aug", status: "Completed" },
        { id: 2, phase: "UI/UX Design", dates: "04 Aug – 10 Aug", status: "Completed" },
        { id: 3, phase: "Frontend Development", dates: "11 Aug – 20 Aug", status: "In Progress" },
        { id: 4, phase: "Backend Development", dates: "18 Aug – 28 Aug", status: "In Progress" },
        { id: 5, phase: "Testing", dates: "29 Aug – 03 Sep", status: "Pending" },
        { id: 6, phase: "Deployment", dates: "04 Sep – 05 Sep", status: "Pending" },
      ],
      tasks: [
        { id: 1, task: "Product Listing Page", project: "E-Commerce Website", dueDate: "16 Aug 2026", progress: 70 },
        { id: 2, task: "Admin Dashboard", project: "E-Commerce Website", dueDate: "18 Aug 2026", progress: 60 },
        { id: 3, task: "Payment Integration", project: "E-Commerce Website", dueDate: "22 Aug 2026", progress: 40 },
        { id: 4, task: "API Development", project: "E-Commerce Website", dueDate: "25 Aug 2026", progress: 30 },
      ],
      invoices: [
        { id: 1, invoiceNo: "INV-2026-0012", date: "01 Aug 2026", amount: 45000, status: "Paid" },
        { id: 2, invoiceNo: "INV-2026-0011", date: "01 Jul 2026", amount: 25000, status: "Paid" },
        { id: 3, invoiceNo: "INV-2026-0010", date: "01 Jun 2026", amount: 25000, status: "Paid" },
        { id: 4, invoiceNo: "INV-2026-0009", date: "01 May 2026", amount: 25000, status: "Pending" },
      ],
      services: [
        { id: 1, name: "Website Development", status: "Active", renewal: "05 Sep 2026" },
        { id: 2, name: "Web Hosting", status: "Active", renewal: "05 Sep 2026" },
        { id: 3, name: "Domain (abcstore.com)", status: "Active", renewal: "15 Aug 2027" },
        { id: 4, name: "Website Maintenance", status: "Due Soon", renewal: "05 Sep 2026" },
      ],
      accountManager: {
        name: "Rahul Sharma",
        role: "Project Manager",
        email: "rahul.sharma@wisdomquantums.com",
        phone: "+91 9113134541",
      },
      announcements: [
        {
          id: 1,
          title: "Scheduled Maintenance",
          desc: "Our system will be under maintenance on 15 Aug 2026 from 12:00 AM to 02:00 AM.",
        },
      ],
    },
  });
});

/**
 * GET /api/customer/invoices
 */
router.get("/invoices", (req, res) => {
  res.json({
    success: true,
    data: [
      { id: 1, invoiceNo: "INV-2026-0012", date: "01 Aug 2026", amount: 45000, status: "Paid" },
      { id: 2, invoiceNo: "INV-2026-0011", date: "01 Jul 2026", amount: 25000, status: "Paid" },
      { id: 3, invoiceNo: "INV-2026-0010", date: "01 Jun 2026", amount: 25000, status: "Paid" },
      { id: 4, invoiceNo: "INV-2026-0009", date: "01 May 2026", amount: 25000, status: "Pending" },
    ],
  });
});

/**
 * GET /api/customer/services
 */
router.get("/services", (req, res) => {
  res.json({
    success: true,
    data: [
      { id: 1, name: "Website Development", status: "Active", renewal: "05 Sep 2026" },
      { id: 2, name: "Web Hosting", status: "Active", renewal: "05 Sep 2026" },
      { id: 3, name: "Domain (abcstore.com)", status: "Active", renewal: "15 Aug 2027" },
      { id: 4, name: "Website Maintenance", status: "Due Soon", renewal: "05 Sep 2026" },
    ],
  });
});

module.exports = router;
