import { useState } from "react";
import {
  statsCards,
  leadsOverview,
  projectProgress,
  tasksOverview,
  recentActivities,
  upcomingFollowups,
  topActiveProjects,
  revenueOverview,
  sourceOfLeads,
  footerLinks,
} from "../data/dashboardData";
import "./Dashboard.css";

// ── Stat Card ────────────────────────────────────────────────────────────────
function StatIcon({ name, color }) {
  const icons = {
    leads: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={22} height={22}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    clients: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={22} height={22}>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    projects: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={22} height={22}>
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <line x1="12" y1="12" x2="12" y2="16" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
    revenue: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={22} height={22}>
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    invoices: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={22} height={22}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  };
  return (
    <span style={{ color }} className="stat-icon-svg">
      {icons[name] || icons.leads}
    </span>
  );
}

// ── Donut Chart (SVG) ─────────────────────────────────────────────────────────
function DonutChart({ segments, total, label }) {
  const size = 160;
  const cx = size / 2;
  const cy = size / 2;
  const r = 58;
  const strokeW = 22;
  const circumference = 2 * Math.PI * r;

  let cumulative = 0;
  const arcs = segments.map((seg) => {
    const offset = circumference - (seg.percent / 100) * circumference;
    const rotation = (cumulative / 100) * 360 - 90;
    cumulative += seg.percent;
    return { ...seg, offset, rotation };
  });

  return (
    <div className="donut-wrap">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f3f4f6" strokeWidth={strokeW} />
        {arcs.map((arc, i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={arc.color}
            strokeWidth={strokeW}
            strokeDasharray={circumference}
            strokeDashoffset={arc.offset}
            strokeLinecap="round"
            style={{ transform: `rotate(${arc.rotation}deg)`, transformOrigin: `${cx}px ${cy}px` }}
          />
        ))}
        <text x={cx} y={cy - 6} textAnchor="middle" fontSize="22" fontWeight="800" fill="#111827">
          {total}
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle" fontSize="10" fill="#6b7280">
          {label}
        </text>
      </svg>
    </div>
  );
}

// ── Line Chart (SVG) ──────────────────────────────────────────────────────────
function LineChart({ data }) {
  const W = 360;
  const H = 120;
  const pad = { top: 10, right: 10, bottom: 28, left: 30 };
  const iW = W - pad.left - pad.right;
  const iH = H - pad.top - pad.bottom;

  const maxV = Math.max(...data.map((d) => d.value));
  const pts = data.map((d, i) => ({
    x: pad.left + (i / (data.length - 1)) * iW,
    y: pad.top + iH - (d.value / maxV) * iH,
    ...d,
  }));

  const polyline = pts.map((p) => `${p.x},${p.y}`).join(" ");
  const area = `${pts[0].x},${pad.top + iH} ${polyline} ${pts[pts.length - 1].x},${pad.top + iH}`;

  const yTicks = [0, 20, 40, 60, 80, 100];

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">
      {yTicks.map((t) => (
        <g key={t}>
          <text x={pad.left - 4} y={pad.top + iH - (t / maxV) * iH + 4} fontSize="8" fill="#9ca3af" textAnchor="end">{t}</text>
          <line x1={pad.left} y1={pad.top + iH - (t / maxV) * iH} x2={pad.left + iW} y2={pad.top + iH - (t / maxV) * iH} stroke="#f3f4f6" strokeWidth="1" />
        </g>
      ))}
      <polygon points={area} fill="rgba(229,62,62,0.08)" />
      <polyline points={polyline} fill="none" stroke="#e53e3e" strokeWidth="2" strokeLinejoin="round" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={4} fill="#e53e3e" stroke="#fff" strokeWidth={1.5} />
          <text x={p.x} y={p.y - 8} textAnchor="middle" fontSize="8" fill="#374151" fontWeight="600">{p.value}%</text>
          <text x={p.x} y={H - 4} textAnchor="middle" fontSize="8" fill="#9ca3af">{p.day}</text>
        </g>
      ))}
    </svg>
  );
}

// ── Tasks Ring (SVG) ──────────────────────────────────────────────────────────
function TasksRing({ segments, total }) {
  const size = 130;
  const cx = size / 2;
  const cy = size / 2;
  const r = 48;
  const strokeW = 16;
  const circumference = 2 * Math.PI * r;

  let cumulative = 0;
  const arcs = segments.map((seg) => {
    const offset = circumference - (seg.percent / 100) * circumference;
    const rotation = (cumulative / 100) * 360 - 90;
    cumulative += seg.percent;
    return { ...seg, offset, rotation };
  });

  return (
    <div className="tasks-ring-wrap">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f3f4f6" strokeWidth={strokeW} />
        {arcs.map((arc, i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={arc.color}
            strokeWidth={strokeW}
            strokeDasharray={circumference}
            strokeDashoffset={arc.offset}
            strokeLinecap="butt"
            style={{ transform: `rotate(${arc.rotation}deg)`, transformOrigin: `${cx}px ${cy}px` }}
          />
        ))}
        <text x={cx} y={cy - 5} textAnchor="middle" fontSize="18" fontWeight="800" fill="#111827">{total}</text>
        <text x={cx} y={cy + 12} textAnchor="middle" fontSize="8" fill="#6b7280">Total Tasks</text>
      </svg>
    </div>
  );
}

// ── Revenue Bar Chart (SVG) ────────────────────────────────────────────────────
function RevenueBarChart({ data }) {
  const W = 160;
  const H = 80;
  const barW = 14;
  const gap = 6;
  const maxV = Math.max(...data.map((d) => d.value));
  const total = data.length;
  const startX = (W - total * (barW + gap) + gap) / 2;

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">
      {data.map((d, i) => {
        const bh = Math.max(4, (d.value / maxV) * (H - 18));
        const x = startX + i * (barW + gap);
        const y = H - bh - 14;
        return (
          <g key={i}>
            <rect x={x} y={y} width={barW} height={bh} rx={3}
              fill={d.accent ? "#e53e3e" : "#16a34a"} opacity={0.9} />
            <text x={x + barW / 2} y={H - 2} textAnchor="middle" fontSize="7" fill="#9ca3af">{d.month}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ── Revenue Donut ─────────────────────────────────────────────────────────────
function RevenueDonut({ segments }) {
  const size = 110;
  const cx = size / 2;
  const cy = size / 2;
  const r = 38;
  const strokeW = 18;
  const circumference = 2 * Math.PI * r;

  let cum = 0;
  const arcs = segments.map((seg) => {
    const offset = circumference - (seg.percent / 100) * circumference;
    const rot = (cum / 100) * 360 - 90;
    cum += seg.percent;
    return { ...seg, offset, rot };
  });

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f3f4f6" strokeWidth={strokeW} />
      {arcs.map((arc, i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="none"
          stroke={arc.color} strokeWidth={strokeW}
          strokeDasharray={circumference} strokeDashoffset={arc.offset}
          strokeLinecap="butt"
          style={{ transform: `rotate(${arc.rot}deg)`, transformOrigin: `${cx}px ${cy}px` }} />
      ))}
    </svg>
  );
}

// ── Main Dashboard ─────────────────────────────────────────────────────────────
export default function Dashboard() {
  const [projectFilter] = useState("This Week");
  const [revenueFilter] = useState("This Month");
  const [sourceFilter] = useState("This Month");

  return (
    <div className="dashboard">
      {/* ── Welcome Header ── */}
      <div className="dash-header">
        <div>
          <h2 className="dash-welcome">Welcome back, Admin! 👋</h2>
          <p className="dash-sub">Here's what's happening with your CRM today.</p>
        </div>
        <div className="dash-date-range">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>01 Aug 2026 – 09 Aug 2026</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={12} height={12}>
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>

      {/* ── Stats Row ── */}
      <div className="stats-row">
        {statsCards.map((card) => (
          <div key={card.id} className="stat-card">
            <div className="stat-card-top">
              <div className="stat-icon-wrap" style={{ background: card.color }}>
                <StatIcon name={card.icon} color={card.iconColor} />
              </div>
              <div className="stat-texts">
                <p className="stat-label">{card.label}</p>
                <p className="stat-value">{card.value}</p>
              </div>
            </div>
            <p className={`stat-change ${card.positive ? "stat-change--up" : "stat-change--down"}`}>
              {card.positive ? "↑" : "↓"} {card.change}
            </p>
          </div>
        ))}
      </div>

      {/* ── Leads Overview + Project Progress ── */}
      <div className="dash-row-2col">
        {/* Leads Overview */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Leads Overview</h3>
          </div>
          <div className="leads-overview-body">
            <DonutChart
              segments={leadsOverview.segments}
              total={leadsOverview.total}
              label="Total Leads"
            />
            <div className="leads-legend">
              {leadsOverview.segments.map((seg) => (
                <div key={seg.label} className="legend-item">
                  <span className="legend-dot" style={{ background: seg.color }} />
                  <span className="legend-label">{seg.label}</span>
                  <span className="legend-count">{seg.count}</span>
                  <span className="legend-pct">({seg.percent}%)</span>
                </div>
              ))}
            </div>
          </div>
          <a href="#" className="card-link">View All Leads →</a>
        </div>

        {/* Project Progress */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Project Progress</h3>
            <div className="filter-pill">{projectFilter} ▾</div>
          </div>
          <div className="chart-wrap">
            <LineChart data={projectProgress} />
          </div>
          <a href="#" className="card-link card-link--right">View All Projects →</a>
        </div>
      </div>

      {/* ── Tasks / Activities / Follow-ups ── */}
      <div className="dash-row-3col">
        {/* Tasks Overview */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Tasks Overview</h3>
          </div>
          <div className="tasks-body">
            <TasksRing segments={tasksOverview.segments} total={tasksOverview.total} />
            <div className="tasks-legend">
              {tasksOverview.segments.map((seg) => (
                <div key={seg.label} className="tasks-legend-item">
                  <span className="legend-dot" style={{ background: seg.color }} />
                  <span className="tasks-legend-label">{seg.label}</span>
                  <span className="tasks-legend-count">{seg.count} ({seg.percent}%)</span>
                </div>
              ))}
            </div>
          </div>
          <a href="#" className="card-link">View All Tasks →</a>
        </div>

        {/* Recent Activities */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Activities</h3>
          </div>
          <div className="activities-list">
            {recentActivities.map((act) => (
              <div key={act.id} className="activity-item">
                <div className="activity-avatar" style={{ background: act.avatarColor, color: act.avatarText }}>
                  {act.avatar}
                </div>
                <div className="activity-text">
                  <p className="activity-desc">{act.text}</p>
                  <p className="activity-meta">{act.by} • {act.time}</p>
                </div>
              </div>
            ))}
          </div>
          <a href="#" className="card-link">View All Activities →</a>
        </div>

        {/* Upcoming Follow-ups */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Upcoming Follow-ups</h3>
          </div>
          <div className="followups-list">
            {upcomingFollowups.map((fu) => (
              <div key={fu.id} className="followup-item">
                <div className="followup-avatar" style={{ background: fu.bg, color: fu.text }}>
                  {fu.initials}
                </div>
                <div className="followup-info">
                  <p className="followup-company">{fu.company}</p>
                  <p className="followup-detail">{fu.detail}</p>
                </div>
                <div className="followup-time">
                  <span className="followup-date" style={{ color: fu.dateColor }}>{fu.dateLabel}</span>
                  <span className="followup-hour">{fu.time}</span>
                </div>
              </div>
            ))}
          </div>
          <a href="#" className="card-link card-link--right">View All Follow-ups →</a>
        </div>
      </div>

      {/* ── Top Active Projects ── */}
      <div className="card card--full">
        <div className="card-header">
          <h3 className="card-title">Top Active Projects</h3>
          <a href="#" className="card-link-inline">View All Projects →</a>
        </div>
        <div className="table-wrap">
          <table className="projects-table">
            <thead>
              <tr>
                <th>Project Name</th>
                <th>Client</th>
                <th>Project Manager</th>
                <th>Progress</th>
                <th>Status</th>
                <th>End Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {topActiveProjects.map((p) => (
                <tr key={p.id}>
                  <td className="td-name">{p.name}</td>
                  <td className="td-client">{p.client}</td>
                  <td className="td-manager">
                    <span className="manager-avatar">{p.managerInitials}</span>
                    {p.manager}
                  </td>
                  <td className="td-progress">
                    <div className="progress-bar-wrap">
                      <div className="progress-bar-bg">
                        <div className="progress-bar-fill" style={{ width: `${p.progress}%` }} />
                      </div>
                      <span className="progress-pct">{p.progress}%</span>
                    </div>
                  </td>
                  <td><span className="status-badge">{p.status}</span></td>
                  <td className="td-date">{p.endDate}</td>
                  <td>
                    <button className="action-btn" aria-label="More actions">•••</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Revenue Overview + Source of Leads ── */}
      <div className="dash-row-2col">
        {/* Revenue Overview */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Revenue Overview</h3>
            <div className="filter-pill">{revenueFilter} ▾</div>
          </div>
          <div className="revenue-stats">
            <div className="rev-stat">
              <p className="rev-stat-label">Total Revenue</p>
              <p className="rev-stat-value">{revenueOverview.total}</p>
              <p className="rev-stat-change rev-up">↑ {revenueOverview.changeTotal}</p>
            </div>
            <div className="rev-stat">
              <p className="rev-stat-label">Received</p>
              <p className="rev-stat-value rev-green">{revenueOverview.received}</p>
              <p className="rev-stat-change rev-up">↑ {revenueOverview.changeReceived}</p>
            </div>
            <div className="rev-stat">
              <p className="rev-stat-label">Pending</p>
              <p className="rev-stat-value rev-orange">{revenueOverview.pending}</p>
              <p className="rev-stat-change rev-up">↑ {revenueOverview.changePending}</p>
            </div>
            <div className="rev-stat">
              <p className="rev-stat-label">Overdue</p>
              <p className="rev-stat-value rev-red">{revenueOverview.overdue}</p>
              <p className="rev-stat-change rev-down">↓ {revenueOverview.changeOverdue}</p>
            </div>
          </div>
          <div className="revenue-charts">
            <RevenueDonut segments={revenueOverview.donut} />
            <div className="rev-donut-legend">
              {revenueOverview.donut.map((d) => (
                <div key={d.label} className="legend-item">
                  <span className="legend-dot" style={{ background: d.color }} />
                  <span className="legend-label">{d.label}</span>
                </div>
              ))}
            </div>
            <div className="rev-bar-chart">
              <RevenueBarChart data={revenueOverview.bar} />
            </div>
          </div>
        </div>

        {/* Source of Leads */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Source of Leads</h3>
            <div className="filter-pill">{sourceFilter} ▾</div>
          </div>
          <div className="source-list">
            {sourceOfLeads.map((s) => (
              <div key={s.label} className="source-item">
                <div className="source-top">
                  <span className="source-label">{s.label}</span>
                  <span className="source-pct">{s.percent}%</span>
                </div>
                <div className="source-bar-bg">
                  <div className="source-bar-fill" style={{ width: `${s.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Quick Help Banner ── */}
      <div className="quick-help-banner">
        <div className="quick-help-left">
          <div className="quick-help-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={22} height={22}>
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <div>
            <p className="quick-help-title">Need quick help?</p>
            <p className="quick-help-sub">Contact our support team for any assistance.</p>
          </div>
        </div>
        <div className="quick-help-actions">
          <button className="btn-primary">Create New Lead</button>
          <button className="btn-outline">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Schedule Follow-up
          </button>
        </div>
      </div>

      {/* ── Footer ── */}
      <footer className="dash-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-brand-row">
              <img src="/logo.png" alt="Logo" className="footer-logo" />
              <div>
                <p className="footer-brand-name">Wisdom<span className="footer-red">Quantums</span></p>
                <p className="footer-brand-pvt">Solution Pvt. Ltd.</p>
              </div>
            </div>
            <p className="footer-brand-desc">
              Your all-in-one CRM to manage leads, clients, projects, services and grow your business efficiently.
            </p>
            <div className="footer-socials">
              {["f", "t", "in", "ig"].map((s) => (
                <a key={s} href="#" className="footer-social">{s}</a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <p className="footer-col-title">Quick Links</p>
            {footerLinks.quickLinks.map((l) => <a key={l} href="#" className="footer-col-link">{l}</a>)}
          </div>

          <div className="footer-col">
            <p className="footer-col-title">Services</p>
            {footerLinks.services.map((l) => <a key={l} href="#" className="footer-col-link">{l}</a>)}
          </div>

          <div className="footer-col">
            <p className="footer-col-title">Support</p>
            {footerLinks.support.map((l) => <a key={l} href="#" className="footer-col-link">{l}</a>)}
          </div>

          <div className="footer-col">
            <p className="footer-col-title">Contact Us</p>
            <p className="footer-contact-item">📞 {footerLinks.contact.phone1}</p>
            <p className="footer-contact-item">📞 {footerLinks.contact.phone2}</p>
            <p className="footer-contact-item">✉ {footerLinks.contact.email}</p>
            <p className="footer-contact-item">📍 {footerLinks.contact.address}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 WisdomQuantums Solution Pvt. Ltd. All rights reserved.</p>
          <p className="footer-made">Made with ❤️ for better business</p>
        </div>
      </footer>
    </div>
  );
}
