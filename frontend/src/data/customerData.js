// ── Customer Dashboard Mock Data ─────────────────────────────────────────────

export const customerStats = [
  {
    id: "activeProjects",
    label: "Active Projects",
    value: "2",
    link: "View all projects →",
    color: "#dbeafe",
    iconColor: "#2563eb",
    icon: "projects",
  },
  {
    id: "completedProjects",
    label: "Completed Projects",
    value: "5",
    link: "View all projects →",
    color: "#dcfce7",
    iconColor: "#16a34a",
    icon: "completed",
  },
  {
    id: "activeServices",
    label: "Active Services",
    value: "4",
    link: "View all services →",
    color: "#fef3c7",
    iconColor: "#d97706",
    icon: "services",
  },
  {
    id: "pendingInvoices",
    label: "Pending Invoices",
    value: "1",
    link: "View invoices →",
    color: "#f3f4f6",
    iconColor: "#6b7280",
    icon: "invoices",
  },
];

export const projectProgressData = {
  name: "E-Commerce Website Development",
  status: "In Progress",
  startDate: "01 Aug 2026",
  expectedCompletion: "05 Sep 2026",
  manager: "Rahul Sharma",
  managerAvatar: "RS",
  overallProgress: 78,
};

export const projectTimeline = [
  {
    id: 1,
    phase: "Requirement Analysis",
    dates: "01 Aug – 03 Aug",
    status: "Completed",
    icon: "check",
  },
  {
    id: 2,
    phase: "UI/UX Design",
    dates: "04 Aug – 10 Aug",
    status: "Completed",
    icon: "check",
  },
  {
    id: 3,
    phase: "Frontend Development",
    dates: "11 Aug – 20 Aug",
    status: "In Progress",
    icon: "frontend",
  },
  {
    id: 4,
    phase: "Backend Development",
    dates: "18 Aug – 28 Aug",
    status: "In Progress",
    icon: "backend",
  },
  {
    id: 5,
    phase: "Testing",
    dates: "29 Aug – 03 Sep",
    status: "Pending",
    icon: "testing",
  },
  {
    id: 6,
    phase: "Deployment",
    dates: "04 Sep – 05 Sep",
    status: "Pending",
    icon: "deployment",
  },
];

export const tasksInProgress = [
  {
    id: 1,
    task: "Product Listing Page",
    project: "E-Commerce Website",
    dueDate: "16 Aug 2026",
    progress: 70,
  },
  {
    id: 2,
    task: "Admin Dashboard",
    project: "E-Commerce Website",
    dueDate: "18 Aug 2026",
    progress: 60,
  },
  {
    id: 3,
    task: "Payment Integration",
    project: "E-Commerce Website",
    dueDate: "22 Aug 2026",
    progress: 40,
  },
  {
    id: 4,
    task: "API Development",
    project: "E-Commerce Website",
    dueDate: "25 Aug 2026",
    progress: 30,
  },
];

export const recentInvoices = [
  {
    id: 1,
    invoiceNo: "INV-2026-0012",
    date: "01 Aug 2026",
    amount: "₹45,000",
    status: "Paid",
  },
  {
    id: 2,
    invoiceNo: "INV-2026-0011",
    date: "01 Jul 2026",
    amount: "₹25,000",
    status: "Paid",
  },
  {
    id: 3,
    invoiceNo: "INV-2026-0010",
    date: "01 Jun 2026",
    amount: "₹25,000",
    status: "Paid",
  },
  {
    id: 4,
    invoiceNo: "INV-2026-0009",
    date: "01 May 2026",
    amount: "₹25,000",
    status: "Pending",
  },
];

export const accountManager = {
  name: "Rahul Sharma",
  role: "Project Manager",
  email: "rahul.sharma@wisdomquantums.com",
  phone: "+91 9113134541",
  avatar: "RS",
};

export const myServices = [
  {
    id: 1,
    name: "Website Development",
    status: "Active",
    renewal: "05 Sep 2026",
    icon: "web",
  },
  {
    id: 2,
    name: "Web Hosting",
    status: "Active",
    renewal: "05 Sep 2026",
    icon: "hosting",
  },
  {
    id: 3,
    name: "Domain (abcstore.com)",
    status: "Active",
    renewal: "15 Aug 2027",
    icon: "domain",
  },
  {
    id: 4,
    name: "Website Maintenance",
    status: "Due Soon",
    renewal: "05 Sep 2026",
    icon: "maintenance",
  },
];

export const announcements = [
  {
    id: 1,
    title: "Scheduled Maintenance",
    desc: "Our system will be under maintenance on 15 Aug 2026 from 12:00 AM to 02:00 AM.",
    type: "warning",
  },
];
