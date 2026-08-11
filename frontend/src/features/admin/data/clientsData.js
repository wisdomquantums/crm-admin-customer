// ── Clients Page Mock Data ────────────────────────────────────────────────────

export const clientsStats = [
  { id: "total",    label: "Total Clients",    value: 86, change: "8.4% this week",  positive: true,  color: "#fee2e2", iconColor: "#e53e3e", icon: "total"    },
  { id: "active",   label: "Active Clients",   value: 68, change: "10.2% this week", positive: true,  color: "#dcfce7", iconColor: "#16a34a", icon: "active"   },
  { id: "inactive", label: "Inactive Clients", value: 12, change: "3.6% this week",  positive: false, color: "#fef3c7", iconColor: "#d97706", icon: "inactive" },
  { id: "new",      label: "New Clients",      value: 14, change: "16.7% this week", positive: true,  color: "#dbeafe", iconColor: "#2563eb", icon: "new"      },
];

export const clientsTable = [
  { id: 1,  initials: "AC", bg: "#fee2e2", col: "#e53e3e", name: "ABC Corp",            company: "ABC Corp",            email: "info@abccorp.com",          phone: "+91 9876543210", industry: "E-Commerce",    industryColor: "#2563eb", status: "Active",   manager: "Rahul Sharma",  managerAvatar: "RS", joinDate: "20 Jul 2026", projects: 3 },
  { id: 2,  initials: "DG", bg: "#dbeafe", col: "#2563eb", name: "DigiGrowth Pvt. Ltd.", company: "DigiGrowth Pvt. Ltd.", email: "contact@digigrowth.com",    phone: "+91 8765432109", industry: "IT Services",   industryColor: "#7c3aed", status: "Active",   manager: "Priya Mehta",   managerAvatar: "PM", joinDate: "18 Jul 2026", projects: 5 },
  { id: 3,  initials: "TS", bg: "#dcfce7", col: "#16a34a", name: "TechWave Solutions",   company: "TechWave Solutions",   email: "hello@techwave.com",        phone: "+91 9123456780", industry: "Software",      industryColor: "#e53e3e", status: "Active",   manager: "Amit Patel",    managerAvatar: "AP", joinDate: "15 Jul 2026", projects: 4 },
  { id: 4,  initials: "CM", bg: "#ede9fe", col: "#7c3aed", name: "Creative Minds",       company: "Creative Minds",       email: "info@creativeminds.com",    phone: "+91 9345678123", industry: "Design",        industryColor: "#d97706", status: "Active",   manager: "Neha Singh",    managerAvatar: "NS", joinDate: "14 Jul 2026", projects: 2 },
  { id: 5,  initials: "FT", bg: "#fef3c7", col: "#d97706", name: "FutureSoft Tech.",     company: "FutureSoft Tech.",     email: "support@futuresoft.com",    phone: "+91 9988776655", industry: "Technology",    industryColor: "#6b7280", status: "Inactive", manager: "Rahul Sharma",  managerAvatar: "RS", joinDate: "10 Jul 2026", projects: 1 },
  { id: 6,  initials: "ER", bg: "#fee2e2", col: "#e53e3e", name: "Elegant Retail",       company: "Elegant Retail",       email: "hello@elegant.com",         phone: "+91 9090909090", industry: "Retail",        industryColor: "#16a34a", status: "Active",   manager: "Priya Mehta",   managerAvatar: "PM", joinDate: "08 Jul 2026", projects: 3 },
  { id: 7,  initials: "RI", bg: "#f3f4f6", col: "#374151", name: "RK Industries",        company: "RK Industries",        email: "info@rkind.com",            phone: "+91 8888888888", industry: "Manufacturing", industryColor: "#e53e3e", status: "Inactive", manager: "Amit Patel",    managerAvatar: "AP", joinDate: "05 Jul 2026", projects: 1 },
  { id: 8,  initials: "DS", bg: "#dbeafe", col: "#2563eb", name: "DS Consultancy",       company: "DS Consultancy",       email: "contact@dsconsult.com",     phone: "+91 7777777777", industry: "Consulting",    industryColor: "#2563eb", status: "Active",   manager: "Neha Singh",    managerAvatar: "NS", joinDate: "01 Jul 2026", projects: 2 },
  { id: 9,  initials: "SM", bg: "#dcfce7", col: "#16a34a", name: "Star Marketing",       company: "Star Marketing",       email: "hello@starmarketing.com",   phone: "+91 5555555555", industry: "Marketing",     industryColor: "#7c3aed", status: "Active",   manager: "Priya Mehta",   managerAvatar: "PM", joinDate: "28 Jun 2026", projects: 2 },
  { id: 10, initials: "MF", bg: "#ede9fe", col: "#7c3aed", name: "MB Finance",           company: "MB Finance",           email: "info@mbfinance.com",        phone: "+91 2222222222", industry: "Finance",       industryColor: "#6b7280", status: "Inactive", manager: "Rahul Sharma",  managerAvatar: "RS", joinDate: "25 Jun 2026", projects: 1 },
  { id: 11, initials: "HP", bg: "#fef3c7", col: "#d97706", name: "HealthPlus",           company: "HealthPlus",           email: "info@healthplus.com",       phone: "+91 9999999999", industry: "Healthcare",    industryColor: "#16a34a", status: "Active",   manager: "Amit Patel",    managerAvatar: "AP", joinDate: "20 Jun 2026", projects: 2 },
  { id: 12, initials: "EG", bg: "#fee2e2", col: "#e53e3e", name: "EduGrow Solutions",    company: "EduGrow Solutions",    email: "hello@edugrow.com",         phone: "+91 8888777766", industry: "Education",     industryColor: "#d97706", status: "Active",   manager: "Neha Singh",    managerAvatar: "NS", joinDate: "15 Jun 2026", projects: 3 },
];

export const CLIENT_STATUS_COLORS = {
  "Active":   { bg: "#dcfce7", text: "#16a34a" },
  "Inactive": { bg: "#f3f4f6", text: "#6b7280" },
};

export const clientsByIndustry = [
  { label: "E-Commerce",    percent: 22, count: 19, color: "#2563eb" },
  { label: "IT Services",   percent: 18, count: 15, color: "#e53e3e" },
  { label: "Software",      percent: 15, count: 13, color: "#16a34a" },
  { label: "Design",        percent: 12, count: 10, color: "#7c3aed" },
  { label: "Finance",       percent: 10, count:  9, color: "#d97706" },
  { label: "Others",        percent: 23, count: 20, color: "#9ca3af" },
];

export const clientsByStatus = [
  { label: "Active",   percent: 79, count: 68, color: "#16a34a" },
  { label: "Inactive", percent: 14, count: 12, color: "#6b7280" },
  { label: "New",      percent: 16, count: 14, color: "#2563eb" },
];

export const clientProjectsOverview = {
  ongoing:    { count: 24, color: "#2563eb" },
  completed:  { count: 58, color: "#16a34a" },
  onHold:     { count: 6,  color: "#d97706" },
  total:      88,
};

export const recentClientActivities = [
  { id: 1, text: 'New client "ABC Corp" onboarded',                        by: "By Rahul Sharma", time: "10 mins ago", avatar: "RS", bg: "#fee2e2", col: "#e53e3e" },
  { id: 2, text: '"DigiGrowth Pvt. Ltd." project started',                 by: "By Priya Mehta",  time: "1 hour ago",  avatar: "PM", bg: "#dbeafe", col: "#2563eb" },
  { id: 3, text: 'Invoice sent to "TechWave Solutions"',                   by: "By Amit Patel",   time: "3 hours ago", avatar: "AP", bg: "#dcfce7", col: "#16a34a" },
  { id: 4, text: '"Creative Minds" service renewed',                       by: "By Neha Singh",   time: "5 hours ago", avatar: "NS", bg: "#ede9fe", col: "#7c3aed" },
  { id: 5, text: '"FutureSoft Tech." marked as Inactive',                  by: "By Rahul Sharma", time: "8 hours ago", avatar: "RS", bg: "#fee2e2", col: "#e53e3e" },
  { id: 6, text: 'New project assigned to "Elegant Retail"',               by: "By Priya Mehta",  time: "1 day ago",   avatar: "PM", bg: "#dbeafe", col: "#2563eb" },
];

export const topClientManagers = [
  { name: "Rahul Sharma", clients: 24, avatar: "RS", bg: "#fee2e2", col: "#e53e3e" },
  { name: "Priya Mehta",  clients: 22, avatar: "PM", bg: "#dbeafe", col: "#2563eb" },
  { name: "Amit Patel",   clients: 20, avatar: "AP", bg: "#dcfce7", col: "#16a34a" },
  { name: "Neha Singh",   clients: 18, avatar: "NS", bg: "#ede9fe", col: "#7c3aed" },
];

export const footerClients = {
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
