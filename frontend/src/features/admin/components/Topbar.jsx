import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../../shared/context/AuthContext";
import "./Topbar.css";

const PAGE_TITLES = {
  "/dashboard":       "Dashboard",
  "/leads":           "Leads",
  "/clients":         "Clients",
  "/contacts":        "Contacts",
  "/followups":       "Follow-ups",
  "/projects":        "Projects",
  "/tasks":           "Tasks",
  "/milestones":      "Milestones",
  "/timesheet":       "Timesheet",
  "/services":        "Services",
  "/client-services": "Client Services",
  "/invoices":        "Invoices",
  "/payments":        "Payments",
  "/messages":        "Messages",
  "/notifications":   "Notifications",
  "/tickets":         "Tickets",
  "/reports":         "Reports & Analytics",
  "/users":           "Users",
  "/roles":           "Roles & Permissions",
  "/settings":        "Settings",
};

export default function Topbar({ onMenuToggle }) {
  const { user, logout } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const pageTitle = PAGE_TITLES[location.pathname] || "Dashboard";

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="topbar">
      {/* Left */}
      <div className="topbar-left">
        <button className="topbar-menu-btn" onClick={onMenuToggle} aria-label="Toggle menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={20} height={20}>
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <h1 className="topbar-title">{pageTitle}</h1>
      </div>

      {/* Center search */}
      <div className="topbar-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={16} height={16} className="search-icon">
          <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input type="text" placeholder="Search anything..." className="search-input" />
      </div>

      {/* Right */}
      <div className="topbar-right">
        {/* Bell */}
        <button className="topbar-icon-btn" aria-label="Notifications">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={18} height={18}>
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span className="topbar-badge topbar-badge--red">12</span>
        </button>

        {/* Mail */}
        <button className="topbar-icon-btn" aria-label="Messages">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={18} height={18}>
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
          <span className="topbar-badge topbar-badge--blue">5</span>
        </button>

        <span className="topbar-divider" />

        {/* Avatar + Logout dropdown */}
        <div className="topbar-avatar-wrap">
          <div className="topbar-avatar">
            <div className="avatar-img">{user?.avatar || "A"}</div>
            <div className="avatar-info">
              <span className="avatar-name">{user?.name || "Admin"}</span>
              <span className="avatar-role">Super Admin</span>
            </div>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={14} height={14} style={{ color: "#9ca3af" }}>
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
          <div className="topbar-dropdown">
            <button className="topbar-dropdown-item" onClick={handleLogout}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
