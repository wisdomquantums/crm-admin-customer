// ── Contacts Page Mock Data ───────────────────────────────────────────────────

export const contactsStats = [
  { id: "total",        label: "Total Contacts",  value: 256, change: "12.5% this week", positive: true,  color: "#fee2e2", iconColor: "#e53e3e", icon: "total"        },
  { id: "new",          label: "New Contacts",    value: 32,  change: "15.8% this week", positive: true,  color: "#dbeafe", iconColor: "#2563eb", icon: "new"          },
  { id: "contacted",    label: "Contacted",       value: 142, change: "8.3% this week",  positive: true,  color: "#dcfce7", iconColor: "#16a34a", icon: "contacted"    },
  { id: "notContacted", label: "Not Contacted",   value: 78,  change: "4.2% this week",  positive: false, color: "#fef3c7", iconColor: "#d97706", icon: "notContacted" },
  { id: "converted",    label: "Converted",       value: 64,  change: "10.1% this week", positive: true,  color: "#ede9fe", iconColor: "#7c3aed", icon: "converted"    },
];

export const CONTACT_CATEGORY_COLORS = {
  "Decision Maker": { bg: "#fee2e2", text: "#e53e3e"  },
  "Manager":        { bg: "#dbeafe", text: "#2563eb"  },
  "Technical Lead": { bg: "#dcfce7", text: "#16a34a"  },
  "HR":             { bg: "#ede9fe", text: "#7c3aed"  },
  "CEO":            { bg: "#fef3c7", text: "#d97706"  },
  "Marketing":      { bg: "#fee2e2", text: "#e53e3e"  },
  "Operations":     { bg: "#f3f4f6", text: "#6b7280"  },
  "Finance":        { bg: "#dcfce7", text: "#16a34a"  },
  "Partner":        { bg: "#dbeafe", text: "#2563eb"  },
  "Executive":      { bg: "#ede9fe", text: "#7c3aed"  },
};

export const CONTACT_STATUS_COLORS = {
  "Contacted":     { bg: "#dcfce7", text: "#16a34a" },
  "Not Contacted": { bg: "#fef3c7", text: "#d97706" },
  "Converted":     { bg: "#ede9fe", text: "#7c3aed" },
};

export const contactsTable = [
  {
    id: 1, initials: "RV", bg: "#fee2e2", col: "#e53e3e",
    name: "Rahul Verma",     email: "rahul.verma@abccorp.com",         phone: "+91 9876543210",
    company: "ABC Corp",            category: "Decision Maker", source: "Website",
    status: "Contacted",    assignedTo: "Rahul Sharma",  assignedAvatar: "RS",
    lastContacted: "12 Aug 2026\n10:30 AM",
  },
  {
    id: 2, initials: "PM", bg: "#dbeafe", col: "#2563eb",
    name: "Priya Mehta",     email: "priya.mehta@digigrowth.com",      phone: "+91 8765432109",
    company: "DigiGrowth Pvt. Ltd.", category: "Manager",       source: "Referral",
    status: "Contacted",    assignedTo: "Priya Mehta",   assignedAvatar: "PM",
    lastContacted: "12 Aug 2026\n02:00 PM",
  },
  {
    id: 3, initials: "AP", bg: "#dcfce7", col: "#16a34a",
    name: "Amit Patel",      email: "amit.patel@techwave.com",         phone: "+91 9123456780",
    company: "TechWave Solutions",   category: "Technical Lead",source: "Google Ads",
    status: "Contacted",    assignedTo: "Amit Patel",    assignedAvatar: "AP",
    lastContacted: "13 Aug 2026\n11:00 AM",
  },
  {
    id: 4, initials: "NS", bg: "#ede9fe", col: "#7c3aed",
    name: "Neha Singh",      email: "neha.singh@creativeminds.com",    phone: "+91 9345678123",
    company: "Creative Minds",       category: "HR",             source: "LinkedIn",
    status: "Contacted",    assignedTo: "Neha Singh",    assignedAvatar: "NS",
    lastContacted: "14 Aug 2026\n04:00 PM",
  },
  {
    id: 5, initials: "VJ", bg: "#fef3c7", col: "#d97706",
    name: "Vikram Joshi",    email: "vikram.joshi@futuresoft.com",     phone: "+91 9988776655",
    company: "FutureSoft Tech.",     category: "CEO",            source: "Website",
    status: "Not Contacted",assignedTo: "Rahul Sharma",  assignedAvatar: "RS",
    lastContacted: "—",
  },
  {
    id: 6, initials: "SK", bg: "#fee2e2", col: "#e53e3e",
    name: "Sneha Kapoor",    email: "sneha.kapoor@elegant.com",        phone: "+91 9090909090",
    company: "Elegant Retail",       category: "Marketing",      source: "Referral",
    status: "Contacted",    assignedTo: "Priya Mehta",   assignedAvatar: "PM",
    lastContacted: "12 Aug 2026\n12:30 PM",
  },
  {
    id: 7, initials: "RK", bg: "#f3f4f6", col: "#374151",
    name: "Ramesh Kumar",    email: "ramesh.kumar@rkind.com",          phone: "+91 8888888888",
    company: "RK Industries",        category: "Operations",     source: "Cold Call",
    status: "Not Contacted",assignedTo: "Amit Patel",    assignedAvatar: "AP",
    lastContacted: "—",
  },
  {
    id: 8, initials: "AD", bg: "#dcfce7", col: "#16a34a",
    name: "Anjali Deshmukh", email: "anjali.d@adenterprises.com",      phone: "+91 7777777777",
    company: "AD Enterprises",       category: "Finance",        source: "Social Media",
    status: "Contacted",    assignedTo: "Neha Singh",    assignedAvatar: "NS",
    lastContacted: "09 Aug 2026\n02:00 PM",
  },
  {
    id: 9, initials: "SJ", bg: "#dbeafe", col: "#2563eb",
    name: "Saurabh Jain",    email: "saurabh.jain@jaintraders.com",    phone: "+91 6666666666",
    company: "Jain Traders",         category: "Partner",        source: "Website",
    status: "Not Contacted",assignedTo: "Rahul Sharma",  assignedAvatar: "RS",
    lastContacted: "—",
  },
  {
    id: 10, initials: "PN", bg: "#ede9fe", col: "#7c3aed",
    name: "Pooja Nair",      email: "pooja.nair@starmarketing.com",    phone: "+91 5555555555",
    company: "Star Marketing",       category: "Executive",      source: "Google Ads",
    status: "Contacted",    assignedTo: "Priya Mehta",   assignedAvatar: "PM",
    lastContacted: "17 Aug 2026\n02:00 PM",
  },
  {
    id: 11, initials: "KM", bg: "#fef3c7", col: "#d97706",
    name: "Karan Malhotra",  email: "karan.m@kmsolutions.com",         phone: "+91 4444444444",
    company: "KM Solutions",         category: "Technical Lead", source: "LinkedIn",
    status: "Converted",    assignedTo: "Amit Patel",    assignedAvatar: "AP",
    lastContacted: "13 Aug 2026\n01:00 PM",
  },
  {
    id: 12, initials: "DR", bg: "#fee2e2", col: "#e53e3e",
    name: "Deepika Rao",     email: "deepika.rao@raoco.com",           phone: "+91 3333333333",
    company: "Rao & Co.",            category: "Manager",        source: "Referral",
    status: "Contacted",    assignedTo: "Neha Singh",    assignedAvatar: "NS",
    lastContacted: "10 Aug 2026\n03:15 PM",
  },
  {
    id: 13, initials: "MB", bg: "#dbeafe", col: "#2563eb",
    name: "Mohit Bansal",    email: "mohit.bansal@mbfinance.com",      phone: "+91 2222222222",
    company: "MB Finance",           category: "CEO",            source: "Cold Call",
    status: "Not Contacted",assignedTo: "Rahul Sharma",  assignedAvatar: "RS",
    lastContacted: "—",
  },
  {
    id: 14, initials: "DS", bg: "#dcfce7", col: "#16a34a",
    name: "Divya Sharma",    email: "divya.sharma@dsconsult.com",      phone: "+91 1111111111",
    company: "DS Consultancy",       category: "HR",             source: "Website",
    status: "Contacted",    assignedTo: "Priya Mehta",   assignedAvatar: "PM",
    lastContacted: "09 Aug 2026\n10:30 AM",
  },
  {
    id: 15, initials: "HG", bg: "#ede9fe", col: "#7c3aed",
    name: "Harsh Gupta",     email: "harsh.gupta@hgtech.com",          phone: "+91 1234567890",
    company: "HG Technologies",      category: "Technical Lead", source: "Social Media",
    status: "Converted",    assignedTo: "Amit Patel",    assignedAvatar: "AP",
    lastContacted: "14 Aug 2026\n11:00 AM",
  },
  {
    id: 16, initials: "SS", bg: "#fef3c7", col: "#d97706",
    name: "Sunita Sharma",   email: "sunita.s@sunretail.com",          phone: "+91 9876512345",
    company: "Sun Retail",           category: "Decision Maker", source: "LinkedIn",
    status: "Not Contacted",assignedTo: "Rahul Sharma",  assignedAvatar: "RS",
    lastContacted: "—",
  },
  {
    id: 17, initials: "AK", bg: "#fee2e2", col: "#e53e3e",
    name: "Arjun Kapoor",    email: "arjun.k@alphacorp.com",           phone: "+91 9988112233",
    company: "Alpha Corp",           category: "Executive",      source: "Website",
    status: "Converted",    assignedTo: "Priya Mehta",   assignedAvatar: "PM",
    lastContacted: "16 Aug 2026\n09:00 AM",
  },
  {
    id: 18, initials: "RB", bg: "#dcfce7", col: "#16a34a",
    name: "Ritu Bhatia",     email: "ritu.bhatia@nexgen.com",          phone: "+91 9876500011",
    company: "NexGen Solutions",     category: "Marketing",      source: "Google Ads",
    status: "Contacted",    assignedTo: "Neha Singh",    assignedAvatar: "NS",
    lastContacted: "11 Aug 2026\n03:00 PM",
  },
  {
    id: 19, initials: "VB", bg: "#dbeafe", col: "#2563eb",
    name: "Vivek Banerjee",  email: "vivek.b@vbconsult.com",           phone: "+91 9111122233",
    company: "VB Consulting",        category: "Partner",        source: "Referral",
    status: "Contacted",    assignedTo: "Amit Patel",    assignedAvatar: "AP",
    lastContacted: "15 Aug 2026\n10:45 AM",
  },
  {
    id: 20, initials: "NP", bg: "#ede9fe", col: "#7c3aed",
    name: "Nisha Pillai",    email: "nisha.p@techbridge.com",          phone: "+91 8899776655",
    company: "TechBridge",           category: "Operations",     source: "Cold Call",
    status: "Not Contacted",assignedTo: "Rahul Sharma",  assignedAvatar: "RS",
    lastContacted: "—",
  },
  {
    id: 21, initials: "GS", bg: "#fef3c7", col: "#d97706",
    name: "Gaurav Saxena",   email: "gaurav.s@gscorp.com",             phone: "+91 9765432100",
    company: "GS Corp",              category: "Finance",        source: "Website",
    status: "Contacted",    assignedTo: "Priya Mehta",   assignedAvatar: "PM",
    lastContacted: "08 Aug 2026\n02:30 PM",
  },
  {
    id: 22, initials: "MD", bg: "#fee2e2", col: "#e53e3e",
    name: "Meera Desai",     email: "meera.d@brightpath.com",          phone: "+91 7766554433",
    company: "Bright Path",          category: "HR",             source: "Social Media",
    status: "Converted",    assignedTo: "Neha Singh",    assignedAvatar: "NS",
    lastContacted: "07 Aug 2026\n11:15 AM",
  },
  {
    id: 23, initials: "PG", bg: "#dcfce7", col: "#16a34a",
    name: "Punit Gupta",     email: "punit.g@innovatech.com",          phone: "+91 8877665544",
    company: "InnovaTech",           category: "CEO",            source: "LinkedIn",
    status: "Contacted",    assignedTo: "Amit Patel",    assignedAvatar: "AP",
    lastContacted: "06 Aug 2026\n04:00 PM",
  },
  {
    id: 24, initials: "TN", bg: "#dbeafe", col: "#2563eb",
    name: "Tanvi Nair",      email: "tanvi.n@creativelab.com",         phone: "+91 9900112233",
    company: "Creative Lab",         category: "Marketing",      source: "Referral",
    status: "Not Contacted",assignedTo: "Priya Mehta",   assignedAvatar: "PM",
    lastContacted: "—",
  },
  {
    id: 25, initials: "SP", bg: "#ede9fe", col: "#7c3aed",
    name: "Sandeep Pillai",  email: "sandeep.p@spservices.com",        phone: "+91 9812345670",
    company: "SP Services",          category: "Decision Maker", source: "Website",
    status: "Contacted",    assignedTo: "Rahul Sharma",  assignedAvatar: "RS",
    lastContacted: "05 Aug 2026\n09:30 AM",
  },
  {
    id: 26, initials: "IM", bg: "#fef3c7", col: "#d97706",
    name: "Ishita Mehta",    email: "ishita.m@imgroup.com",            phone: "+91 9988334455",
    company: "IM Group",             category: "Executive",      source: "Google Ads",
    status: "Converted",    assignedTo: "Amit Patel",    assignedAvatar: "AP",
    lastContacted: "04 Aug 2026\n01:00 PM",
  },
];

export const contactsBySource = [
  { label: "Website",      percent: 35, count: 90, color: "#e53e3e" },
  { label: "Referral",     percent: 25, count: 64, color: "#2563eb" },
  { label: "Google Ads",   percent: 20, count: 51, color: "#16a34a" },
  { label: "LinkedIn",     percent: 12, count: 31, color: "#7c3aed" },
  { label: "Social Media", percent: 5,  count: 13, color: "#d97706" },
  { label: "Cold Call",    percent: 3,  count: 7,  color: "#6b7280" },
];

export const contactsByStatus = [
  { label: "Contacted",     percent: 55, count: 142, color: "#16a34a" },
  { label: "Not Contacted", percent: 30, count: 78,  color: "#d97706" },
  { label: "Converted",     percent: 25, count: 64,  color: "#7c3aed" },
];

export const topContactedPersons = [
  { name: "Rahul Sharma", count: 48, avatar: "RS", bg: "#fee2e2", col: "#e53e3e" },
  { name: "Priya Mehta",  count: 42, avatar: "PM", bg: "#dbeafe", col: "#2563eb" },
  { name: "Amit Patel",   count: 36, avatar: "AP", bg: "#dcfce7", col: "#16a34a" },
  { name: "Neha Singh",   count: 28, avatar: "NS", bg: "#ede9fe", col: "#7c3aed" },
  { name: "Vikram Joshi", count: 20, avatar: "VJ", bg: "#fef3c7", col: "#d97706" },
];

export const recentContacts = [
  {
    id: 1,
    initials: "MT", bg: "#fee2e2", col: "#e53e3e",
    title: 'New contact "Manish Tiwari" added',
    email: "manish.tiwari@abccorp.com",
    phone: "+91 9876543130",
    time: "10 mins ago",
  },
  {
    id: 2,
    initials: "KR", bg: "#dbeafe", col: "#2563eb",
    title: 'New contact "Kavya Reddy" added',
    email: "kavya.reddybride@crystalstone.com",
    phone: "+91 9123456781",
    time: "25 mins ago",
  },
  {
    id: 3,
    initials: "DM", bg: "#dcfce7", col: "#16a34a",
    title: 'New contact "Deepak Malhotra" added',
    email: "deepak.malhotra@malhotragroup.com",
    phone: "+91 9988776658",
    time: "1 hour ago",
  },
  {
    id: 4,
    initials: "NA", bg: "#ede9fe", col: "#7c3aed",
    title: 'New contact "Neha Agarwal" added',
    email: "neha.agarwal@agawalenterprises.com",
    phone: "+91 7700564433",
    time: "2 hours ago",
  },
  {
    id: 5,
    initials: "AS", bg: "#fef3c7", col: "#d97706",
    title: 'New contact "Aryan Singh" added',
    email: "aryan.singh@singhgroup.com",
    phone: "+91 8899756655",
    time: "3 hours ago",
  },
];

export const recentActivities = [
  { id: 1, icon: "followup", text: "Follow-up scheduled with Rahul Verma",  by: "By Rahul Sharma", time: "12 Aug 2026", sub: "• 10:30 AM", color: "#2563eb"  },
  { id: 2, icon: "email",    text: "Email sent to Priya Mehta",             by: "By Priya Mehta",  time: "12 Aug 2026", sub: "• 09:15 AM", color: "#16a34a"  },
  { id: 3, icon: "call",     text: "Call made to Amit Patel",               by: "By Amit Patel",   time: "11 Aug 2026", sub: "• 04:30 PM", color: "#e53e3e"  },
  { id: 4, icon: "note",     text: "Note added to Neha Singh",              by: "By Neha Singh",   time: "11 Aug 2026", sub: "• 02:00 PM", color: "#7c3aed"  },
  { id: 5, icon: "meeting",  text: "Meeting scheduled with Vikram Joshi",   by: "By Rahul Sharma", time: "10 Aug 2026", sub: "• 11:00 AM", color: "#d97706"  },
];

export const footerContacts = {
  quickLinks: ["Dashboard", "Leads", "Clients", "Contacts", "Projects", "Reports"],
  services:   ["Web Development", "Web Hosting", "Digital Marketing", "SEO Services", "Maintenance"],
  support:    ["Help Center", "Documentation", "Video Tutorials", "Contact Us", "Privacy Policy"],
  contact: {
    phone1:  "+91 9113134541",
    phone2:  "+91 7820691559",
    email:   "info@wisdomquantums.com",
    address: "1st Floor, Survey No- 68/6/18, Plot No- 04, Near: Dugad School, Ambegaon KH, Pune, Maharashtra – 411046",
  },
};
