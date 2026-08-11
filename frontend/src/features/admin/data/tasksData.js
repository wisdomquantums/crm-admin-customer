// ── Tasks Page Mock Data ──────────────────────────────────────────────────────

export const tasksStats = [
  { id: "total",      label: "Total Tasks",   value: 153, change: "12.4% this week",  positive: true,  color: "#dbeafe", iconColor: "#2563eb", icon: "total"      },
  { id: "completed",  label: "Completed",     value: 68,  change: "14.6% this week",  positive: true,  color: "#dcfce7", iconColor: "#16a34a", icon: "completed"  },
  { id: "inprogress", label: "In Progress",   value: 43,  change: "5.3% this week",   positive: true,  color: "#fef3c7", iconColor: "#d97706", icon: "inprogress" },
  { id: "pending",    label: "Pending",       value: 32,  change: "6.2% this week",   positive: false, color: "#f3f4f6", iconColor: "#6b7280", icon: "pending"    },
  { id: "overdue",    label: "Overdue",       value: 10,  change: "18.2% this week",  positive: false, color: "#fee2e2", iconColor: "#e53e3e", icon: "overdue"    },
];

export const tasksTable = [
  { id: 1,  name: "Design homepage UI",       project: "E-Commerce Website",       assignee: "Rahul Sharma",  assigneeAvatar: "RS", priority: "High",   priorityColor: { bg: "#fee2e2", text: "#e53e3e" }, status: "In Progress", statusColor: { bg: "#dbeafe", text: "#2563eb" }, dueDate: "12 Aug 2026", createdOn: "09 Aug 2026" },
  { id: 2,  name: "Fix login issue",          project: "Mobile App Development",   assignee: "Amit Patel",    assigneeAvatar: "AP", priority: "High",   priorityColor: { bg: "#fee2e2", text: "#e53e3e" }, status: "Pending",     statusColor: { bg: "#f3f4f6", text: "#6b7280" }, dueDate: "04 Aug 2026", createdOn: "08 Aug 2026" },
  { id: 3,  name: "Client meeting",           project: "CRM Development",          assignee: "Priya Mehta",   assigneeAvatar: "PM", priority: "Medium", priorityColor: { bg: "#fef3c7", text: "#d97706" }, status: "Completed",   statusColor: { bg: "#dcfce7", text: "#16a34a" }, dueDate: "09 Aug 2026", createdOn: "02 Aug 2026" },
  { id: 4,  name: "Write API documentation",  project: "CRM Development",          assignee: "Neha Singh",    assigneeAvatar: "NS", priority: "Medium", priorityColor: { bg: "#fef3c7", text: "#d97706" }, status: "In Progress", statusColor: { bg: "#dbeafe", text: "#2563eb" }, dueDate: "13 Aug 2026", createdOn: "06 Aug 2026" },
  { id: 5,  name: "Setup server",             project: "Web Hosting & Domain Setup",assignee: "Vikram Joshi",  assigneeAvatar: "VJ", priority: "High",   priorityColor: { bg: "#fee2e2", text: "#e53e3e" }, status: "Overdue",     statusColor: { bg: "#fee2e2", text: "#e53e3e" }, dueDate: "07 Aug 2026", createdOn: "01 Aug 2026" },
  { id: 6,  name: "SEO audit",                project: "SEO Optimization",          assignee: "Rahul Sharma",  assigneeAvatar: "RS", priority: "Low",    priorityColor: { bg: "#f3f4f6", text: "#6b7280" }, status: "Pending",     statusColor: { bg: "#f3f4f6", text: "#6b7280" }, dueDate: "10 Aug 2026", createdOn: "07 Aug 2026" },
  { id: 7,  name: "Content upload",           project: "Digital Marketing Campaign",assignee: "Priya Mehta",   assigneeAvatar: "PM", priority: "Medium", priorityColor: { bg: "#fef3c7", text: "#d97706" }, status: "In Progress", statusColor: { bg: "#dbeafe", text: "#2563eb" }, dueDate: "10 Aug 2026", createdOn: "03 Aug 2026" },
  { id: 8,  name: "Test payment gateway",     project: "E-Commerce Website",       assignee: "Amit Patel",    assigneeAvatar: "AP", priority: "High",   priorityColor: { bg: "#fee2e2", text: "#e53e3e" }, status: "In Progress", statusColor: { bg: "#dbeafe", text: "#2563eb" }, dueDate: "14 Aug 2026", createdOn: "06 Aug 2026" },
  { id: 9,  name: "Bug fixes",                project: "Mobile App Development",   assignee: "Neha Singh",    assigneeAvatar: "NS", priority: "High",   priorityColor: { bg: "#fee2e2", text: "#e53e3e" }, status: "Pending",     statusColor: { bg: "#f3f4f6", text: "#6b7280" }, dueDate: "12 Aug 2026", createdOn: "05 Aug 2026" },
  { id: 10, name: "Prepare monthly report",   project: "CRM Development",          assignee: "Vikram Joshi",  assigneeAvatar: "VJ", priority: "Low",    priorityColor: { bg: "#f3f4f6", text: "#6b7280" }, status: "Completed",   statusColor: { bg: "#dcfce7", text: "#16a34a" }, dueDate: "08 Aug 2026", createdOn: "01 Aug 2026" },
];

export const TASK_TABS = [
  { key: "all",        label: "All Tasks",      count: 153 },
  { key: "mytasks",    label: "My Tasks",       count: 28  },
  { key: "assigned",   label: "Assigned To Me", count: 43  },
  { key: "overdue",    label: "Overdue",        count: 10  },
  { key: "completed",  label: "Completed",      count: 68  },
];

export const tasksByStatus = [
  { label: "Completed",   percent: 44.4, count: 68, color: "#16a34a" },
  { label: "In Progress", percent: 28.1, count: 43, color: "#2563eb" },
  { label: "Pending",     percent: 20.9, count: 32, color: "#d97706" },
  { label: "Overdue",     percent: 6.6,  count: 10, color: "#e53e3e" },
];

export const tasksByPriority = [
  { label: "High",   percent: 36.6, count: 56, color: "#e53e3e" },
  { label: "Medium", percent: 43.1, count: 66, color: "#d97706" },
  { label: "Low",    percent: 22.3, count: 34, color: "#16a34a" },
];

export const tasksByProject = [
  { name: "E-Commerce Website",        count: 38, color: "#2563eb" },
  { name: "Mobile App Development",    count: 31, color: "#16a34a" },
  { name: "CRM Development",           count: 20, color: "#7c3aed" },
  { name: "Digital Marketing Campaign",count: 18, color: "#d97706" },
  { name: "SEO Optimization",          count: 15, color: "#e53e3e" },
  { name: "Web Hosting & Domain Setup",count: 12, color: "#6b7280" },
  { name: "Others",                    count: 38, color: "#9ca3af" },
];

export const myTasks = [
  { id: 1, name: "Design homepage UI",    project: "E-Commerce Website",     status: "In Progress", statusColor: { bg: "#dbeafe", text: "#2563eb" }, dueDate: "13 Aug 2026" },
  { id: 2, name: "Write API documentation", project: "CRM Development",       status: "In Progress", statusColor: { bg: "#dbeafe", text: "#2563eb" }, dueDate: "13 Aug 2026" },
  { id: 3, name: "Test payment gateway",  project: "E-Commerce Website",     status: "In Progress", statusColor: { bg: "#dbeafe", text: "#2563eb" }, dueDate: "14 Aug 2026" },
  { id: 4, name: "Prepare monthly report",project: "CRM Development",         status: "Completed",   statusColor: { bg: "#dcfce7", text: "#16a34a" }, dueDate: "08 Aug 2026" },
  { id: 5, name: "Client meeting",        project: "CRM Development",         status: "Completed",   statusColor: { bg: "#dcfce7", text: "#16a34a" }, dueDate: "09 Aug 2026" },
];

export const upcomingTasks = [
  { id: 1, name: "Fix login issue",     project: "Mobile App Development",    dueDate: "11 Aug 2026", daysLeft: 2,  overdue: false },
  { id: 2, name: "Content upload",      project: "Digital Marketing Campaign", dueDate: "10 Aug 2026", daysLeft: 5,  overdue: false },
  { id: 3, name: "SEO audit",           project: "SEO Optimization",           dueDate: "11 Aug 2026", daysLeft: 6,  overdue: false },
  { id: 4, name: "Setup server",        project: "Web Hosting & Domain Setup", dueDate: "07 Aug 2026", daysLeft: 0,  overdue: true  },
  { id: 5, name: "Bug fixes",           project: "Mobile App Development",     dueDate: "12 Aug 2026", daysLeft: 3,  overdue: false },
];

export const overdueTasks = [
  { id: 1, name: "Setup server",           project: "Web Hosting & Domain Setup", daysOverdue: 2,  endDate: "07 Aug 2026" },
  { id: 2, name: "Update privacy policy",  project: "E-Commerce Website",         daysOverdue: 3,  endDate: "05 Aug 2026" },
  { id: 3, name: "Monthly backup",         project: "CRM Development",            daysOverdue: 4,  endDate: "05 Aug 2026" },
  { id: 4, name: "Fix responsiveness",     project: "Mobile App Development",     daysOverdue: 5,  endDate: "04 Aug 2026" },
  { id: 5, name: "Broken link check",      project: "E-Commerce Website",         daysOverdue: 6,  endDate: "03 Aug 2026" },
];

export const taskCompletionTrend = [
  { date: "03 Aug", value: 6  },
  { date: "04 Aug", value: 9  },
  { date: "05 Aug", value: 7  },
  { date: "06 Aug", value: 12 },
  { date: "07 Aug", value: 8  },
  { date: "08 Aug", value: 15 },
  { date: "09 Aug", value: 11 },
];

export const productivityScore = { score: 78, label: "Good", change: "8% from last week", positive: true };

export const topTaskPerformers = [
  { name: "Rahul Sharma", tasks: 24, percent: 82, avatar: "RS", bg: "#fee2e2", col: "#e53e3e" },
  { name: "Priya Mehta",  tasks: 20, percent: 68, avatar: "PM", bg: "#dbeafe", col: "#2563eb" },
  { name: "Amit Patel",   tasks: 18, percent: 62, avatar: "AP", bg: "#dcfce7", col: "#16a34a" },
  { name: "Neha Singh",   tasks: 16, percent: 70, avatar: "NS", bg: "#ede9fe", col: "#7c3aed" },
  { name: "Vikram Joshi", tasks: 14, percent: 70, avatar: "VJ", bg: "#fef3c7", col: "#d97706" },
];

export const footerTasks = {
  quickLinks: ["Dashboard", "Leads", "Clients", "Follow-ups", "Projects"],
  services:   ["Web Development", "Web Hosting", "Digital Marketing", "SEO Services", "Domain & Email"],
  support:    ["Help Center", "Documentation", "Video Tutorials", "Contact Us", "Privacy Policy"],
  contact: {
    phone1:  "+91 9113134541",
    phone2:  "+91 7820691559",
    email:   "info@wisdomquantums.com",
    address: "1st Floor, Survey No- 68/6/18, Plot No- 04, Near: Dugad School, Ambegaon KH, Pune, Maharashtra – 411046",
  },
};
