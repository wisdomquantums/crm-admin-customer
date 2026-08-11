import { useState } from "react";
import {
  projectsStats, projectsTable, PROJECT_STATUS_COLORS, PROJECT_TABS,
  projectsByStatus, projectsByPriority, projectsByClient,
  upcomingMilestones, recentProjectActivities, overdueProjects,
  topProjectManagers, footerProjects,
} from "../data/projectsData";
import "./Projects.css";

/* ─── helpers ──────────────────────────────────────────────────────────────── */
function StatIcon({ name, color }) {
  const sz = { width: 22, height: 22 };
  const s  = { fill: "none", stroke: color, strokeWidth: 1.8 };
  const icons = {
    total:      <svg viewBox="0 0 24 24" {...sz} {...s}><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>,
    inprogress: <svg viewBox="0 0 24 24" {...sz} {...s}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    completed:  <svg viewBox="0 0 24 24" {...sz} {...s}><polyline points="20 6 9 17 4 12"/></svg>,
    onhold:     <svg viewBox="0 0 24 24" {...sz} {...s}><circle cx="12" cy="12" r="10"/><line x1="10" y1="15" x2="10" y2="9"/><line x1="14" y1="15" x2="14" y2="9"/></svg>,
    cancelled:  <svg viewBox="0 0 24 24" {...sz} {...s}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>,
  };
  return icons[name] || icons.total;
}

function Donut({ segments, total, label, size = 140, strokeW = 20 }) {
  const cx = size / 2, cy = size / 2;
  const r  = (size - strokeW * 2) / 2 - 2;
  const circ = 2 * Math.PI * r;
  let cum = 0;
  const arcs = segments.map(seg => {
    const offset = circ - (seg.percent / 100) * circ;
    const rot    = (cum / 100) * 360 - 90;
    cum += seg.percent;
    return { ...seg, offset, rot };
  });
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f3f4f6" strokeWidth={strokeW}/>
      {arcs.map((a, i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="none"
          stroke={a.color} strokeWidth={strokeW}
          strokeDasharray={circ} strokeDashoffset={a.offset}
          strokeLinecap="butt"
          style={{ transform:`rotate(${a.rot}deg)`, transformOrigin:`${cx}px ${cy}px` }}/>
      ))}
      <text x={cx} y={cy - 5} textAnchor="middle" fontSize="20" fontWeight="800" fill="#111827">{total}</text>
      <text x={cx} y={cy + 13} textAnchor="middle" fontSize="9" fill="#6b7280">{label}</text>
    </svg>
  );
}

function Av({ text, bg, col, size = 28 }) {
  return (
    <span style={{
      display:"inline-flex", alignItems:"center", justifyContent:"center",
      width:size, height:size, borderRadius:"50%",
      background:bg, color:col, fontSize:"0.62rem", fontWeight:700, flexShrink:0,
    }}>{text}</span>
  );
}

const PAGE_SIZE = 10;

/* ─── main component ────────────────────────────────────────────────────────── */
export default function ProjectsPage() {
  const [activeTab,    setActiveTab]    = useState("all");
  const [search,       setSearch]       = useState("");
  const [statusFilt,   setStatusFilt]   = useState("All Status");
  const [clientFilt,   setClientFilt]   = useState("All Clients");
  const [managerFilt,  setManagerFilt]  = useState("All Project Managers");
  const [typeFilt,     setTypeFilt]     = useState("All Types");
  const [selected,     setSelected]     = useState([]);
  const [page,         setPage]         = useState(1);

  const filtered = projectsTable.filter(p => {
    const tabMatch =
      activeTab === "all"        ? true :
      activeTab === "inprogress" ? p.status === "In Progress" :
      activeTab === "completed"  ? p.status === "Completed"   :
      activeTab === "onhold"     ? p.status === "On Hold"     :
      activeTab === "cancelled"  ? p.status === "Cancelled"   : true;
    const stM  = statusFilt  === "All Status"            || p.status  === statusFilt;
    const clM  = clientFilt  === "All Clients"           || p.client  === clientFilt;
    const mgM  = managerFilt === "All Project Managers"  || p.manager === managerFilt;
    const srM  = !search || [p.name, p.client, p.manager]
                   .some(v => v.toLowerCase().includes(search.toLowerCase()));
    return tabMatch && stM && clM && mgM && srM;
  });

  const totalPages   = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageProjects = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSelect = id => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const toggleAll    = ()  => setSelected(s => s.length === pageProjects.length ? [] : pageProjects.map(p => p.id));

  const progressColor = (pct) => pct >= 75 ? "#16a34a" : pct >= 40 ? "#2563eb" : "#d97706";

  const milestoneClass = (d) => d <= 3 ? "pp-milestone-days--soon" : d <= 10 ? "pp-milestone-days--normal" : "pp-milestone-days--far";

  return (
    <div className="projects-root">

      {/* ══ SECTION 1 — header + stats + filters + table ══ */}
      <div className="projects-page">

        {/* Header */}
        <div className="pp-header">
          <div className="pp-header-left">
            <h2 className="pp-title">All Projects</h2>
            <p className="pp-sub">Track and manage all client projects in one place.</p>
          </div>
          <div className="pp-header-right">
            <div className="pp-date-range">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={13} height={13}>
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span>01 Aug 2026 – 09 Aug 2026 ▾</span>
            </div>
            <div className="pp-header-actions">
              <button className="pp-btn-outline">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                Export Projects
              </button>
              <button className="pp-btn-primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} width={14} height={14}>
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Add New Project
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="pp-stats">
          {projectsStats.map(s => (
            <div key={s.id} className="pp-stat-card">
              <div className="pp-stat-top">
                <div className="pp-stat-icon" style={{ background: s.color }}>
                  <StatIcon name={s.icon} color={s.iconColor}/>
                </div>
                <div className="pp-stat-texts">
                  <p className="pp-stat-label">{s.label}</p>
                  <p className="pp-stat-value">{s.value}</p>
                </div>
              </div>
              <p className={`pp-stat-change ${s.positive ? "pp-up" : "pp-down"}`}>
                {s.positive ? "↑" : "↓"} {s.change}
              </p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="pp-filter-bar">
          <div className="pp-search-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={15} height={15} className="pp-search-ico">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input className="pp-search" placeholder="Search project name, client..." value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}/>
          </div>
          <select className="pp-select" value={statusFilt} onChange={e => { setStatusFilt(e.target.value); setPage(1); }}>
            {["All Status","In Progress","Completed","On Hold","Cancelled"].map(o => <option key={o}>{o}</option>)}
          </select>
          <select className="pp-select" value={clientFilt} onChange={e => { setClientFilt(e.target.value); setPage(1); }}>
            {["All Clients","ABC Corp","DigiGrowth Pvt. Ltd.","TechWave Solutions","Creative Solutions","FutureSoft Tech","RK Industries","Elegant Retail","DS Consultancy"].map(o => <option key={o}>{o}</option>)}
          </select>
          <select className="pp-select" value={managerFilt} onChange={e => { setManagerFilt(e.target.value); setPage(1); }}>
            {["All Project Managers","Rahul Sharma","Priya Mehta","Amit Patel","Neha Singh","Vikram Joshi"].map(o => <option key={o}>{o}</option>)}
          </select>
          <select className="pp-select" value={typeFilt} onChange={e => { setTypeFilt(e.target.value); setPage(1); }}>
            {["All Types","Web Development","Mobile App","Design","Marketing","SEO","Maintenance"].map(o => <option key={o}>{o}</option>)}
          </select>
          <button className="pp-filter-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
            </svg>
            Filters
          </button>
        </div>

        {/* Tabs */}
        <div className="pp-tabs">
          {PROJECT_TABS.map(t => (
            <button key={t.key}
              className={`pp-tab ${activeTab === t.key ? "pp-tab--active" : ""}`}
              onClick={() => { setActiveTab(t.key); setPage(1); }}>
              {t.label} <span className="pp-tab-count">({t.count})</span>
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="pp-table-card">
          <div className="pp-table-wrap">
            <table className="pp-table">
              <thead>
                <tr>
                  <th><input type="checkbox" checked={selected.length === pageProjects.length && pageProjects.length > 0} onChange={toggleAll} className="pp-check"/></th>
                  <th>Project Name</th>
                  <th>Client</th>
                  <th>Project Manager</th>
                  <th>Status</th>
                  <th>Progress</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Priority</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {pageProjects.map(proj => {
                  const sc = PROJECT_STATUS_COLORS[proj.status] || { bg: "#f3f4f6", text: "#6b7280" };
                  const pColor = progressColor(proj.progress);
                  return (
                    <tr key={proj.id} className={selected.includes(proj.id) ? "pp-row--selected" : ""}>
                      <td><input type="checkbox" checked={selected.includes(proj.id)} onChange={() => toggleSelect(proj.id)} className="pp-check"/></td>
                      <td>
                        <div className="pp-td-name-cell">
                          <div className="pp-td-initials" style={{ background: proj.color }}>{proj.initials}</div>
                          <span className="pp-td-name">{proj.name}</span>
                        </div>
                      </td>
                      <td className="pp-td-client">{proj.client}</td>
                      <td>
                        <div className="pp-manager-cell">
                          <Av text={proj.managerAvatar} bg="#f3f4f6" col="#374151" size={24}/>
                          <span className="pp-manager-name">{proj.manager}</span>
                        </div>
                      </td>
                      <td>
                        <span className="pp-status-badge" style={{ background: sc.bg, color: sc.text }}>{proj.status}</span>
                      </td>
                      <td>
                        <div className="pp-progress-wrap">
                          <div className="pp-progress-bar">
                            <div className="pp-progress-fill" style={{ width: `${proj.progress}%`, background: pColor }}/>
                          </div>
                          <span className="pp-progress-pct">{proj.progress}%</span>
                        </div>
                      </td>
                      <td className="pp-td-date">{proj.startDate}</td>
                      <td className="pp-td-date">{proj.endDate}</td>
                      <td>
                        <span className="pp-priority-badge" style={{ background: proj.priorityColor.bg, color: proj.priorityColor.text }}>{proj.priority}</span>
                      </td>
                      <td>
                        <div className="pp-action-icons">
                          <button className="pp-icon-btn" aria-label="View">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                              <circle cx="12" cy="12" r="3"/>
                            </svg>
                          </button>
                          <button className="pp-action-btn" aria-label="More">⋮</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="pp-pagination">
            <span className="pp-page-info">Showing 1 to {Math.min(PAGE_SIZE, filtered.length)} of {filtered.length} projects</span>
            <div className="pp-page-btns">
              <button className="pp-page-btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>‹</button>
              {Array.from({ length: Math.min(totalPages, 4) }, (_, i) => i + 1).map(n => (
                <button key={n} className={`pp-page-btn ${page === n ? "pp-page-btn--active" : ""}`} onClick={() => setPage(n)}>{n}</button>
              ))}
              {totalPages > 4 && <span className="pp-page-ellipsis">...</span>}
              {totalPages > 4 && <button className="pp-page-btn" onClick={() => setPage(totalPages)}>{totalPages}</button>}
              <button className="pp-page-btn" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>›</button>
            </div>
          </div>
        </div>
      </div>

      {/* ══ SECTION 2 — Analytics row ══ */}
      <div className="pp-analytics-row">
        {/* Projects by Status */}
        <div className="pp-card">
          <div className="pp-card-header-row">
            <h3 className="pp-card-title" style={{marginBottom:0}}>Projects by Status</h3>
            <a href="#" className="pp-card-link">View Full Report →</a>
          </div>
          <div style={{height:14}}/>
          <div className="pp-donut-row">
            <Donut segments={projectsByStatus} total={32} label="Total"/>
            <div className="pp-legend">
              {projectsByStatus.map(s => (
                <div key={s.label} className="pp-legend-item">
                  <span className="pp-legend-dot" style={{ background: s.color }}/>
                  <span className="pp-legend-label">{s.label}</span>
                  <span className="pp-legend-pct">{s.percent}% ({s.count})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Projects by Priority */}
        <div className="pp-card">
          <div className="pp-card-header-row">
            <h3 className="pp-card-title" style={{marginBottom:0}}>Projects by Priority</h3>
            <a href="#" className="pp-card-link">View Full Report →</a>
          </div>
          <div style={{height:14}}/>
          <div className="pp-donut-row">
            <Donut segments={projectsByPriority} total={32} label="Total"/>
            <div className="pp-legend">
              {projectsByPriority.map(s => (
                <div key={s.label} className="pp-legend-item">
                  <span className="pp-legend-dot" style={{ background: s.color }}/>
                  <span className="pp-legend-label">{s.label}</span>
                  <span className="pp-legend-pct">{s.percent}% ({s.count})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Projects by Client */}
        <div className="pp-card">
          <div className="pp-card-header-row">
            <h3 className="pp-card-title" style={{marginBottom:0}}>Projects by Client</h3>
            <a href="#" className="pp-card-link">View Full Report →</a>
          </div>
          <div style={{height:14}}/>
          <div className="pp-client-list">
            {projectsByClient.map(c => (
              <div key={c.name} className="pp-client-item">
                <span className="pp-client-name">{c.name}</span>
                <span className="pp-client-count">{c.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ SECTION 3 — Bottom row ══ */}
      <div className="pp-bottom-row">
        {/* Upcoming Milestones */}
        <div className="pp-card">
          <div className="pp-card-header-row">
            <h3 className="pp-card-title" style={{marginBottom:0}}>Upcoming Milestones</h3>
          </div>
          <div style={{height:10}}/>
          <div className="pp-milestones-list">
            {upcomingMilestones.map(m => (
              <div key={m.id} className="pp-milestone-item">
                <div className="pp-milestone-icon">🏁</div>
                <div className="pp-milestone-info">
                  <p className="pp-milestone-title">{m.title}</p>
                  <p className="pp-milestone-project">{m.project}</p>
                </div>
                <div className="pp-milestone-meta">
                  <span className="pp-milestone-date">{m.date}</span>
                  <span className={`pp-milestone-days ${milestoneClass(m.daysLeft)}`}>
                    In {m.daysLeft} day{m.daysLeft !== 1 ? "s" : ""}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <a href="#" className="pp-view-all-link">View All Milestones →</a>
        </div>

        {/* Recent Activities */}
        <div className="pp-card">
          <h3 className="pp-card-title">Recent Activities</h3>
          <div className="pp-activities-list">
            {recentProjectActivities.map(a => (
              <div key={a.id} className="pp-activity-item">
                <Av text={a.avatar} bg={a.bg} col={a.col} size={30}/>
                <div>
                  <p className="pp-act-desc">{a.text}</p>
                  <p className="pp-act-meta">{a.by} • {a.time}</p>
                </div>
              </div>
            ))}
          </div>
          <a href="#" className="pp-view-all-link">View All Activities →</a>
        </div>

        {/* Right col: Overdue + Top Managers */}
        <div className="pp-right-col">
          {/* Overdue Projects */}
          <div className="pp-card">
            <div className="pp-card-header-row">
              <h3 className="pp-card-title" style={{marginBottom:0}}>Overdue Projects</h3>
              <a href="#" className="pp-card-link">View All</a>
            </div>
            <div style={{height:10}}/>
            <div className="pp-overdue-list">
              {overdueProjects.map(op => (
                <div key={op.id} className="pp-overdue-item">
                  <div className="pp-overdue-info">
                    <p className="pp-overdue-name">{op.name}</p>
                    <p className="pp-overdue-client">End date was {op.endDate}</p>
                  </div>
                  <span className="pp-overdue-badge">{op.daysOverdue} days</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Project Managers */}
          <div className="pp-card">
            <div className="pp-card-header-row">
              <h3 className="pp-card-title" style={{marginBottom:0}}>Top Project Managers</h3>
              <span className="pp-filter-pill">This Month ▾</span>
            </div>
            <div style={{height:10}}/>
            <div className="pp-managers-list">
              {topProjectManagers.map(m => (
                <div key={m.name} className="pp-manager-row">
                  <span className="pp-manager-av" style={{ background: m.bg, color: m.col }}>{m.avatar}</span>
                  <div className="pp-manager-row-info">
                    <div className="pp-manager-row-top">
                      <span className="pp-manager-row-name">{m.name}</span>
                      <span className="pp-manager-row-projects">{m.projects} Projects</span>
                    </div>
                    <div className="pp-manager-bar">
                      <div className="pp-manager-bar-fill" style={{ width: `${m.percent}%` }}/>
                    </div>
                  </div>
                  <span className="pp-manager-pct">{m.percent}%</span>
                </div>
              ))}
            </div>
            <a href="#" className="pp-view-all-link">View Performance →</a>
          </div>
        </div>
      </div>

      {/* ══ CTA Banner ══ */}
      <div className="pp-cta-banner">
        <div className="pp-cta-text">
          <p className="pp-cta-title">Plan your next successful project</p>
          <p className="pp-cta-sub">Create a new project and start tracking in minutes.</p>
        </div>
        <div className="pp-cta-actions">
          <button className="pp-btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} width={14} height={14}>
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add New Project
          </button>
          <button className="pp-btn-outline">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
              <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
            </svg>
            View All Projects
          </button>
        </div>
      </div>

      {/* ══ FOOTER ══ */}
      <footer className="pp-footer">
        <div className="pp-footer-top">
          <div className="pp-footer-brand">
            <div className="pp-footer-brand-row">
              <img src="/logo.png" alt="Logo" className="pp-footer-logo"/>
              <div>
                <p className="pp-footer-name">Wisdom<span className="pp-footer-red">Quantums</span></p>
                <p className="pp-footer-pvt">Solution Pvt. Ltd.</p>
              </div>
            </div>
            <p className="pp-footer-desc">Your all-in-one CRM to manage leads, clients, projects, services and grow your business efficiently.</p>
            <div className="pp-footer-socials">
              {["f","t","in","ig"].map(s => <a key={s} href="#" className="pp-footer-social">{s}</a>)}
            </div>
          </div>
          {[
            { title: "Quick Links", items: footerProjects.quickLinks },
            { title: "Services",    items: footerProjects.services   },
            { title: "Support",     items: footerProjects.support    },
          ].map(col => (
            <div key={col.title} className="pp-footer-col">
              <p className="pp-footer-col-title">{col.title}</p>
              {col.items.map(l => <a key={l} href="#" className="pp-footer-col-link">{l}</a>)}
            </div>
          ))}
          <div className="pp-footer-col">
            <p className="pp-footer-col-title">Contact Us</p>
            <p className="pp-footer-contact">📞 {footerProjects.contact.phone1}</p>
            <p className="pp-footer-contact">📞 {footerProjects.contact.phone2}</p>
            <p className="pp-footer-contact">✉ {footerProjects.contact.email}</p>
            <p className="pp-footer-contact">📍 {footerProjects.contact.address}</p>
          </div>
        </div>
        <div className="pp-footer-bottom">
          <p>© 2026 WisdomQuantums Solution Pvt. Ltd. All rights reserved.</p>
          <p>Made with ❤️ for better business</p>
        </div>
      </footer>

    </div>
  );
}
