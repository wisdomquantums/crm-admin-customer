import { useState } from "react";
import {
  clientsStats, clientsTable, CLIENT_STATUS_COLORS,
  clientsByIndustry, clientsByStatus, clientProjectsOverview,
  recentClientActivities, topClientManagers, footerClients,
} from "../data/clientsData";
import "./Leads.css";
import "./Clients.css";

/* ─── helpers ──────────────────────────────────────────────────────────────── */
function StatIcon({ name, color }) {
  const sz = { width: 22, height: 22 };
  const s  = { fill: "none", stroke: color, strokeWidth: 1.8 };
  const icons = {
    total:    <svg viewBox="0 0 24 24" {...sz} {...s}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    active:   <svg viewBox="0 0 24 24" {...sz} {...s}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
    inactive: <svg viewBox="0 0 24 24" {...sz} {...s}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    new:      <svg viewBox="0 0 24 24" {...sz} {...s}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>,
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

/* ─── main component ─────────────────────────────────────────────────────── */
export default function ClientsPage() {
  const [search,       setSearch]       = useState("");
  const [statusFilt,   setStatusFilt]   = useState("All Status");
  const [industryFilt, setIndustryFilt] = useState("All Industry");
  const [managerFilt,  setManagerFilt]  = useState("All Client Managers");
  const [selected,     setSelected]     = useState([]);
  const [page,         setPage]         = useState(1);

  const filtered = clientsTable.filter(c => {
    const stM  = statusFilt   === "All Status"          || c.status   === statusFilt;
    const inM  = industryFilt === "All Industry"        || c.industry === industryFilt;
    const mgM  = managerFilt  === "All Client Managers" || c.manager  === managerFilt;
    const srM  = !search || [c.name, c.email, c.company]
                   .some(v => v.toLowerCase().includes(search.toLowerCase()));
    return stM && inM && mgM && srM;
  });

  const totalPages  = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageClients = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSelect = id => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const toggleAll    = ()  => setSelected(s => s.length === pageClients.length ? [] : pageClients.map(c => c.id));

  return (
    <div className="leads-root">

      {/* ══ SECTION 1 — header + stats + filters + table ══ */}
      <div className="leads-page">

        {/* Header */}
        <div className="lp-header">
          <div>
            <h2 className="lp-title">All Clients</h2>
            <p className="lp-sub">Manage and track all your clients in one place.</p>
          </div>
          <div className="lp-header-actions">
            <button className="lp-btn-outline">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              Export Clients
            </button>
            <button className="lp-btn-primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} width={14} height={14}>
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Add New Client
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="lp-stats" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          {clientsStats.map(s => (
            <div key={s.id} className="lp-stat-card">
              <div className="lp-stat-top">
                <div className="lp-stat-icon" style={{ background: s.color }}>
                  <StatIcon name={s.icon} color={s.iconColor}/>
                </div>
                <div className="lp-stat-texts">
                  <p className="lp-stat-label">{s.label}</p>
                  <p className="lp-stat-value">{s.value}</p>
                </div>
              </div>
              <p className={`lp-stat-change ${s.positive ? "lp-up" : "lp-down"}`}>
                {s.positive ? "↑" : "↓"} {s.change}
              </p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="lp-filter-bar">
          <div className="lp-search-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={15} height={15} className="lp-search-ico">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input className="lp-search" placeholder="Search client name, email, company..."
              value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}/>
          </div>
          <select className="lp-select" value={statusFilt} onChange={e => { setStatusFilt(e.target.value); setPage(1); }}>
            {["All Status", "Active", "Inactive"].map(o => <option key={o}>{o}</option>)}
          </select>
          <select className="lp-select" value={industryFilt} onChange={e => { setIndustryFilt(e.target.value); setPage(1); }}>
            {["All Industry", "E-Commerce", "IT Services", "Software", "Design", "Technology", "Retail", "Manufacturing", "Consulting", "Marketing", "Finance", "Healthcare", "Education"].map(o => <option key={o}>{o}</option>)}
          </select>
          <select className="lp-select" value={managerFilt} onChange={e => { setManagerFilt(e.target.value); setPage(1); }}>
            {["All Client Managers", "Rahul Sharma", "Priya Mehta", "Amit Patel", "Neha Singh"].map(o => <option key={o}>{o}</option>)}
          </select>
          <div className="lp-date-range">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={13} height={13}>
              <rect x="3" y="4" width="18" height="18" rx="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            <span>Join Date</span>
          </div>
          <button className="lp-filter-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
            </svg>
            Filters
          </button>
        </div>

        {/* Table */}
        <div className="lp-table-card" style={{ borderRadius: "12px" }}>
          <div className="lp-table-wrap">
            <table className="lp-table">
              <thead>
                <tr>
                  <th><input type="checkbox" checked={selected.length === pageClients.length && pageClients.length > 0} onChange={toggleAll} className="lp-check"/></th>
                  <th>Client Name</th>
                  <th>Company</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Industry</th>
                  <th>Status</th>
                  <th>Client Manager</th>
                  <th>Join Date</th>
                  <th>Projects</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {pageClients.map(client => {
                  const sc = CLIENT_STATUS_COLORS[client.status] || { bg: "#f3f4f6", text: "#6b7280" };
                  return (
                    <tr key={client.id} className={selected.includes(client.id) ? "lp-row--selected" : ""}>
                      <td><input type="checkbox" checked={selected.includes(client.id)} onChange={() => toggleSelect(client.id)} className="lp-check"/></td>
                      <td>
                        <div className="cl-name-cell">
                          <Av text={client.initials} bg={client.bg} col={client.col} size={28}/>
                          <span className="lp-td-name">{client.name}</span>
                        </div>
                      </td>
                      <td>
                        <div className="cl-company-cell">
                          <svg viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth={1.5} width={13} height={13} style={{ flexShrink: 0 }}>
                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                            <polyline points="9 22 9 12 15 12 15 22"/>
                          </svg>
                          <span className="lp-td-company">{client.company}</span>
                        </div>
                      </td>
                      <td className="lp-td-email">{client.email}</td>
                      <td className="lp-td-mobile">{client.phone}</td>
                      <td>
                        <span className="cl-industry-badge" style={{ color: client.industryColor, background: client.industryColor + "18" }}>
                          {client.industry}
                        </span>
                      </td>
                      <td>
                        <span className="lp-status-badge" style={{ background: sc.bg, color: sc.text }}>
                          {client.status}
                        </span>
                      </td>
                      <td>
                        <div className="lp-assigned">
                          <Av text={client.managerAvatar} bg="#f3f4f6" col="#374151" size={24}/>
                          <span className="lp-assigned-name">{client.manager}</span>
                        </div>
                      </td>
                      <td className="lp-td-mobile">{client.joinDate}</td>
                      <td className="cl-projects-count">{client.projects}</td>
                      <td><button className="lp-action-btn" aria-label="Actions">⋮</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="lp-pagination">
            <span className="lp-page-info">
              Showing {filtered.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1} to {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} clients
            </span>
            <div className="lp-page-btns">
              <button className="lp-page-btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>‹</button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(n => (
                <button key={n} className={`lp-page-btn ${page === n ? "lp-page-btn--active" : ""}`} onClick={() => setPage(n)}>{n}</button>
              ))}
              {totalPages > 5 && <span className="lp-page-ellipsis">...</span>}
              {totalPages > 5 && <button className="lp-page-btn" onClick={() => setPage(totalPages)}>{totalPages}</button>}
              <button className="lp-page-btn" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>›</button>
            </div>
          </div>
        </div>
      </div>

      {/* ══ SECTION 2 — Analytics row ══ */}
      <div className="lp-analytics-row">
        {/* Clients by Industry */}
        <div className="lp-card">
          <h3 className="lp-card-title">Clients by Industry</h3>
          <div className="lp-donut-row">
            <Donut segments={clientsByIndustry} total={86} label="Total Clients"/>
            <div className="lp-legend">
              {clientsByIndustry.map(s => (
                <div key={s.label} className="lp-legend-item">
                  <span className="lp-legend-dot" style={{ background: s.color }}/>
                  <span className="lp-legend-label">{s.label}</span>
                  <span className="lp-legend-pct">{s.percent}% ({s.count})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Clients by Status */}
        <div className="lp-card">
          <h3 className="lp-card-title">Clients by Status</h3>
          <div className="lp-donut-row">
            <Donut segments={clientsByStatus} total={86} label="Total Clients"/>
            <div className="lp-legend">
              {clientsByStatus.map(s => (
                <div key={s.label} className="lp-legend-item">
                  <span className="lp-legend-dot" style={{ background: s.color }}/>
                  <span className="lp-legend-label">{s.label}</span>
                  <span className="lp-legend-pct">{s.percent}% ({s.count})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Overview */}
        <div className="lp-card">
          <h3 className="lp-card-title">Projects Overview</h3>
          <div className="lp-followup-list">
            {[
              { label: "Ongoing Projects",   count: clientProjectsOverview.ongoing.count,   color: "#2563eb" },
              { label: "Completed Projects", count: clientProjectsOverview.completed.count, color: "#16a34a" },
              { label: "On Hold",            count: clientProjectsOverview.onHold.count,    color: "#d97706" },
            ].map(item => (
              <div key={item.label} className="lp-fu-item">
                <div className="lp-fu-left">
                  <span className="lp-fu-dot" style={{ background: item.color }}/>
                  <span className="lp-fu-label">{item.label}</span>
                </div>
                <div className="lp-fu-right">
                  <span className="lp-fu-count" style={{ color: item.color }}>{item.count}</span>
                  <span className="lp-fu-arrow">›</span>
                </div>
              </div>
            ))}
          </div>
          <div className="lp-fu-total">
            <span>Total Projects</span>
            <span className="lp-fu-total-num">{clientProjectsOverview.total}</span>
          </div>
        </div>
      </div>

      {/* ══ SECTION 3 — Activities + Top Managers ══ */}
      <div className="lp-bottom-row">
        {/* Recent Activities */}
        <div className="lp-card">
          <h3 className="lp-card-title">Recent Client Activities</h3>
          <div className="lp-activities-grid">
            {recentClientActivities.map(a => (
              <div key={a.id} className="lp-activity-item">
                <Av text={a.avatar} bg={a.bg} col={a.col} size={30}/>
                <div className="lp-activity-text">
                  <p className="lp-act-desc">{a.text}</p>
                  <p className="lp-act-meta">{a.by} • {a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Client Managers */}
        <div className="lp-card">
          <div className="lp-card-header-row">
            <h3 className="lp-card-title">Top Client Managers</h3>
            <span className="lp-filter-pill">This Month ▾</span>
          </div>
          <div className="lp-performers-list">
            {topClientManagers.map(p => (
              <div key={p.name} className="lp-performer-item">
                <Av text={p.avatar} bg={p.bg} col={p.col} size={32}/>
                <span className="lp-performer-name">{p.name}</span>
                <span className="lp-performer-leads">{p.clients} Clients</span>
              </div>
            ))}
          </div>
          <a href="#" className="lp-view-link">View All Reports →</a>
        </div>
      </div>

      {/* ══ FOOTER ══ */}
      <footer className="lp-footer">
        <div className="lp-footer-top">
          <div className="lp-footer-brand">
            <div className="lp-footer-brand-row">
              <img src="/logo.png" alt="Logo" className="lp-footer-logo"/>
              <div>
                <p className="lp-footer-name">Wisdom<span className="lp-footer-red">Quantums</span></p>
                <p className="lp-footer-pvt">Solution Pvt. Ltd.</p>
              </div>
            </div>
            <p className="lp-footer-desc">Your all-in-one CRM to manage leads, clients, projects, services and grow your business efficiently.</p>
            <div className="lp-footer-socials">
              {["f", "t", "in", "ig"].map(s => <a key={s} href="#" className="lp-footer-social">{s}</a>)}
            </div>
          </div>
          {[
            { title: "Quick Links", items: footerClients.quickLinks },
            { title: "Services",    items: footerClients.services   },
            { title: "Support",     items: footerClients.support    },
          ].map(col => (
            <div key={col.title} className="lp-footer-col">
              <p className="lp-footer-col-title">{col.title}</p>
              {col.items.map(l => <a key={l} href="#" className="lp-footer-col-link">{l}</a>)}
            </div>
          ))}
          <div className="lp-footer-col">
            <p className="lp-footer-col-title">Contact Us</p>
            <p className="lp-footer-contact">📞 {footerClients.contact.phone1}</p>
            <p className="lp-footer-contact">📞 {footerClients.contact.phone2}</p>
            <p className="lp-footer-contact">✉ {footerClients.contact.email}</p>
            <p className="lp-footer-contact">📍 {footerClients.contact.address}</p>
          </div>
        </div>
        <div className="lp-footer-bottom">
          <p>© 2026 WisdomQuantums Solution Pvt. Ltd. All rights reserved.</p>
          <p>Made with ❤️ for better business</p>
        </div>
      </footer>

    </div>
  );
}
