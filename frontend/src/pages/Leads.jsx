import { useState } from "react";
import {
  leadsStats, leadsTable, STATUS_COLORS, TABS,
  leadsBySource, leadsByStatus, followupsOverview,
  recentLeadActivities, topPerformers, footerLeads,
} from "../data/leadsData";
import "./Leads.css";

// ─── Stat icon map ────────────────────────────────────────────────────────────
function StatIcon({ name, color }) {
  const sz = { width: 22, height: 22 };
  const s = { fill: "none", stroke: color, strokeWidth: 1.8 };
  const icons = {
    total:     <svg viewBox="0 0 24 24" {...sz} {...s}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    new:       <svg viewBox="0 0 24 24" {...sz} {...s}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>,
    followup:  <svg viewBox="0 0 24 24" {...sz} {...s}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.5 12 19.79 19.79 0 0 1 1.18 3.4 2 2 0 0 1 3.1 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    converted: <svg viewBox="0 0 24 24" {...sz} {...s}><polyline points="20 6 9 17 4 12"/></svg>,
    lost:      <svg viewBox="0 0 24 24" {...sz} {...s}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>,
  };
  return icons[name] || icons.total;
}

// ─── Donut SVG ────────────────────────────────────────────────────────────────
function Donut({ segments, total, label, size = 140, strokeW = 20 }) {
  const cx = size / 2, cy = size / 2, r = (size - strokeW * 2) / 2 - 2;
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

// ─── Avatar circle ────────────────────────────────────────────────────────────
function Av({ text, bg, col, size = 28, fontSize = "0.62rem" }) {
  return (
    <span style={{
      display:"inline-flex", alignItems:"center", justifyContent:"center",
      width:size, height:size, borderRadius:"50%",
      background:bg, color:col, fontSize, fontWeight:700, flexShrink:0,
    }}>{text}</span>
  );
}

const PAGE_SIZE = 15;

export default function Leads() {
  const [activeTab,   setActiveTab]   = useState("all");
  const [search,      setSearch]      = useState("");
  const [sourceFilt,  setSourceFilt]  = useState("All Sources");
  const [statusFilt,  setStatusFilt]  = useState("All Status");
  const [assignFilt,  setAssignFilt]  = useState("All Users");
  const [selected,    setSelected]    = useState([]);
  const [page,        setPage]        = useState(1);
  const [perfFilter]                  = useState("This Month");

  // ── filter leads ──────────────────────────────────────────────────────────
  const filtered = leadsTable.filter(l => {
    const tabMatch = activeTab === "all"
      ? true
      : activeTab === "new"          ? l.status === "New"
      : activeTab === "contacted"    ? l.status === "Contacted"
      : activeTab === "qualified"    ? l.status === "Qualified"
      : activeTab === "proposalSent" ? l.status === "Proposal Sent"
      : activeTab === "negotiation"  ? l.status === "Negotiation"
      : activeTab === "won"          ? l.status === "Won"
      : activeTab === "lost"         ? l.status === "Lost"
      : true;

    const srcMatch    = sourceFilt === "All Sources" || l.source === sourceFilt;
    const stMatch     = statusFilt === "All Status"  || l.status === statusFilt;
    const asMatch     = assignFilt === "All Users"   || l.assignedTo === assignFilt;
    const srchMatch   = !search || [l.name, l.company, l.email, l.mobile]
                          .some(v => v.toLowerCase().includes(search.toLowerCase()));
    return tabMatch && srcMatch && stMatch && asMatch && srchMatch;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageLeads  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSelect = id =>
    setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const toggleAll = () =>
    setSelected(s => s.length === pageLeads.length ? [] : pageLeads.map(l => l.id));

  return (
    <div className="leads-page">

      {/* ── Page header ── */}
      <div className="lp-header">
        <div>
          <h2 className="lp-title">All Leads</h2>
          <p className="lp-sub">Manage, track and convert your leads into clients.</p>
        </div>
        <div className="lp-header-actions">
          <button className="lp-btn-outline">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Import Leads
          </button>
          <button className="lp-btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} width={14} height={14}>
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add New Lead
          </button>
        </div>
      </div>

      {/* ── Stats row ── */}
      <div className="lp-stats">
        {leadsStats.map(s => (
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

      {/* ── Filter bar ── */}
      <div className="lp-filter-bar">
        <div className="lp-search-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={15} height={15} className="lp-search-ico">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            className="lp-search"
            placeholder="Search Lead..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
          />
        </div>

        <select className="lp-select" value={sourceFilt} onChange={e => { setSourceFilt(e.target.value); setPage(1); }}>
          {["All Sources","Website","Referral","Google Ads","LinkedIn","Social Media","Cold Call"].map(o => <option key={o}>{o}</option>)}
        </select>

        <select className="lp-select" value={statusFilt} onChange={e => { setStatusFilt(e.target.value); setPage(1); }}>
          {["All Status","New","Contacted","Qualified","Proposal Sent","Negotiation","Won","Lost"].map(o => <option key={o}>{o}</option>)}
        </select>

        <select className="lp-select" value={assignFilt} onChange={e => { setAssignFilt(e.target.value); setPage(1); }}>
          {["All Users","Rahul Sharma","Priya Mehta","Amit Patel","Neha Singh"].map(o => <option key={o}>{o}</option>)}
        </select>

        <div className="lp-date-range">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={13} height={13}>
            <rect x="3" y="4" width="18" height="18" rx="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          <span>01 Aug 2026 – 09 Aug 2026</span>
        </div>

        <button className="lp-filter-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
          </svg>
          Filters
        </button>
      </div>

      {/* ── Tabs ── */}
      <div className="lp-tabs">
        {TABS.map(t => (
          <button
            key={t.key}
            className={`lp-tab ${activeTab === t.key ? "lp-tab--active" : ""}`}
            onClick={() => { setActiveTab(t.key); setPage(1); }}
          >
            {t.label} <span className="lp-tab-count">({t.count})</span>
          </button>
        ))}
      </div>

      {/* ── Table ── */}
      <div className="lp-table-card">
        <div className="lp-table-wrap">
          <table className="lp-table">
            <thead>
              <tr>
                <th><input type="checkbox" checked={selected.length === pageLeads.length && pageLeads.length > 0} onChange={toggleAll} className="lp-check"/></th>
                <th>Lead Name</th>
                <th>Company</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Source</th>
                <th>Status</th>
                <th>Assigned To</th>
                <th>Next Follow-up</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageLeads.map(lead => {
                const sc = STATUS_COLORS[lead.status] || { bg: "#f3f4f6", text: "#6b7280" };
                return (
                  <tr key={lead.id} className={selected.includes(lead.id) ? "lp-row--selected" : ""}>
                    <td><input type="checkbox" checked={selected.includes(lead.id)} onChange={() => toggleSelect(lead.id)} className="lp-check"/></td>
                    <td className="lp-td-name">{lead.name}</td>
                    <td className="lp-td-company">{lead.company}</td>
                    <td className="lp-td-email">{lead.email}</td>
                    <td className="lp-td-mobile">{lead.mobile}</td>
                    <td className="lp-td-source">{lead.source}</td>
                    <td>
                      <span className="lp-status-badge" style={{ background: sc.bg, color: sc.text }}>
                        {lead.status}
                      </span>
                    </td>
                    <td>
                      <div className="lp-assigned">
                        <Av text={lead.assignedAvatar} bg="#f3f4f6" col="#374151" size={24}/>
                        <span className="lp-assigned-name">{lead.assignedTo}</span>
                      </div>
                    </td>
                    <td className="lp-td-followup">
                      {lead.nextFollowup.split("\n").map((line, i) => (
                        <span key={i} className={i === 1 ? "lp-followup-time" : "lp-followup-date"}>{line}</span>
                      ))}
                    </td>
                    <td>
                      <button className="lp-action-btn" aria-label="Actions">⋮</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="lp-pagination">
          <span className="lp-page-info">
            Showing 1 to {Math.min(PAGE_SIZE, filtered.length)} of {filtered.length} leads
          </span>
          <div className="lp-page-btns">
            <button className="lp-page-btn" onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1}>‹</button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(n => (
              <button key={n} className={`lp-page-btn ${page === n ? "lp-page-btn--active" : ""}`} onClick={() => setPage(n)}>{n}</button>
            ))}
            {totalPages > 5 && <span className="lp-page-ellipsis">...</span>}
            {totalPages > 5 && <button className="lp-page-btn" onClick={() => setPage(totalPages)}>{totalPages}</button>}
            <button className="lp-page-btn" onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page === totalPages}>›</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Bottom analytics row (Source / Status / Follow-ups) ─────────────────────
export function LeadsAnalytics() {
  return (
    <div className="lp-analytics-row">
      {/* Leads by Source */}
      <div className="lp-card">
        <h3 className="lp-card-title">Leads by Source</h3>
        <div className="lp-donut-row">
          <Donut segments={leadsBySource} total={248} label="Total Leads"/>
          <div className="lp-legend">
            {leadsBySource.map(s => (
              <div key={s.label} className="lp-legend-item">
                <span className="lp-legend-dot" style={{ background: s.color }}/>
                <span className="lp-legend-label">{s.label}</span>
                <span className="lp-legend-pct">{s.percent}% ({s.count})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Leads by Status */}
      <div className="lp-card">
        <h3 className="lp-card-title">Leads by Status</h3>
        <div className="lp-donut-row">
          <Donut segments={leadsByStatus} total={248} label="Total Leads"/>
          <div className="lp-legend">
            {leadsByStatus.map(s => (
              <div key={s.label} className="lp-legend-item">
                <span className="lp-legend-dot" style={{ background: s.color }}/>
                <span className="lp-legend-label">{s.label}</span>
                <span className="lp-legend-pct">{s.percent}% ({s.count})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Follow-ups Overview */}
      <div className="lp-card">
        <h3 className="lp-card-title">Follow-ups Overview</h3>
        <div className="lp-followup-list">
          <div className="lp-fu-item">
            <div className="lp-fu-left">
              <span className="lp-fu-dot" style={{ background:"#e53e3e" }}/>
              <span className="lp-fu-label">Overdue</span>
            </div>
            <div className="lp-fu-right">
              <span className="lp-fu-count" style={{ color:"#e53e3e" }}>{followupsOverview.overdue.count}</span>
              <span className="lp-fu-arrow">›</span>
            </div>
          </div>
          <div className="lp-fu-item">
            <div className="lp-fu-left">
              <span className="lp-fu-dot" style={{ background:"#d97706" }}/>
              <span className="lp-fu-label">Due Today</span>
            </div>
            <div className="lp-fu-right">
              <span className="lp-fu-count" style={{ color:"#d97706" }}>{followupsOverview.dueToday.count}</span>
              <span className="lp-fu-arrow">›</span>
            </div>
          </div>
          <div className="lp-fu-item">
            <div className="lp-fu-left">
              <span className="lp-fu-dot" style={{ background:"#2563eb" }}/>
              <span className="lp-fu-label">Due This Week</span>
            </div>
            <div className="lp-fu-right">
              <span className="lp-fu-count" style={{ color:"#2563eb" }}>{followupsOverview.dueThisWeek.count}</span>
              <span className="lp-fu-arrow">›</span>
            </div>
          </div>
          <div className="lp-fu-item">
            <div className="lp-fu-left">
              <span className="lp-fu-dot" style={{ background:"#9ca3af" }}/>
              <span className="lp-fu-label">No Follow-up Scheduled</span>
            </div>
            <div className="lp-fu-right">
              <span className="lp-fu-count" style={{ color:"#374151" }}>{followupsOverview.noFollowup.count}</span>
              <span className="lp-fu-arrow">›</span>
            </div>
          </div>
        </div>
        <div className="lp-fu-total">
          <span>Total Follow-ups</span>
          <span className="lp-fu-total-num">{followupsOverview.total}</span>
        </div>
      </div>
    </div>
  );
}

export function LeadsBottom() {
  const [perfFilter] = useState("This Month");
  return (
    <div className="lp-bottom-row">
      {/* Recent Lead Activities */}
      <div className="lp-card lp-card--activities">
        <h3 className="lp-card-title">Recent Lead Activities</h3>
        <div className="lp-activities-grid">
          {recentLeadActivities.map(a => (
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

      {/* Top Performers */}
      <div className="lp-card">
        <div className="lp-card-header-row">
          <h3 className="lp-card-title">Top Performers</h3>
          <span className="lp-filter-pill">{perfFilter} ▾</span>
        </div>
        <div className="lp-performers-list">
          {topPerformers.map(p => (
            <div key={p.name} className="lp-performer-item">
              <Av text={p.avatar} bg={p.bg} col={p.col} size={32}/>
              <span className="lp-performer-name">{p.name}</span>
              <span className="lp-performer-leads">{p.leads} Leads</span>
            </div>
          ))}
        </div>
        <a href="#" className="lp-view-link">View All Reports →</a>
      </div>
    </div>
  );
}

export function LeadsFooter() {
  return (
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
            {["f","t","in","ig"].map(s => <a key={s} href="#" className="lp-footer-social">{s}</a>)}
          </div>
        </div>
        {[
          { title:"Quick Links", items: footerLeads.quickLinks },
          { title:"Services",    items: footerLeads.services   },
          { title:"Support",     items: footerLeads.support    },
        ].map(col => (
          <div key={col.title} className="lp-footer-col">
            <p className="lp-footer-col-title">{col.title}</p>
            {col.items.map(l => <a key={l} href="#" className="lp-footer-col-link">{l}</a>)}
          </div>
        ))}
        <div className="lp-footer-col">
          <p className="lp-footer-col-title">Contact Us</p>
          <p className="lp-footer-contact">📞 {footerLeads.contact.phone1}</p>
          <p className="lp-footer-contact">📞 {footerLeads.contact.phone2}</p>
          <p className="lp-footer-contact">✉ {footerLeads.contact.email}</p>
          <p className="lp-footer-contact">📍 {footerLeads.contact.address}</p>
        </div>
      </div>
      <div className="lp-footer-bottom">
        <p>© 2026 WisdomQuantums Solution Pvt. Ltd. All rights reserved.</p>
        <p>Made with ❤️ for better business</p>
      </div>
    </footer>
  );
}
