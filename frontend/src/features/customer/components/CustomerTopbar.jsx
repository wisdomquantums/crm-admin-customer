import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../shared/context/AuthContext";
import "./CustomerTopbar.css";

export default function CustomerTopbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="cust-topbar">
      {/* Search */}
      <div className="cust-topbar-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={15} height={15} className="cust-search-icon">
          <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input type="text" placeholder="Search anything..." className="cust-search-input" />
      </div>

      {/* Right */}
      <div className="cust-topbar-right">
        {/* Bell */}
        <button className="cust-icon-btn" aria-label="Notifications">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={17} height={17}>
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span className="cust-badge cust-badge--red">4</span>
        </button>

        {/* Mail */}
        <button className="cust-icon-btn" aria-label="Messages">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={17} height={17}>
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
          <span className="cust-badge cust-badge--blue">3</span>
        </button>

        <span className="cust-topbar-divider" />

        {/* Avatar + dropdown */}
        <div className="cust-avatar-dropdown-wrap">
          <div className="cust-avatar-wrap">
            <div className="cust-avatar">{user?.avatar || "AR"}</div>
            <div className="cust-avatar-info">
              <span className="cust-avatar-name">{user?.name || "ABC Pvt. Ltd."}</span>
            </div>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={13} height={13} style={{ color: "#9ca3af" }}>
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
          <div className="cust-dropdown">
            <button className="cust-dropdown-item" onClick={handleLogout}>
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
