// ── Leads Page Mock Data ──────────────────────────────────────────────────────

export const leadsStats = [
  { id: "total",     label: "Total Leads",      value: 248, change: "+12.5% this week", positive: true,  color: "#fee2e2", iconColor: "#e53e3e", icon: "total"     },
  { id: "new",       label: "New Leads",         value: 69,  change: "+8.4% this week",  positive: true,  color: "#dbeafe", iconColor: "#2563eb", icon: "new"       },
  { id: "followup",  label: "Follow-ups Due",    value: 18,  change: "+5.3% this week",  positive: true,  color: "#fef3c7", iconColor: "#d97706", icon: "followup"  },
  { id: "converted", label: "Converted Leads",   value: 45,  change: "+10.6% this week", positive: true,  color: "#dcfce7", iconColor: "#16a34a", icon: "converted" },
  { id: "lost",      label: "Lost Leads",        value: 32,  change: "-3.2% this week",  positive: false, color: "#f3f4f6", iconColor: "#6b7280", icon: "lost"      },
];

export const leadsTable = [
  { id: 1,  name: "Rahul Verma",      company: "ABC Corp",           email: "rahul.verma@abccorp.com",         mobile: "+91 9876543210", source: "Website",     status: "New",           assignedTo: "Rahul Sharma",  assignedAvatar: "RS", nextFollowup: "12 Aug 2026\n10:30 AM" },
  { id: 2,  name: "Priya Mehta",      company: "DigiGrowth Pvt. Ltd.", email: "priya.mehta@digigrowth.com",    mobile: "+91 8765432109", source: "Referral",    status: "Contacted",     assignedTo: "Priya Mehta",   assignedAvatar: "PM", nextFollowup: "11 Aug 2026\n02:00 PM" },
  { id: 3,  name: "Amit Patel",       company: "TechWave Solutions",  email: "amit.patel@techwave.com",         mobile: "+91 9123456780", source: "Google Ads",  status: "Qualified",     assignedTo: "Amit Patel",    assignedAvatar: "AP", nextFollowup: "13 Aug 2026\n11:00 AM" },
  { id: 4,  name: "Neha Singh",       company: "Creative Minds",     email: "neha.singh@creativeminds.com",    mobile: "+91 9048578123", source: "LinkedIn",    status: "Proposal Sent", assignedTo: "Neha Singh",    assignedAvatar: "NS", nextFollowup: "14 Aug 2026\n04:00 PM" },
  { id: 5,  name: "Vikram Joshi",     company: "FutureSoft Tech",    email: "vikram.joshi@futuresoft.com",     mobile: "+91 9988776655", source: "Website",     status: "Negotiation",   assignedTo: "Rahul Sharma",  assignedAvatar: "RS", nextFollowup: "16 Aug 2026\n03:30 PM" },
  { id: 6,  name: "Sneha Kapoor",     company: "Elegant Retail",     email: "sneha.kapoor@elegant.com",        mobile: "+91 9030909090", source: "Referral",    status: "Qualified",     assignedTo: "Priya Mehta",   assignedAvatar: "PM", nextFollowup: "12 Aug 2026\n12:00 PM" },
  { id: 7,  name: "Ramesh Kumar",     company: "RK Industries",      email: "ramesh.kumar@rk4ind.com",         mobile: "+91 8888888588", source: "Cold Call",   status: "Contacted",     assignedTo: "Amit Patel",    assignedAvatar: "AP", nextFollowup: "10 Aug 2026\n11:00 AM" },
  { id: 8,  name: "Anjali Deshmukh",  company: "AD Enterprises",     email: "anjali.d@adenterprises.com",      mobile: "+91 7777777777", source: "Social Media", status: "New",          assignedTo: "Neha Singh",    assignedAvatar: "NS", nextFollowup: "09 Aug 2026\n06:00 PM" },
  { id: 9,  name: "Sourabh Jain",     company: "Jain Traders",       email: "sourabh.jain@jaintraders.com",    mobile: "+91 6666666666", source: "Website",     status: "Proposal Sent", assignedTo: "Rahul Sharma",  assignedAvatar: "RS", nextFollowup: "15 Aug 2026\n10:00 AM" },
  { id: 10, name: "Pooja Nair",       company: "Star Marketing",     email: "pooja.nair@starmarketing.com",    mobile: "+91 5555555555", source: "Google Ads",  status: "Negotiation",   assignedTo: "Priya Mehta",   assignedAvatar: "PM", nextFollowup: "17 Aug 2026\n02:00 PM" },
  { id: 11, name: "Karan Malhotra",   company: "KM Solutions",       email: "karan.m@kmsolutions.com",         mobile: "+91 4444444444", source: "LinkedIn",    status: "Qualified",     assignedTo: "Amit Patel",    assignedAvatar: "AP", nextFollowup: "13 Aug 2026\n01:00 PM" },
  { id: 12, name: "Deepika Rao",      company: "Rao & Co.",          email: "deepika.rao@raoco.com",           mobile: "+91 3333333333", source: "Referral",    status: "Contacted",     assignedTo: "Neha Singh",    assignedAvatar: "NS", nextFollowup: "10 Aug 2026\n03:15 PM" },
  { id: 13, name: "Mohit Bansal",     company: "MB Finance",         email: "mohit.bansal@mbfinance.com",      mobile: "+91 2222222222", source: "Cold Call",   status: "Lost",          assignedTo: "Rahul Sharma",  assignedAvatar: "RS", nextFollowup: "—"                      },
  { id: 14, name: "Divya Sharma",     company: "DS Consultancy",     email: "divya.sharma@dsconsult.com",      mobile: "+91 1111111111", source: "Website",     status: "New",           assignedTo: "Priya Mehta",   assignedAvatar: "PM", nextFollowup: "09 Aug 2026\n10:30 AM" },
  { id: 15, name: "Harsh Gupta",      company: "HG Technologies",    email: "harsh.gupta@hgtech.com",          mobile: "+91 1234567890", source: "Social Media", status: "Proposal Sent", assignedTo: "Amit Patel",   assignedAvatar: "AP", nextFollowup: "14 Aug 2026\n11:00 AM" },
];

export const STATUS_COLORS = {
  "New":           { bg: "#fee2e2", text: "#e53e3e" },
  "Contacted":     { bg: "#dbeafe", text: "#2563eb" },
  "Qualified":     { bg: "#dcfce7", text: "#16a34a" },
  "Proposal Sent": { bg: "#ede9fe", text: "#7c3aed" },
  "Negotiation":   { bg: "#fef3c7", text: "#d97706" },
  "Won":           { bg: "#d1fae5", text: "#065f46" },
  "Lost":          { bg: "#f3f4f6", text: "#6b7280" },
};

export const TABS = [
  { key: "all",          label: "All Leads",     count: 248 },
  { key: "new",          label: "New",           count: 69  },
  { key: "contacted",    label: "Contacted",     count: 59  },
  { key: "qualified",    label: "Qualified",     count: 50  },
  { key: "proposalSent", label: "Proposal Sent", count: 45  },
  { key: "negotiation",  label: "Negotiation",   count: 25  },
  { key: "won",          label: "Won",           count: 45  },
  { key: "lost",         label: "Lost",          count: 32  },
];

export const leadsBySource = [
  { label: "Website",      percent: 35, count: 87,  color: "#e53e3e" },
  { label: "Referral",     percent: 25, count: 62,  color: "#2563eb" },
  { label: "Google Ads",   percent: 20, count: 50,  color: "#16a34a" },
  { label: "LinkedIn",     percent: 12, count: 30,  color: "#7c3aed" },
  { label: "Social Media", percent: 5,  count: 12,  color: "#d97706" },
  { label: "Cold Call",    percent: 3,  count: 7,   color: "#6b7280" },
];

export const leadsByStatus = [
  { label: "New",           percent: 20, count: 50,  color: "#e53e3e" },
  { label: "Contacted",     percent: 24, count: 59,  color: "#2563eb" },
  { label: "Qualified",     percent: 20, count: 50,  color: "#16a34a" },
  { label: "Proposal Sent", percent: 18, count: 45,  color: "#7c3aed" },
  { label: "Negotiation",   percent: 10, count: 25,  color: "#d97706" },
  { label: "Lost",          percent: 13, count: 32,  color: "#6b7280" },
];

export const followupsOverview = {
  overdue:         { count: 8,  color: "#e53e3e" },
  dueToday:        { count: 5,  color: "#d97706" },
  dueThisWeek:     { count: 18, color: "#2563eb" },
  noFollowup:      { count: 42, color: "#6b7280" },
  total:           73,
};

export const recentLeadActivities = [
  { id: 1, text: 'New lead "ABC Corp" added',                              by: "By Rahul Sharma",  time: "10 mins ago", avatar: "RS", bg: "#fee2e2", col: "#e53e3e" },
  { id: 2, text: 'Lead "DigiGrowth Pvt. Ltd." status changed to Qualified', by: "By Priya Mehta",   time: "30 mins ago", avatar: "PM", bg: "#dbeafe", col: "#2563eb" },
  { id: 3, text: 'Follow-up done with "TechWave Solutions"',               by: "By Amit Patel",    time: "1 hour ago",  avatar: "AP", bg: "#dcfce7", col: "#16a34a" },
  { id: 4, text: 'Lead "Elegant Retail" status changed to Proposal Sent',  by: "By Neha Singh",    time: "3 hours ago", avatar: "NS", bg: "#ede9fe", col: "#7c3aed" },
  { id: 5, text: 'Lead "MB Finance" marked as Lost',                       by: "By Rahul Sharma",  time: "5 hours ago", avatar: "RS", bg: "#fee2e2", col: "#e53e3e" },
  { id: 6, text: 'New lead "DS Consultancy" added',                        by: "By Priya Mehta",   time: "8 hours ago", avatar: "PM", bg: "#dbeafe", col: "#2563eb" },
];

export const topPerformers = [
  { name: "Rahul Sharma", leads: 38, avatar: "RS", bg: "#fee2e2", col: "#e53e3e" },
  { name: "Priya Mehta",  leads: 32, avatar: "PM", bg: "#dbeafe", col: "#2563eb" },
  { name: "Amit Patel",   leads: 28, avatar: "AP", bg: "#dcfce7", col: "#16a34a" },
  { name: "Neha Singh",   leads: 24, avatar: "NS", bg: "#ede9fe", col: "#7c3aed" },
];

export const footerLeads = {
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
