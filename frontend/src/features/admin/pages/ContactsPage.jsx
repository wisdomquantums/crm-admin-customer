import { useState } from "react";
import {
  contactsStats, contactsTable, CONTACT_CATEGORY_COLORS, CONTACT_STATUS_COLORS,
  contactsBySource, contactsByStatus, topContactedPersons,
  recentContacts, recentActivities, footerContacts,
} from "../data/contactsData";
import "./Leads.css";
import "./Contacts.css";

/* ─── helpers ────────────────────────────────────────────────────────────── */
function StatIcon({ name, color }) {
  const sz = { width: 22, height: 22 };
  const s  = { fill: "none", stroke: color, strokeWidth: 1.8 };
  const icons = {
    total:        <svg viewBox="0 0 24 24" {...sz} {...s}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    new:          <svg viewBox="0 0 24 24" {...sz} {...s}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>,
    contacted:    <svg viewBox="0 0 24 24" {...sz} {...s}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.5 12 19.79 19.79 0 0 1 1.18 3.4 2 2 0 0 1 3.1 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    notContacted: <svg viewBox="0 0 24 24" {...sz} {...s}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    converted:    <svg viewBox="0 0 24 24" {...sz} {...s}><polyline points="20 6 9 17 4 12"/></svg>,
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

function ActivityIcon({ type }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, width: 13, height: 13 };
  const icons = {
    followup: <svg viewBox="0 0 24 24" {...s}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    email:    <svg viewBox="0 0 24 24" {...s}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    call:     <svg viewBox="0 0 24 24" {...s}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.5 12 19.79 19.79 0 0 1 1.18 3.4 2 2 0 0 1 3.1 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    note:     <svg viewBox="0 0 24 24" {...s}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
    meeting:  <svg viewBox="0 0 24 24" {...s}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  };
  return icons[type] || icons.note;
}

const PAGE_SIZE = 10;

/* ─── main component ─────────────────────────────────────────────────────── */
export default function ContactsPage() {
  const [search,      setSearch]      = useState("");
  const [catFilt,     setCatFilt]     = useState("All Categories");
  const [sourceFilt,  setSourceFilt]  = useState("All Sources");
  const [statusFilt,  setStatusFilt]  = useState("All Status");
  const [assignFilt,  setAssignFilt]  = useState("All Assigned To");
  const [selected,    setSelected]    = useState([]);
  const [page,        setPage]        = useState(1);

  const filtered = contactsTable.filter(c => {
    const catM = catFilt    === "All Categories" || c.category    === catFilt;
    const srcM = sourceFilt === "All Sources"    || c.source      === sourceFilt;
    const stM  = statusFilt === "All Status"     || c.status      === statusFilt;
    const asM  = assignFilt === "All Assigned To"|| c.assignedTo  === assignFilt;
    const srM  = !search || [c.name, c.email, c.phone, c.company]
                   .some(v => v.toLowerCase().includes(search.toLowerCase()));
    return catM && srcM && stM && asM && srM;
  });

  const totalPages    = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageContacts  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSelect = id => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const toggleAll    = ()  => setSelected(s => s.length === pageContacts.length ? [] : pageContacts.map(c => c.id));

  return (
    <div className="leads-root">

      {/* ══ SECTION 1 — header + stats + filters + table ══ */}
      <div className="leads-page">

        {/* Header */}
        <div className="lp-header">
          <div>
            <h2 className="lp-title">All Contacts</h2>
            <p className="lp-sub">Manage and organize all your business contacts.</p>
          </div>
          <div className="lp-header-actions">
            <button className="lp-btn-outline">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              Import Contacts
            </button>
            <button className="lp-btn-outline">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/><line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              Export Contacts
            </button>
            <button className="lp-btn-primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} width={14} height={14}>
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Add New Contact
            </button>
          </div>
        </div>

        {/* Stats — 5 columns */}
        <div className="lp-stats">
          {contactsStats.map(s => (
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
            <input className="lp-search" placeholder="Search contact name, email, phone..."
              value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}/>
          </div>
          <select className="lp-select" value={catFilt} onChange={e => { setCatFilt(e.target.value); setPage(1); }}>
            {["All Categories","Decision Maker","Manager","Technical Lead","HR","CEO","Marketing","Operations","Finance","Partner","Executive"].map(o => <option key={o}>{o}</option>)}
          </select>
          <select className="lp-select" value={sourceFilt} onChange={e => { setSourceFilt(e.target.value); setPage(1); }}>
            {["All Sources","Website","Referral","Google Ads","LinkedIn","Social Media","Cold Call"].map(o => <option key={o}>{o}</option>)}
          </select>
          <select className="lp-select" value={statusFilt} onChange={e => { setStatusFilt(e.target.value); setPage(1); }}>
            {["All Status","Contacted","Not Contacted","Converted"].map(o => <option key={o}>{o}</option>)}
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

        {/* Table */}
        <div className="lp-table-card" style={{ borderRadius: "12px" }}>
          <div className="lp-table-wrap">
            <table className="lp-table">
              <thead>
                <tr>
                  <th><input type="checkbox" checked={selected.length === pageContacts.length && pageContacts.length > 0} onChange={toggleAll} className="lp-check"/></th>
                  <th>Contact Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Company</th>
                  <th>Category</th>
                  <th>Source</th>
                  <th>Status</th>
                  <th>Assigned To</th>
                  <th>Last Contacted</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageContacts.map(contact => {
                  const cat = CONTACT_CATEGORY_COLORS[contact.category] || { bg: "#f3f4f6", text: "#6b7280" };
                  const st  = CONTACT_STATUS_COLORS[contact.status]     || { bg: "#f3f4f6", text: "#6b7280" };
                  return (
                    <tr key={contact.id} className={selected.includes(contact.id) ? "lp-row--selected" : ""}>
                      <td><input type="checkbox" checked={selected.includes(contact.id)} onChange={() => toggleSelect(contact.id)} className="lp-check"/></td>
                      <td>
                        <div className="cl-name-cell">
                          <Av text={contact.initials} bg={contact.bg} col={contact.col} size={28}/>
                          <span className="lp-td-name">{contact.name}</span>
                        </div>
                      </td>
                      <td className="lp-td-email">{contact.email}</td>
                      <td className="lp-td-mobile">{contact.phone}</td>
                      <td className="lp-td-company">{contact.company}</td>
                      <td><span className="cl-industry-badge" style={{ background: cat.bg, color: cat.text }}>{contact.category}</span></td>
                      <td className="lp-td-source">{contact.source}</td>
                      <td><span className="lp-status-badge" style={{ background: st.bg, color: st.text }}>{contact.status}</span></td>
                      <td>
                        <div className="lp-assigned">
                          <Av text={contact.assignedAvatar} bg="#f3f4f6" col="#374151" size={24}/>
                          <span className="lp-assigned-name">{contact.assignedTo}</span>
                        </div>
                      </td>
                      <td>
                        {contact.lastContacted === "—" ? (
                          <span className="lp-followup-date">—</span>
                        ) : (
                          <div className="lp-td-followup">
                            {contact.lastContacted.split("\n").map((line, i) => (
                              <span key={i} className={i === 1 ? "lp-followup-time" : "lp-followup-date"}>{line}</span>
                            ))}
                          </div>
                        )}
                      </td>
                      <td>
                        <div className="ct-action-icons">
                          <button className="ct-icon-btn" aria-label="Call">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={13} height={13}>
                              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.5 12 19.79 19.79 0 0 1 1.18 3.4 2 2 0 0 1 3.1 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                            </svg>
                          </button>
                          <button className="ct-icon-btn" aria-label="Email">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={13} height={13}>
                              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                              <polyline points="22,6 12,13 2,6"/>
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
              Showing {filtered.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1} to {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} contacts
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

        {/* Contacts by Source */}
        <div className="lp-card">
          <h3 className="lp-card-title">Contacts by Source</h3>
          <div className="lp-donut-row">
            <Donut segments={contactsBySource} total={256} label="Total"/>
            <div className="lp-legend">
              {contactsBySource.map(s => (
                <div key={s.label} className="lp-legend-item">
                  <span className="lp-legend-dot" style={{ background: s.color }}/>
                  <span className="lp-legend-label">{s.label}</span>
                  <span className="lp-legend-pct">{s.percent}% ({s.count})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contacts by Status */}
        <div className="lp-card">
          <h3 className="lp-card-title">Contacts by Status</h3>
          <div className="lp-donut-row">
            <Donut segments={contactsByStatus} total={256} label="Total"/>
            <div className="lp-legend">
              {contactsByStatus.map(s => (
                <div key={s.label} className="lp-legend-item">
                  <span className="lp-legend-dot" style={{ background: s.color }}/>
                  <span className="lp-legend-label">{s.label}</span>
                  <span className="lp-legend-pct">{s.percent}% ({s.count})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Contacted Persons */}
        <div className="lp-card">
          <div className="lp-card-header-row">
            <h3 className="lp-card-title">Top Contacted Persons</h3>
          </div>
          <div className="ct-top-persons-list">
            {topContactedPersons.map(p => (
              <div key={p.name} className="ct-top-person-item">
                <Av text={p.avatar} bg={p.bg} col={p.col} size={30}/>
                <span className="lp-performer-name">{p.name}</span>
                <span className="ct-person-count">{p.count}</span>
                <span className="lp-fu-arrow">›</span>
              </div>
            ))}
          </div>
          <a href="#" className="lp-view-link">View All Users →</a>
        </div>
      </div>

      {/* ══ SECTION 3 — Recent Contacts + Recent Activities ══ */}
      <div className="lp-bottom-row">

        {/* Recent Contacts */}
        <div className="lp-card">
          <h3 className="lp-card-title">Recent Contacts</h3>
          <div className="ct-recent-contacts-list">
            {recentContacts.map(c => (
              <div key={c.id} className="ct-recent-contact-item">
                <Av text={c.initials} bg={c.bg} col={c.col} size={34}/>
                <div className="ct-recent-contact-info">
                  <p className="ct-rc-title">{c.title}</p>
                  <p className="ct-rc-meta">{c.email}</p>
                  <p className="ct-rc-meta">{c.phone}</p>
                </div>
                <span className="ct-rc-time">{c.time}</span>
              </div>
            ))}
          </div>
          <a href="#" className="lp-view-link" style={{ display:"block", marginTop: 12 }}>View All Contacts →</a>
        </div>

        {/* Recent Activities */}
        <div className="lp-card">
          <h3 className="lp-card-title">Recent Activities</h3>
          <div className="ct-activities-list">
            {recentActivities.map(a => (
              <div key={a.id} className="ct-activity-item">
                <div className="ct-act-icon-wrap" style={{ background: a.color + "18", color: a.color }}>
                  <ActivityIcon type={a.icon}/>
                </div>
                <div className="ct-act-body">
                  <p className="lp-act-desc">{a.text}</p>
                  <p className="lp-act-meta">{a.by}</p>
                </div>
                <div className="ct-act-time">
                  <p className="ct-act-date">{a.time}</p>
                  <p className="ct-act-sub">{a.sub}</p>
                </div>
              </div>
            ))}
          </div>
          <a href="#" className="lp-view-link" style={{ display:"block", marginTop: 12 }}>View All Activities →</a>
        </div>
      </div>

      {/* ══ CTA BANNER ══ */}
      <div className="ct-cta-banner">
        <div className="ct-cta-left">
          <div className="ct-cta-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth={1.8} width={28} height={28}>
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
          <div>
            <p className="ct-cta-title">Grow your business with better connections</p>
            <p className="ct-cta-sub">Add leads and contacts and build strong relationships</p>
          </div>
        </div>
        <div className="ct-cta-actions">
          <button className="lp-btn-primary">+ Add New Contact</button>
          <button className="lp-btn-outline">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Import Contacts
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
            <p className="lp-footer-desc">Your all-in-one CRM to manage leads, clients, projects, services and grow your business efficiently.</p>
            <div className="lp-footer-socials">
              {["f","t","in","ig"].map(s => <a key={s} href="#" className="lp-footer-social">{s}</a>)}
            </div>
          </div>
          {[
            { title: "Quick Links", items: footerContacts.quickLinks },
            { title: "Services",    items: footerContacts.services   },
            { title: "Support",     items: footerContacts.support    },
          ].map(col => (
            <div key={col.title} className="lp-footer-col">
              <p className="lp-footer-col-title">{col.title}</p>
              {col.items.map(l => <a key={l} href="#" className="lp-footer-col-link">{l}</a>)}
            </div>
          ))}
          <div className="lp-footer-col">
            <p className="lp-footer-col-title">Contact Us</p>
            <p className="lp-footer-contact">📞 {footerContacts.contact.phone1}</p>
            <p className="lp-footer-contact">📞 {footerContacts.contact.phone2}</p>
            <p className="lp-footer-contact">✉ {footerContacts.contact.email}</p>
            <p className="lp-footer-contact">📍 {footerContacts.contact.address}</p>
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
