import { useState } from "react";
import {
  followupsStats, followupsTable, FU_TYPE_COLORS, FU_STATUS_COLORS, FU_TABS,
  followupsByStatus, followupsByType, followupsByAssignee,
  upcomingFollowups, overdueFollowups, followupInsights, footerFollowups,
} from "../data/followupsData";
import "./Leads.css";
import "./Followups.css";

/* ─── helpers ────────────────────────────────────────────────────────────── */
function StatIcon({ name, color }) {
  const sz = { width: 22, height: 22 };
  const s  = { fill: "none", stroke: color, strokeWidth: 1.8 };
  const icons = {
    total:     <svg viewBox="0 0 24 24" {...sz} {...s}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    completed: <svg viewBox="0 0 24 24" {...sz} {...s}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
    pending:   <svg viewBox="0 0 24 24" {...sz} {...s}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    overdue:   <svg viewBox="0 0 24 24" {...sz} {...s}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  };
  return icons[name] || icons.total;
}

function TypeIcon({ type, color, bg, size = 26 }) {
  const sz = { width: 14, height: 14 };
  const s  = { fill: "none", stroke: color, strokeWidth: 1.8 };
  const icons = {
    call:    <svg viewBox="0 0 24 24" {...sz} {...s}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.5 12 19.79 19.79 0 0 1 1.18 3.4 2 2 0 0 1 3.1 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    email:   <svg viewBox="0 0 24 24" {...sz} {...s}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    meeting: <svg viewBox="0 0 24 24" {...sz} {...s}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    task:    <svg viewBox="0 0 24 24" {...sz} {...s}><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>,
  };
  return (
    <span style={{ display:"inline-flex", alignItems:"center", justifyContent:"center",
      width:size, height:size, borderRadius:"50%", background:bg, flexShrink:0 }}>
      {icons[type.toLowerCase()] || icons.call}
    </span>
  );
}

function Donut({ segments, total, label, size = 130, strokeW = 18 }) {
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
      <text x={cx} y={cy - 5} textAnchor="middle" fontSize="18" fontWeight="800" fill="#111827">{total}</text>
      <text x={cx} y={cy + 12} textAnchor="middle" fontSize="8" fill="#6b7280">{label}</text>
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
export default function FollowupsPage() {
  const [activeTab,   setActiveTab]   = useState("all");
  const [search,      setSearch]      = useState("");
  const [statusFilt,  setStatusFilt]  = useState("All Status");
  const [typeFilt,    setTypeFilt]    = useState("All Types");
  const [assignFilt,  setAssignFilt]  = useState("All Assigned To");
  const [selected,    setSelected]    = useState([]);
  const [page,        setPage]        = useState(1);

  const filtered = followupsTable.filter(f => {
    const tabMatch =
      activeTab === "all"       ? true :
      activeTab === "pending"   ? f.status === "Pending"   :
      activeTab === "completed" ? f.status === "Completed" :
      activeTab === "overdue"   ? f.status === "Overdue"   : true;
    const stM  = statusFilt === "All Status"     || f.status     === statusFilt;
    const tyM  = typeFilt   === "All Types"      || f.type       === typeFilt;
    const asM  = assignFilt === "All Assigned To"|| f.assignedTo === assignFilt;
    const srM  = !search || [f.subject, f.relatedTo, f.relatedSub]
                   .some(v => v.toLowerCase().includes(search.toLowerCase()));
    return tabMatch && stM && tyM && asM && srM;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageFUs    = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSelect = id => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const toggleAll    = ()  => setSelected(s => s.length === pageFUs.length ? [] : pageFUs.map(f => f.id));

  return (
    <div className="leads-root">
      <div className="leads-page">

        {/* ── Header ── */}
        <div className="lp-header">
          <div>
            <h2 className="lp-title">All Follow-ups</h2>
            <p className="lp-sub">Track and manage all your scheduled follow-ups in one place.</p>
          </div>
          <div className="lp-header-actions">
            <div className="fu-date-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={13} height={13}>
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span>01 Aug 2026 – 09 Aug 2026</span>
            </div>
            <button className="lp-btn-outline">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/><line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              Export Follow-ups
            </button>
            <button className="lp-btn-primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} width={14} height={14}>
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Schedule Follow-up
            </button>
          </div>
        </div>

        {/* ── Stats ── */}
        <div className="lp-stats" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          {followupsStats.map(s => (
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

        {/* ── Filters ── */}
        <div className="lp-filter-bar">
          <div className="lp-search-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={15} height={15} className="lp-search-ico">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input className="lp-search" placeholder="Search follow-up, lead, client..."
              value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}/>
          </div>
          <select className="lp-select" value={statusFilt} onChange={e => { setStatusFilt(e.target.value); setPage(1); }}>
            {["All Status","Completed","Pending","Overdue"].map(o => <option key={o}>{o}</option>)}
          </select>
          <select className="lp-select" value={typeFilt} onChange={e => { setTypeFilt(e.target.value); setPage(1); }}>
            {["All Types","Call","Email","Meeting","Task"].map(o => <option key={o}>{o}</option>)}
          </select>
          <select className="lp-select" value={assignFilt} onChange={e => { setAssignFilt(e.target.value); setPage(1); }}>
            {["All Assigned To","Rahul Sharma","Priya Mehta","Amit Patel","Neha Singh"].map(o => <option key={o}>{o}</option>)}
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
          {FU_TABS.map(t => (
            <button key={t.key}
              className={`lp-tab ${activeTab === t.key ? "lp-tab--active" : ""}`}
              onClick={() => { setActiveTab(t.key); setPage(1); }}>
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
                  <th><input type="checkbox" checked={selected.length === pageFUs.length && pageFUs.length > 0} onChange={toggleAll} className="lp-check"/></th>
                  <th>Follow-up Subject</th>
                  <th>Related To</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Follow-up Date &amp; Time</th>
                  <th>Assigned To</th>
                  <th>Created On</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageFUs.map(fu => {
                  const tc = FU_TYPE_COLORS[fu.type]     || { bg: "#f3f4f6", text: "#6b7280" };
                  const sc = FU_STATUS_COLORS[fu.status] || { bg: "#f3f4f6", text: "#6b7280" };
                  return (
                    <tr key={fu.id} className={selected.includes(fu.id) ? "lp-row--selected" : ""}>
                      <td><input type="checkbox" checked={selected.includes(fu.id)} onChange={() => toggleSelect(fu.id)} className="lp-check"/></td>
                      <td className="fu-td-subject">{fu.subject}</td>
                      <td>
                        <div className="fu-related-cell">
                          <span className="fu-related-name">{fu.relatedTo}</span>
                          <span className="fu-related-sub">{fu.relatedSub}</span>
                        </div>
                      </td>
                      <td><span className="lp-status-badge" style={{ background: tc.bg, color: tc.text }}>{fu.type}</span></td>
                      <td><span className="lp-status-badge" style={{ background: sc.bg, color: sc.text }}>{fu.status}</span></td>
                      <td>
                        <div className="lp-td-followup">
                          {fu.dateTime.split("\n").map((line, i) => (
                            <span key={i} className={i === 1 ? "lp-followup-time" : "lp-followup-date"}>{line}</span>
                          ))}
                        </div>
                      </td>
                      <td>
                        <div className="lp-assigned">
                          <Av text={fu.assignedAvatar} bg="#f3f4f6" col="#374151" size={24}/>
                          <span className="lp-assigned-name">{fu.assignedTo}</span>
                        </div>
                      </td>
                      <td>
                        <div className="lp-td-followup">
                          {fu.createdOn.split("\n").map((line, i) => (
                            <span key={i} className={i === 1 ? "lp-followup-time" : "lp-followup-date"}>{line}</span>
                          ))}
                        </div>
                      </td>
                      <td>
                        <div className="ct-action-icons">
                          <button className="ct-icon-btn" aria-label="Call">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={13} height={13}>
                              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.5 12 19.79 19.79 0 0 1 1.18 3.4 2 2 0 0 1 3.1 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                            </svg>
                          </button>
                          <button className="ct-icon-btn" aria-label="Edit">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={13} height={13}>
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                          </button>
                          <button className="lp-action-btn" aria-label="More">⋮</button>
                        </div>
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
              Showing {filtered.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1} to {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} follow-ups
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

      {/* ══ SECTION 2 — Analytics row (3 cards) ══ */}
      <div className="lp-analytics-row">

        {/* Follow-ups by Status */}
        <div className="lp-card">
          <h3 className="lp-card-title">Follow-ups by Status</h3>
          <div className="lp-donut-row">
            <Donut segments={followupsByStatus} total={184} label="Total"/>
            <div className="lp-legend">
              {followupsByStatus.map(s => (
                <div key={s.label} className="lp-legend-item">
                  <span className="lp-legend-dot" style={{ background: s.color }}/>
                  <span className="lp-legend-label">{s.label}</span>
                  <span className="lp-legend-pct">{s.percent}% ({s.count})</span>
                </div>
              ))}
            </div>
          </div>
          <a href="#" className="lp-view-link" style={{ display:"block", marginTop:10 }}>View Full Report →</a>
        </div>

        {/* Follow-ups by Type */}
        <div className="lp-card">
          <h3 className="lp-card-title">Follow-ups by Type</h3>
          <div className="lp-donut-row">
            <Donut segments={followupsByType} total={184} label="Total"/>
            <div className="lp-legend">
              {followupsByType.map(s => (
                <div key={s.label} className="lp-legend-item">
                  <span className="lp-legend-dot" style={{ background: s.color }}/>
                  <span className="lp-legend-label">{s.label}</span>
                  <span className="lp-legend-pct">{s.percent}% ({s.count})</span>
                </div>
              ))}
            </div>
          </div>
          <a href="#" className="lp-view-link" style={{ display:"block", marginTop:10 }}>View Full Report →</a>
        </div>

        {/* Follow-ups by Assignee */}
        <div className="lp-card">
          <h3 className="lp-card-title">Follow-ups by Assignee</h3>
          <div className="fu-assignee-list">
            {followupsByAssignee.map(a => (
              <div key={a.name} className="fu-assignee-item">
                <Av text={a.avatar} bg={a.bg} col={a.col} size={28}/>
                <div className="fu-assignee-info">
                  <div className="fu-assignee-top">
                    <span className="fu-assignee-name">{a.name}</span>
                    <span className="fu-assignee-count">{a.count} ({a.percent}%)</span>
                  </div>
                  <div className="fu-bar-track">
                    <div className="fu-bar-fill" style={{ width: `${a.percent}%`, background: a.barColor }}/>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <a href="#" className="lp-view-link" style={{ display:"block", marginTop:10 }}>View Full Report →</a>
        </div>
      </div>

      {/* ══ SECTION 3 — Upcoming + Overdue + Insights ══ */}
      <div className="fu-three-col">

        {/* Upcoming Follow-ups */}
        <div className="lp-card">
          <div className="lp-card-header-row">
            <h3 className="lp-card-title">Upcoming Follow-ups</h3>
            <a href="#" className="lp-view-link">View Calendar</a>
          </div>
          <div className="fu-upcoming-list">
            {upcomingFollowups.map(f => (
              <div key={f.id} className="fu-upcoming-item">
                <TypeIcon type={f.icon} color={f.iconColor} bg={f.iconBg} size={28}/>
                <div className="fu-upcoming-info">
                  <p className="fu-upcoming-subject">{f.subject}</p>
                  <p className="fu-upcoming-company">{f.company}</p>
                </div>
                <div className="fu-upcoming-time">
                  <p className="fu-utime-date">{f.date}</p>
                  <p className="fu-utime-time">{f.time}</p>
                </div>
              </div>
            ))}
          </div>
          <a href="#" className="lp-view-link" style={{ display:"block", marginTop:12 }}>View All Upcoming →</a>
        </div>

        {/* Overdue Follow-ups */}
        <div className="lp-card">
          <div className="lp-card-header-row">
            <h3 className="lp-card-title">Overdue Follow-ups</h3>
            <a href="#" className="lp-view-link">View All</a>
          </div>
          <div className="fu-upcoming-list">
            {overdueFollowups.map(f => (
              <div key={f.id} className="fu-upcoming-item">
                <TypeIcon type={f.icon} color={f.iconColor} bg={f.iconBg} size={28}/>
                <div className="fu-upcoming-info">
                  <p className="fu-upcoming-subject">{f.subject}</p>
                  <p className="fu-upcoming-company">{f.company}</p>
                </div>
                <div className="fu-upcoming-time">
                  <p className="fu-utime-date">{f.date}</p>
                  <p className="fu-utime-time">{f.time}</p>
                </div>
              </div>
            ))}
          </div>
          <a href="#" className="lp-view-link" style={{ display:"block", marginTop:12 }}>View All Overdue →</a>
        </div>

        {/* Follow-up Insights */}
        <div className="lp-card">
          <div className="lp-card-header-row">
            <h3 className="lp-card-title">Follow-up Insights</h3>
            <span className="lp-filter-pill">This Week ▾</span>
          </div>
          <div className="fu-insights-list">
            {followupInsights.map(ins => (
              <div key={ins.label} className="fu-insight-item">
                <div className="fu-insight-icon">
                  {ins.icon === "clock"    && <svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth={1.8} width={14} height={14}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}
                  {ins.icon === "response" && <svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth={1.8} width={14} height={14}><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>}
                  {ins.icon === "rate"     && <svg viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth={1.8} width={14} height={14}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>}
                  {ins.icon === "check"    && <svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth={1.8} width={14} height={14}><polyline points="20 6 9 17 4 12"/></svg>}
                  {ins.icon === "cross"    && <svg viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth={1.8} width={14} height={14}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>}
                </div>
                <span className="fu-insight-label">{ins.label}</span>
                <span className="fu-insight-value">{ins.value}</span>
              </div>
            ))}
          </div>
          <a href="#" className="lp-view-link" style={{ display:"block", marginTop:12 }}>View Detailed Analytics →</a>
        </div>
      </div>

      {/* ══ CTA BANNER ══ */}
      <div className="fu-cta-banner">
        <div className="ct-cta-left">
          <div className="fu-cta-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth={1.8} width={28} height={28}>
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div>
            <p className="ct-cta-title" style={{ color:"#3b0d0d" }}>Never miss an important follow-up!</p>
            <p className="ct-cta-sub">Schedule follow-ups and get reminders to stay on top of your leads and clients.</p>
          </div>
        </div>
        <div className="ct-cta-actions">
          <button className="lp-btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} width={14} height={14}>
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Schedule Follow-up
          </button>
          <button className="lp-btn-outline">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
              <rect x="3" y="4" width="18" height="18" rx="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            View Calendar
          </button>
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
            <p className="lp-footer-desc">All-in-one CRM to manage leads, clients, projects, services and grow your business efficiently.</p>
            <div className="lp-footer-socials">
              {["f","t","in","ig"].map(s => <a key={s} href="#" className="lp-footer-social">{s}</a>)}
            </div>
          </div>
          {[
            { title: "Quick Links", items: footerFollowups.quickLinks },
            { title: "Services",    items: footerFollowups.services   },
            { title: "Support",     items: footerFollowups.support    },
          ].map(col => (
            <div key={col.title} className="lp-footer-col">
              <p className="lp-footer-col-title">{col.title}</p>
              {col.items.map(l => <a key={l} href="#" className="lp-footer-col-link">{l}</a>)}
            </div>
          ))}
          <div className="lp-footer-col">
            <p className="lp-footer-col-title">Contact Us</p>
            <p className="lp-footer-contact">📞 {footerFollowups.contact.phone1}</p>
            <p className="lp-footer-contact">📞 {footerFollowups.contact.phone2}</p>
            <p className="lp-footer-contact">✉ {footerFollowups.contact.email}</p>
            <p className="lp-footer-contact">📍 {footerFollowups.contact.address}</p>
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
