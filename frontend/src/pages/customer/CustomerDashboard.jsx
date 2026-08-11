import {
  customerStats,
  projectProgressData,
  projectTimeline,
  tasksInProgress,
  recentInvoices,
  accountManager,
  myServices,
  announcements,
} from "../../data/customerData";
import "./CustomerDashboard.css";

// ── Stat icons ────────────────────────────────────────────────────────────────
function StatIcon({ name, color }) {
  const icons = {
    projects: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={22} height={22}>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <line x1="12" y1="12" x2="12" y2="16" /><line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
    completed: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={22} height={22}>
        <polyline points="9 11 12 14 22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
    services: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={22} height={22}>
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    invoices: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={22} height={22}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  };
  return <span style={{ color }} className="cust-stat-icon-svg">{icons[name] || icons.projects}</span>;
}

// ── Progress Ring SVG ─────────────────────────────────────────────────────────
function ProgressRing({ percent }) {
  const r = 68;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;
  return (
    <div className="progress-ring-wrap">
      <svg width={168} height={168} viewBox="0 0 168 168">
        <circle cx={84} cy={84} r={r} fill="none" stroke="#e5e7eb" strokeWidth={14} />
        <circle
          cx={84} cy={84} r={r} fill="none"
          stroke="#2563eb" strokeWidth={14}
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transform: "rotate(-90deg)", transformOrigin: "84px 84px", transition: "stroke-dashoffset 0.6s ease" }}
        />
        <text x={84} y={78} textAnchor="middle" fontSize="26" fontWeight="800" fill="#111827">{percent}%</text>
        <text x={84} y={98} textAnchor="middle" fontSize="10" fill="#6b7280">Overall Progress</text>
      </svg>
    </div>
  );
}

// ── Timeline Phase Icon ───────────────────────────────────────────────────────
function PhaseIcon({ type, status }) {
  const isCompleted = status === "Completed";
  const isInProgress = status === "In Progress";

  const icons = {
    check: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} width={16} height={16}>
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
    frontend: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16}>
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    backend: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16}>
        <path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0-1.414 2H5.414L4 16m16 0H4" />
      </svg>
    ),
    testing: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16}>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
    deployment: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16}>
        <polyline points="16 3 21 3 21 8" /><line x1="4" y1="20" x2="21" y2="3" />
        <polyline points="21 16 21 21 16 21" /><line x1="15" y1="15" x2="21" y2="21" />
      </svg>
    ),
  };

  const bg = isCompleted ? "#16a34a" : isInProgress ? "#2563eb" : "#e5e7eb";
  const color = isCompleted || isInProgress ? "#fff" : "#9ca3af";

  return (
    <div className="phase-icon-circle" style={{ background: bg, color }}>
      {isCompleted ? icons.check : icons[type] || icons.check}
    </div>
  );
}

// ── Service Icon ──────────────────────────────────────────────────────────────
function ServiceIcon({ type }) {
  const icons = {
    web: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={16} height={16}>
        <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" />
      </svg>
    ),
    hosting: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={16} height={16}>
        <rect x="2" y="3" width="20" height="4" rx="1" /><rect x="2" y="10" width="20" height="4" rx="1" />
        <rect x="2" y="17" width="20" height="4" rx="1" />
      </svg>
    ),
    domain: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={16} height={16}>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    maintenance: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={16} height={16}>
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  };
  return icons[type] || icons.web;
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function CustomerDashboard() {
  return (
    <div className="cust-dash">
      {/* ── Header ── */}
      <div className="cust-dash-header">
        <div>
          <h2 className="cust-welcome">Welcome back, ABC Pvt. Ltd. 👋</h2>
          <p className="cust-welcome-sub">Here's the overview of your projects and services.</p>
        </div>
      </div>

      {/* ── Body: left main + right sidebar ── */}
      <div className="cust-body">
        {/* ══ LEFT / MAIN ══ */}
        <div className="cust-left">

          {/* Stats Row */}
          <div className="cust-stats-row">
            {customerStats.map((s) => (
              <div key={s.id} className="cust-stat-card">
                <div className="cust-stat-top">
                  <div className="cust-stat-icon" style={{ background: s.color }}>
                    <StatIcon name={s.icon} color={s.iconColor} />
                  </div>
                  <div className="cust-stat-texts">
                    <p className="cust-stat-label">{s.label}</p>
                    <p className="cust-stat-value">{s.value}</p>
                  </div>
                  {s.id === "pendingInvoices" && (
                    <button className="cust-stat-dots" aria-label="More">•••</button>
                  )}
                </div>
                <a href="#" className="cust-stat-link">{s.link}</a>
              </div>
            ))}
          </div>

          {/* Project Progress Overview */}
          <div className="cust-card">
            <div className="cust-card-header">
              <h3 className="cust-card-title">Project Progress Overview</h3>
              <a href="#" className="cust-card-link">View all projects →</a>
            </div>
            <div className="project-progress-body">
              <ProgressRing percent={projectProgressData.overallProgress} />
              <div className="project-progress-info">
                <div className="pp-title-row">
                  <h4 className="pp-name">{projectProgressData.name}</h4>
                  <span className="pp-status-badge">In Progress</span>
                </div>
                <div className="pp-meta-row">
                  <div className="pp-meta-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={13} height={13} style={{ color: "#6b7280" }}>
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    <div>
                      <p className="pp-meta-label">Start Date</p>
                      <p className="pp-meta-val">{projectProgressData.startDate}</p>
                    </div>
                  </div>
                  <div className="pp-meta-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={13} height={13} style={{ color: "#6b7280" }}>
                      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                    </svg>
                    <div>
                      <p className="pp-meta-label">Expected Completion</p>
                      <p className="pp-meta-val">{projectProgressData.expectedCompletion}</p>
                    </div>
                  </div>
                  <div className="pp-meta-item">
                    <div className="pp-manager-avatar">{projectProgressData.managerAvatar}</div>
                    <div>
                      <p className="pp-meta-label">Project Manager</p>
                      <p className="pp-meta-val">{projectProgressData.manager}</p>
                    </div>
                  </div>
                </div>
                <div className="pp-bar-wrap">
                  <div className="pp-bar-bg">
                    <div className="pp-bar-fill" style={{ width: `${projectProgressData.overallProgress}%` }} />
                  </div>
                  <span className="pp-bar-pct">{projectProgressData.overallProgress}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Project Timeline */}
          <div className="cust-card">
            <div className="cust-card-header">
              <h3 className="cust-card-title">Project Timeline</h3>
              <a href="#" className="cust-card-link">View full timeline →</a>
            </div>
            <div className="timeline-wrap">
              {projectTimeline.map((phase, i) => (
                <div key={phase.id} className="timeline-item">
                  {i < projectTimeline.length - 1 && (
                    <div className={`timeline-connector ${phase.status === "Completed" ? "timeline-connector--done" : phase.status === "In Progress" ? "timeline-connector--progress" : ""}`} />
                  )}
                  <PhaseIcon type={phase.icon} status={phase.status} />
                  <div className="timeline-info">
                    <p className="timeline-phase">{phase.phase}</p>
                    <p className="timeline-dates">{phase.dates}</p>
                    <span className={`timeline-status timeline-status--${phase.status === "Completed" ? "done" : phase.status === "In Progress" ? "progress" : "pending"}`}>
                      {phase.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tasks + Invoices row */}
          <div className="cust-row-2col">
            {/* Tasks In Progress */}
            <div className="cust-card">
              <div className="cust-card-header">
                <h3 className="cust-card-title">Tasks In Progress</h3>
                <a href="#" className="cust-card-link">View all tasks →</a>
              </div>
              <table className="cust-table">
                <thead>
                  <tr>
                    <th>Task</th>
                    <th>Project</th>
                    <th>Due Date</th>
                    <th>Progress</th>
                  </tr>
                </thead>
                <tbody>
                  {tasksInProgress.map((t) => (
                    <tr key={t.id}>
                      <td className="ctd-task">{t.task}</td>
                      <td className="ctd-project">{t.project}</td>
                      <td className="ctd-date">{t.dueDate}</td>
                      <td className="ctd-progress">
                        <div className="cust-prog-wrap">
                          <div className="cust-prog-bg">
                            <div className="cust-prog-fill" style={{ width: `${t.progress}%` }} />
                          </div>
                          <span className="cust-prog-pct">{t.progress}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Recent Invoices */}
            <div className="cust-card">
              <div className="cust-card-header">
                <h3 className="cust-card-title">Recent Invoices</h3>
                <a href="#" className="cust-card-link">View all invoices →</a>
              </div>
              <table className="cust-table">
                <thead>
                  <tr>
                    <th>Invoice #</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentInvoices.map((inv) => (
                    <tr key={inv.id}>
                      <td className="ctd-inv">{inv.invoiceNo}</td>
                      <td className="ctd-date">{inv.date}</td>
                      <td className="ctd-amt">{inv.amount}</td>
                      <td>
                        <span className={`inv-badge inv-badge--${inv.status === "Paid" ? "paid" : "pending"}`}>
                          {inv.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ══ RIGHT SIDEBAR ══ */}
        <div className="cust-right">

          {/* Account Manager */}
          <div className="cust-card">
            <div className="cust-card-header">
              <h3 className="cust-card-title">Account Manager</h3>
              <button className="cust-dots-btn" aria-label="More">•••</button>
            </div>
            <div className="am-body">
              <div className="am-avatar">{accountManager.avatar}</div>
              <div className="am-info">
                <p className="am-name">{accountManager.name}</p>
                <p className="am-role">{accountManager.role}</p>
              </div>
            </div>
            <div className="am-contacts">
              <div className="am-contact-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={13} height={13} style={{ color: "#9ca3af" }}>
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>{accountManager.email}</span>
              </div>
              <div className="am-contact-row">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={13} height={13} style={{ color: "#9ca3af" }}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.37 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 3.18 2 2 0 0 1 4.11 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{accountManager.phone}</span>
              </div>
            </div>
            <button className="am-msg-btn">Send Message</button>
          </div>

          {/* Quick Actions */}
          <div className="cust-card">
            <h3 className="cust-card-title" style={{ marginBottom: 12 }}>Quick Actions</h3>
            <div className="qa-grid">
              <button className="qa-btn">
                <span className="qa-icon qa-icon--blue">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={16} height={16}>
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </span>
                <span>Request Support</span>
              </button>
              <button className="qa-btn">
                <span className="qa-icon qa-icon--green">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={16} height={16}>
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                </span>
                <span>Download Invoice</span>
              </button>
              <button className="qa-btn">
                <span className="qa-icon qa-icon--purple">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={16} height={16}>
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                </span>
                <span>View Documents</span>
              </button>
              <button className="qa-btn">
                <span className="qa-icon qa-icon--teal">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={16} height={16}>
                    <rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" />
                  </svg>
                </span>
                <span>Make Payment</span>
              </button>
            </div>
          </div>

          {/* My Services */}
          <div className="cust-card">
            <div className="cust-card-header">
              <h3 className="cust-card-title">My Services</h3>
              <a href="#" className="cust-card-link">View all →</a>
            </div>
            <div className="services-list">
              {myServices.map((svc) => (
                <div key={svc.id} className="svc-item">
                  <div className="svc-icon">
                    <ServiceIcon type={svc.icon} />
                  </div>
                  <div className="svc-info">
                    <p className="svc-name">{svc.name}</p>
                  </div>
                  <span className={`svc-badge svc-badge--${svc.status === "Active" ? "active" : "soon"}`}>
                    {svc.status}
                  </span>
                  <div className="svc-renewal">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={11} height={11} style={{ color: "#9ca3af" }}>
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    <span>{svc.renewal}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Announcements */}
          <div className="cust-card">
            <div className="cust-card-header">
              <h3 className="cust-card-title">Announcements</h3>
              <a href="#" className="cust-card-link">View all →</a>
            </div>
            <div className="announce-list">
              {announcements.map((ann) => (
                <div key={ann.id} className="announce-item">
                  <div className="announce-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={16} height={16}>
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                  </div>
                  <div className="announce-text">
                    <p className="announce-title">{ann.title}</p>
                    <p className="announce-desc">{ann.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <footer className="cust-footer">
        <div className="cust-footer-left">
          <img src="/logo.png" alt="Logo" width={18} height={18} style={{ objectFit: "contain" }} />
          <span>WisdomQuantums Solution Pvt. Ltd.</span>
        </div>
        <span className="cust-footer-copy">© 2026 All rights reserved.</span>
        <div className="cust-footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Help Center</a>
        </div>
      </footer>
    </div>
  );
}
