// ── Follow-ups Page Mock Data ─────────────────────────────────────────────────

export const followupsStats = [
  { id: "total",     label: "Total Follow-ups", value: 184, change: "12.5% this week", positive: true,  color: "#fee2e2", iconColor: "#e53e3e", icon: "total"     },
  { id: "completed", label: "Completed",         value: 96,  change: "15.8% this week", positive: true,  color: "#dcfce7", iconColor: "#16a34a", icon: "completed" },
  { id: "pending",   label: "Pending",           value: 72,  change: "4.3% this week",  positive: false, color: "#fef3c7", iconColor: "#d97706", icon: "pending"   },
  { id: "overdue",   label: "Overdue",           value: 16,  change: "11.2% this week", positive: false, color: "#ede9fe", iconColor: "#7c3aed", icon: "overdue"   },
];

export const FU_TYPE_COLORS = {
  "Call":    { bg: "#dbeafe", text: "#2563eb" },
  "Email":   { bg: "#dcfce7", text: "#16a34a" },
  "Meeting": { bg: "#ede9fe", text: "#7c3aed" },
  "Task":    { bg: "#fef3c7", text: "#d97706" },
};

export const FU_STATUS_COLORS = {
  "Completed": { bg: "#dcfce7", text: "#16a34a" },
  "Pending":   { bg: "#fef3c7", text: "#d97706" },
  "Overdue":   { bg: "#fee2e2", text: "#e53e3e" },
};

export const FU_TABS = [
  { key: "all",       label: "All Follow-ups", count: 184 },
  { key: "pending",   label: "Pending",        count: 72  },
  { key: "completed", label: "Completed",      count: 96  },
  { key: "overdue",   label: "Overdue",        count: 16  },
  { key: "today",     label: "Today",          count: 24  },
  { key: "thisWeek",  label: "This Week",      count: 58  },
  { key: "thisMonth", label: "This Month",     count: 142 },
];

export const followupsTable = [
  { id: 1,  subject: "Discuss proposal for website redesign", relatedTo: "ABC Corp",              relatedSub: "Rahul Verma",     type: "Call",    status: "Completed", dateTime: "12 Aug 2026\n10:30 AM", assignedTo: "Rahul Sharma",  assignedAvatar: "RS", createdOn: "09 Aug 2026\n11:30 AM" },
  { id: 2,  subject: "Send quotation for mobile app",         relatedTo: "DigiGrowth Pvt. Ltd.",  relatedSub: "Priya Mehta",     type: "Email",   status: "Pending",   dateTime: "12 Aug 2026\n02:00 PM", assignedTo: "Priya Mehta",   assignedAvatar: "PM", createdOn: "09 Aug 2026\n10:15 AM" },
  { id: 3,  subject: "Follow up on Google Ads campaign",      relatedTo: "TechWave Solutions",    relatedSub: "Amit Patel",      type: "Call",    status: "Overdue",   dateTime: "11 Aug 2026\n11:00 AM", assignedTo: "Amit Patel",    assignedAvatar: "AP", createdOn: "08 Aug 2026\n04:45 PM" },
  { id: 4,  subject: "Requirement discussion for CRM",        relatedTo: "Creative Minds",        relatedSub: "Neha Singh",      type: "Meeting", status: "Pending",   dateTime: "11 Aug 2026\n04:00 PM", assignedTo: "Neha Singh",    assignedAvatar: "NS", createdOn: "08 Aug 2026\n03:30 PM" },
  { id: 5,  subject: "Share hosting plan details",            relatedTo: "FutureSoft Tech.",      relatedSub: "Vikram Joshi",    type: "Email",   status: "Pending",   dateTime: "13 Aug 2026\n10:30 AM", assignedTo: "Rahul Sharma",  assignedAvatar: "RS", createdOn: "09 Aug 2026\n02:20 PM" },
  { id: 6,  subject: "Check contract status",                 relatedTo: "Elegant Retail",        relatedSub: "Sneha Kapoor",    type: "Call",    status: "Pending",   dateTime: "13 Aug 2026\n12:00 PM", assignedTo: "Priya Mehta",   assignedAvatar: "PM", createdOn: "09 Aug 2026\n01:10 PM" },
  { id: 7,  subject: "Discuss maintenance package",           relatedTo: "RK Industries",         relatedSub: "Ramesh Kumar",    type: "Call",    status: "Overdue",   dateTime: "10 Aug 2026\n03:00 PM", assignedTo: "Amit Patel",    assignedAvatar: "AP", createdOn: "07 Aug 2026\n05:00 PM" },
  { id: 8,  subject: "Send invoice and payment link",         relatedTo: "AD Enterprises",        relatedSub: "Anjali Deshmukh", type: "Email",   status: "Completed", dateTime: "10 Aug 2026\n03:00 PM", assignedTo: "Neha Singh",    assignedAvatar: "NS", createdOn: "07 Aug 2026\n02:40 PM" },
  { id: 9,  subject: "Quarterly review meeting",              relatedTo: "Jain Traders",          relatedSub: "Saurabh Jain",    type: "Meeting", status: "Pending",   dateTime: "13 Aug 2026\n11:30 AM", assignedTo: "Rahul Sharma",  assignedAvatar: "RS", createdOn: "09 Aug 2026\n03:10 PM" },
  { id: 10, subject: "SEO audit discussion",                  relatedTo: "Star Marketing",        relatedSub: "Pooja Nair",      type: "Call",    status: "Pending",   dateTime: "14 Aug 2026\n02:00 PM", assignedTo: "Priya Mehta",   assignedAvatar: "PM", createdOn: "09 Aug 2026\n03:55 PM" },
  { id: 11, subject: "Demo of new dashboard features",        relatedTo: "KM Solutions",          relatedSub: "Karan Malhotra",  type: "Meeting", status: "Completed", dateTime: "09 Aug 2026\n10:00 AM", assignedTo: "Amit Patel",    assignedAvatar: "AP", createdOn: "06 Aug 2026\n11:00 AM" },
  { id: 12, subject: "Follow up on design approval",          relatedTo: "Rao & Co.",             relatedSub: "Deepika Rao",     type: "Email",   status: "Completed", dateTime: "08 Aug 2026\n01:00 PM", assignedTo: "Neha Singh",    assignedAvatar: "NS", createdOn: "05 Aug 2026\n10:30 AM" },
  { id: 13, subject: "Pricing negotiation call",              relatedTo: "MB Finance",            relatedSub: "Mohit Bansal",    type: "Call",    status: "Overdue",   dateTime: "07 Aug 2026\n04:00 PM", assignedTo: "Rahul Sharma",  assignedAvatar: "RS", createdOn: "04 Aug 2026\n09:45 AM" },
  { id: 14, subject: "Send revised proposal",                 relatedTo: "DS Consultancy",        relatedSub: "Divya Sharma",    type: "Email",   status: "Pending",   dateTime: "15 Aug 2026\n11:00 AM", assignedTo: "Priya Mehta",   assignedAvatar: "PM", createdOn: "09 Aug 2026\n04:20 PM" },
  { id: 15, subject: "Technical requirement walkthrough",     relatedTo: "HG Technologies",       relatedSub: "Harsh Gupta",     type: "Meeting", status: "Completed", dateTime: "11 Aug 2026\n03:00 PM", assignedTo: "Amit Patel",    assignedAvatar: "AP", createdOn: "08 Aug 2026\n12:00 PM" },
  { id: 16, subject: "Contract renewal follow-up",            relatedTo: "HealthPlus",            relatedSub: "Arjun Sharma",    type: "Call",    status: "Pending",   dateTime: "16 Aug 2026\n10:00 AM", assignedTo: "Neha Singh",    assignedAvatar: "NS", createdOn: "10 Aug 2026\n09:00 AM" },
  { id: 17, subject: "Onboarding call with new team",         relatedTo: "EduGrow Solutions",     relatedSub: "Meera Desai",     type: "Meeting", status: "Pending",   dateTime: "17 Aug 2026\n02:00 PM", assignedTo: "Rahul Sharma",  assignedAvatar: "RS", createdOn: "10 Aug 2026\n11:30 AM" },
  { id: 18, subject: "Send updated pricing sheet",            relatedTo: "Alpha Corp",            relatedSub: "Arjun Kapoor",    type: "Email",   status: "Completed", dateTime: "08 Aug 2026\n09:30 AM", assignedTo: "Priya Mehta",   assignedAvatar: "PM", createdOn: "07 Aug 2026\n08:00 AM" },
  { id: 19, subject: "Website bug discussion call",           relatedTo: "NexGen Solutions",      relatedSub: "Ritu Bhatia",     type: "Call",    status: "Overdue",   dateTime: "06 Aug 2026\n11:00 AM", assignedTo: "Amit Patel",    assignedAvatar: "AP", createdOn: "04 Aug 2026\n03:00 PM" },
];

export const followupsByStatus = [
  { label: "Completed", percent: 52.2, count: 96,  color: "#16a34a" },
  { label: "Pending",   percent: 39.1, count: 72,  color: "#d97706" },
  { label: "Overdue",   percent: 8.7,  count: 16,  color: "#e53e3e" },
];

export const followupsByType = [
  { label: "Call",    percent: 40.4, count: 76, color: "#2563eb" },
  { label: "Email",   percent: 30.6, count: 56, color: "#16a34a" },
  { label: "Meeting", percent: 18.5, count: 34, color: "#7c3aed" },
  { label: "Task",    percent: 9.7,  count: 18, color: "#d97706" },
];

export const followupsByAssignee = [
  { name: "Rahul Sharma", count: 48, percent: 26.1, avatar: "RS", bg: "#fee2e2", col: "#e53e3e", barColor: "#e53e3e" },
  { name: "Priya Mehta",  count: 42, percent: 22.8, avatar: "PM", bg: "#dbeafe", col: "#2563eb", barColor: "#2563eb" },
  { name: "Amit Patel",   count: 36, percent: 19.6, avatar: "AP", bg: "#dcfce7", col: "#16a34a", barColor: "#16a34a" },
  { name: "Neha Singh",   count: 28, percent: 15.2, avatar: "NS", bg: "#ede9fe", col: "#7c3aed", barColor: "#7c3aed" },
  { name: "Vikram Joshi", count: 20, percent: 10.9, avatar: "VJ", bg: "#fef3c7", col: "#d97706", barColor: "#d97706" },
  { name: "Others",       count: 10, percent: 5.4,  avatar: "OT", bg: "#f3f4f6", col: "#6b7280", barColor: "#9ca3af" },
];

export const upcomingFollowups = [
  { id: 1, icon: "call",    iconColor: "#2563eb", iconBg: "#dbeafe", subject: "Discuss proposal for website redesign", company: "ABC Corp • Rahul Verma",    date: "12 Aug 2026", time: "10:30 AM" },
  { id: 2, icon: "email",   iconColor: "#16a34a", iconBg: "#dcfce7", subject: "Send quotation for mobile app",         company: "DigiGrowth Pvt. Ltd. • Priya Mehta", date: "12 Aug 2026", time: "02:00 PM" },
  { id: 3, icon: "call",    iconColor: "#2563eb", iconBg: "#dbeafe", subject: "Share hosting plan details",            company: "FutureSoft Tech. • Vikram Joshi",    date: "13 Aug 2026", time: "10:30 AM" },
  { id: 4, icon: "meeting", iconColor: "#7c3aed", iconBg: "#ede9fe", subject: "Quarterly review meeting",              company: "Jain Traders • Saurabh Jain",        date: "13 Aug 2026", time: "11:30 AM" },
  { id: 5, icon: "call",    iconColor: "#2563eb", iconBg: "#dbeafe", subject: "SEO audit discussion",                  company: "Star Marketing • Pooja Nair",        date: "14 Aug 2026", time: "02:00 PM" },
];

export const overdueFollowups = [
  { id: 1, icon: "call",  iconColor: "#e53e3e", iconBg: "#fee2e2", subject: "Follow up on Google Ads campaign",   company: "TechWave Solutions • Amit Patel",   date: "11 Aug 2026", time: "11:00 AM" },
  { id: 2, icon: "call",  iconColor: "#e53e3e", iconBg: "#fee2e2", subject: "Discuss maintenance package",        company: "RK Industries • Ramesh Kumar",       date: "10 Aug 2026", time: "03:00 PM" },
  { id: 3, icon: "call",  iconColor: "#e53e3e", iconBg: "#fee2e2", subject: "Pricing negotiation call",           company: "MB Finance • Mohit Bansal",          date: "09 Aug 2026", time: "02:00 PM" },
  { id: 4, icon: "email", iconColor: "#e53e3e", iconBg: "#fee2e2", subject: "Contract renewal discussion",        company: "DS Consultancy • Divya Sharma",      date: "08 Aug 2026", time: "04:00 PM" },
  { id: 5, icon: "call",  iconColor: "#e53e3e", iconBg: "#fee2e2", subject: "Project update follow-up",           company: "KM Solutions • Karan Malhotra",      date: "08 Aug 2026", time: "09:00 AM" },
];

export const followupInsights = [
  { label: "Best Follow-up Time",         value: "11:00 AM - 01:00 PM", icon: "clock"   },
  { label: "Average Response Time",       value: "2h 45m",              icon: "response" },
  { label: "Follow-up Conversion Rate",   value: "34.8%",               icon: "rate"    },
  { label: "Total Responses",             value: "128",                 icon: "check"   },
  { label: "No Response",                 value: "56",                  icon: "cross"   },
];

export const footerFollowups = {
  quickLinks: ["Dashboard", "Leads", "Clients", "Contacts", "Follow-ups", "Projects", "Reports"],
  services:   ["Web Development", "Web Hosting", "Digital Marketing", "SEO Services", "Maintenance"],
  support:    ["Help Center", "Documentation", "Video Tutorials", "Contact Us", "Privacy Policy"],
  contact: {
    phone1:  "+91 9113134541",
    phone2:  "+91 7820691559",
    email:   "info@wisdomquantums.com",
    address: "1st Floor, Survey No- 66/6/16, Plot No- 04, Near: Dugad School, Ambegaon KH, Pune, Maharashtra – 411046",
  },
};
