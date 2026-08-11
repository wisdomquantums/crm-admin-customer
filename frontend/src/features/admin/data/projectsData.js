// ── Projects Page Mock Data ───────────────────────────────────────────────────

export const projectsStats = [
  { id: "total",     label: "Total Projects", value: 32, change: "15.3% this week",  positive: true,  color: "#dbeafe", iconColor: "#2563eb", icon: "total"     },
  { id: "inprogress",label: "In Progress",    value: 18, change: "8.6% this week",   positive: true,  color: "#dcfce7", iconColor: "#16a34a", icon: "inprogress"},
  { id: "completed", label: "Completed",      value: 9,  change: "11.2% this week",  positive: true,  color: "#f0fdf4", iconColor: "#16a34a", icon: "completed" },
  { id: "onhold",    label: "On Hold",        value: 3,  change: "2.1% this week",   positive: false, color: "#fef3c7", iconColor: "#d97706", icon: "onhold"    },
  { id: "cancelled", label: "Cancelled",      value: 2,  change: "12.5% this week",  positive: false, color: "#fee2e2", iconColor: "#e53e3e", icon: "cancelled" },
];

export const projectsTable = [
  { id: 1,  color: "#2563eb", initials: "EW", name: "E-Commerce Website Development", client: "ABC Corp",            manager: "Rahul Sharma",  managerAvatar: "RS", status: "In Progress", progress: 76, startDate: "01 Aug 2026", endDate: "05 Sep 2026", priority: "High",   priorityColor: { bg: "#fee2e2", text: "#e53e3e" } },
  { id: 2,  color: "#16a34a", initials: "MA", name: "Mobile App Development",          client: "DigiGrowth Pvt. Ltd.", manager: "Amit Patel",    managerAvatar: "AP", status: "In Progress", progress: 48, startDate: "10 Jul 2026", endDate: "25 Sep 2026", priority: "High",   priorityColor: { bg: "#fee2e2", text: "#e53e3e" } },
  { id: 3,  color: "#7c3aed", initials: "CD", name: "CRM Development",                 client: "DigiGrowth Pvt. Ltd.", manager: "Priya Mehta",   managerAvatar: "PM", status: "In Progress", progress: 60, startDate: "15 Jun 2026", endDate: "15 Sep 2026", priority: "Medium", priorityColor: { bg: "#fef3c7", text: "#d97706" } },
  { id: 4,  color: "#e53e3e", initials: "UX", name: "UI/UX Design",                    client: "Creative Solutions",   manager: "Neha Singh",    managerAvatar: "NS", status: "In Progress", progress: 55, startDate: "04 Aug 2026", endDate: "19 Sep 2026", priority: "Medium", priorityColor: { bg: "#fef3c7", text: "#d97706" } },
  { id: 5,  color: "#d97706", initials: "DM", name: "Digital Marketing Campaign",       client: "FutureSoft Tech",      manager: "Vikram Joshi",  managerAvatar: "VJ", status: "In Progress", progress: 30, startDate: "25 Jul 2026", endDate: "25 Aug 2026", priority: "Low",    priorityColor: { bg: "#f3f4f6", text: "#6b7280" } },
  { id: 6,  color: "#16a34a", initials: "WM", name: "Website Maintenance",              client: "TechWave Solutions",   manager: "Rahul Sharma",  managerAvatar: "RS", status: "Completed",  progress: 100,startDate: "01 Jun 2026", endDate: "30 Jun 2026", priority: "Low",    priorityColor: { bg: "#f3f4f6", text: "#6b7280" } },
  { id: 7,  color: "#2563eb", initials: "WH", name: "Web Hosting & Domain Setup",       client: "ABC Corp",            manager: "Priya Mehta",   managerAvatar: "PM", status: "Completed",  progress: 100,startDate: "20 May 2026", endDate: "25 May 2026", priority: "Low",    priorityColor: { bg: "#f3f4f6", text: "#6b7280" } },
  { id: 8,  color: "#9ca3af", initials: "SO", name: "SEO Optimization",                 client: "Elegant Retail",       manager: "Amit Patel",    managerAvatar: "AP", status: "On Hold",    progress: 20, startDate: "12 Jul 2026", endDate: "20 Sep 2026", priority: "Medium", priorityColor: { bg: "#fef3c7", text: "#d97706" } },
  { id: 9,  color: "#e53e3e", initials: "IM", name: "Inventory Management System",      client: "RK Industries",        manager: "Neha Singh",    managerAvatar: "NS", status: "Cancelled",  progress: 0,  startDate: "15 Jun 2026", endDate: "30 Jun 2026", priority: "Low",    priorityColor: { bg: "#f3f4f6", text: "#6b7280" } },
  { id: 10, color: "#7c3aed", initials: "CS", name: "Custom Software Solution",         client: "DS Consultancy",       manager: "Vikram Joshi",  managerAvatar: "VJ", status: "Cancelled",  progress: 0,  startDate: "05 Jun 2026", endDate: "15 Jun 2026", priority: "Low",    priorityColor: { bg: "#f3f4f6", text: "#6b7280" } },
];

export const PROJECT_STATUS_COLORS = {
  "In Progress": { bg: "#dbeafe", text: "#2563eb" },
  "Completed":   { bg: "#dcfce7", text: "#16a34a" },
  "On Hold":     { bg: "#fef3c7", text: "#d97706" },
  "Cancelled":   { bg: "#fee2e2", text: "#e53e3e" },
};

export const PROJECT_TABS = [
  { key: "all",        label: "All Projects", count: 32 },
  { key: "inprogress", label: "In Progress",  count: 18 },
  { key: "completed",  label: "Completed",    count: 9  },
  { key: "onhold",     label: "On Hold",      count: 3  },
  { key: "cancelled",  label: "Cancelled",    count: 2  },
];

export const projectsByStatus = [
  { label: "In Progress", percent: 56.25, count: 18, color: "#2563eb" },
  { label: "Completed",   percent: 9.375, count: 3,  color: "#16a34a" },
  { label: "On Hold",     percent: 9.375, count: 3,  color: "#d97706" },
  { label: "Cancelled",   percent: 6.25,  count: 2,  color: "#e53e3e" },
];

export const projectsByPriority = [
  { label: "High",   percent: 37.5, count: 12, color: "#e53e3e" },
  { label: "Medium", percent: 43.75,count: 14, color: "#d97706" },
  { label: "Low",    percent: 18.75,count: 6,  color: "#16a34a" },
];

export const projectsByClient = [
  { name: "DigiGrowth Pvt. Ltd.",  count: 8 },
  { name: "ABC Corp",              count: 6 },
  { name: "TechWave Solutions",    count: 5 },
  { name: "Creative Solutions",    count: 3 },
  { name: "FutureSoft Tech",       count: 3 },
  { name: "Others",                count: 8 },
];

export const upcomingMilestones = [
  { id: 1, title: "Design Approval",    project: "E-Commerce Website Development", date: "11 Aug 2026", daysLeft: 1,  overdue: false },
  { id: 2, title: "API Integration",    project: "Mobile App Development",         date: "20 Aug 2026", daysLeft: 9,  overdue: false },
  { id: 3, title: "Beta Testing",       project: "CRM Development",                date: "25 Aug 2026", daysLeft: 16, overdue: false },
  { id: 4, title: "Content Upload",     project: "Digital Marketing Campaign",     date: "28 Aug 2026", daysLeft: 41, overdue: false },
  { id: 5, title: "Final Deployment",   project: "E-Commerce Website Development", date: "05 Sep 2026", daysLeft: 27, overdue: false },
];

export const recentProjectActivities = [
  { id: 1, text: 'Project "E-Commerce Website" progress updated to 76%', by: "By Rahul Sharma",  time: "30 mins ago", avatar: "RS", bg: "#fee2e2", col: "#e53e3e" },
  { id: 2, text: 'Milestone "Design Approval" completed',                  by: "By Neha Singh",    time: "2 hours ago", avatar: "NS", bg: "#ede9fe", col: "#7c3aed" },
  { id: 3, text: 'New task "Payment Integration" added',                   by: "By Amit Patel",    time: "3 hours ago", avatar: "AP", bg: "#dcfce7", col: "#16a34a" },
  { id: 4, text: 'Project "Mobile App Development" status changed to In Progress', by: "By Priya Mehta", time: "5 hours ago", avatar: "PM", bg: "#dbeafe", col: "#2563eb" },
  { id: 5, text: 'Document "SRS_v1.2.pdf" uploaded',                       by: "By Vikram Joshi",  time: "1 day ago",   avatar: "VJ", bg: "#fef3c7", col: "#d97706" },
];

export const overdueProjects = [
  { id: 1, name: "SEO Optimization",           client: "Elegant Retail",  daysOverdue: 9,  endDate: "02 Aug 2026" },
  { id: 2, name: "Inventory Management System", client: "RK Industries",  daysOverdue: 40, endDate: "30 Jun 2026" },
  { id: 3, name: "Custom Software Solution",    client: "DS Consultancy", daysOverdue: 55, endDate: "15 Jun 2026" },
];

export const topProjectManagers = [
  { name: "Rahul Sharma",  projects: 4, percent: 79, avatar: "RS", bg: "#fee2e2", col: "#e53e3e" },
  { name: "Priya Mehta",   projects: 4, percent: 60, avatar: "PM", bg: "#dbeafe", col: "#2563eb" },
  { name: "Amit Patel",    projects: 4, percent: 58, avatar: "AP", bg: "#dcfce7", col: "#16a34a" },
  { name: "Neha Singh",    projects: 2, percent: 50, avatar: "NS", bg: "#ede9fe", col: "#7c3aed" },
  { name: "Vikram Joshi",  projects: 2, percent: 42, avatar: "VJ", bg: "#fef3c7", col: "#d97706" },
];

export const footerProjects = {
  quickLinks: ["Dashboard", "Leads", "Clients", "Projects", "Reports"],
  services:   ["Web Development", "Web Hosting", "Digital Marketing", "SEO Services", "Maintenance"],
  support:    ["Help Center", "Documentation", "Video Tutorials", "Contact Us", "Privacy Policy"],
  contact: {
    phone1:  "+91 9113134541",
    phone2:  "+91 7820691559",
    email:   "info@wisdomquantums.com",
    address: "1st Floor, Survey No- 68/6/18, Plot No- 04, Near: Dugad School, Ambegaon KH, Pune, Maharashtra – 411046",
  },
};
