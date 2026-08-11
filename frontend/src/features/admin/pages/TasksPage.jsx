import { useState } from "react";
import {
  tasksStats, tasksTable, TASK_TABS,
  tasksByStatus, tasksByPriority, tasksByProject,
  myTasks, upcomingTasks, overdueTasks,
  taskCompletionTrend, productivityScore, topTaskPerformers, footerTasks,
} from "../data/tasksData";
import "./Tasks.css";

/* ─── helpers ──────────────────────────────────────────────────────────────── */
function StatIcon({ name, color }) {
  const sz = { width: 22, height: 22 };
  const s  = { fill: "none", stroke: color, strokeWidth: 1.8 };
  const icons = {
    total:      <svg viewBox="0 0 24 24" {...sz} {...s}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6M9 13h6M9 17h4"/></svg>,
    completed:  <svg viewBox="0 0 24 24" {...sz} {...s}><polyline points="20 6 9 17 4 12"/></svg>,
    inprogress: <svg viewBox="0 0 24 24" {...sz} {...s}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    pending:    <svg viewBox="0 0 24 24" {...sz} {...s}><circle cx="12" cy="12" r="10"/><line x1="10" y1="15" x2="10" y2="9"/><line x1="14" y1="15" x2="14" y2="9"/></svg>,
    overdue:    <svg viewBox="0 0 24 24" {...sz} {...s}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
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

function TrendChart({ data }) {
  const W = 320, H = 120, PAD = 10;
  const vals = data.map(d => d.value);
  const min = Math.min(...vals), max = Math.max(...vals);
  const xStep = (W - PAD * 2) / (data.length - 1);
  const yScale = v => H - PAD - ((v - min) / (max - min + 1)) * (H - PAD * 2);
  const points = data.map((d, i) => ({ x: PAD + i * xStep, y: yScale(d.value) }));
  const polyline = points.map(p => `${p.x},${p.y}`).join(" ");
  const area = `M${points[0].x},${H} ` + points.map(p => `L${p.x},${p.y}`).join(" ") + ` L${points[points.length-1].x},${H} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" preserveAspectRatio="none">
      <defs>
        <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16a34a" stopOpacity="0.18"/>
          <stop offset="100%" stopColor="#16a34a" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={area} fill="url(#trendGrad)"/>
      <polyline points={polyline} fill="none" stroke="#16a34a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"/>
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3" fill="#16a34a" stroke="#fff" strokeWidth="1.5"/>
      ))}
      {data.map((d, i) => (
        <text key={i} x={PAD + i * xStep} y={H - 1} textAnchor="middle" fontSize="7" fill="#9ca3af">{d.date.replace(" Aug","")}</text>
      ))}
    </svg>
  );
}

const PAGE_SIZE = 10;

/* ─── main component ────────────────────────────────────────────────────────── */
export default function TasksPage() {
  const [activeTab,   setActiveTab]   = useState("all");
  const [search,      setSearch]      = useState("");
  const [statusFilt,  setStatusFilt]  = useState("All Status");
  const [priorityFilt,setPriorityFilt]= useState("All Priority");
  const [projectFilt, setProjectFilt] = useState("All Projects");
  const [assignFilt,  setAssignFilt]  = useState("All Assignees");
  const [selected,    setSelected]    = useState([]);
  const [page,        setPage]        = useState(1);

  const filtered = tasksTable.filter(t => {
    const tabMatch =
      activeTab === "all"       ? true :
      activeTab === "mytasks"   ? t.assignee === "Rahul Sharma" :
      activeTab === "assigned"  ? t.assignee === "Amit Patel" :
      activeTab === "overdue"   ? t.status === "Overdue" :
      activeTab === "completed" ? t.status === "Completed" : true;
    const stM  = statusFilt   === "All Status"    || t.status   === statusFilt;
    const prM  = priorityFilt === "All Priority"  || t.priority === priorityFilt;
    const prjM = projectFilt  === "All Projects"  || t.project  === projectFilt;
    const asM  = assignFilt   === "All Assignees" || t.assignee === assignFilt;
    const srM  = !search || [t.name, t.project, t.assignee]
                   .some(v => v.toLowerCase().includes(search.toLowerCase()));
    return tabMatch && stM && prM && prjM && asM && srM;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageTasks  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSelect = id => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const toggleAll    = ()  => setSelected(s => s.length === pageTasks.length ? [] : pageTasks.map(t => t.id));

  const maxProject = Math.max(...tasksByProject.map(p => p.count));

  return (
    <div className="tasks-root">

      {/* ══ SECTION 1 — header + stats + filters + table ══ */}
      <div className="tasks-page">

        {/* Header */}
        <div className="tp-header">
          <div>
            <h2 className="tp-title">All Tasks</h2>
            <p className="tp-sub">Organize, track and complete tasks efficiently.</p>
          </div>
          <div className="tp-header-actions">
            <button className="tp-btn-outline">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              Export Tasks
            </button>
            <button className="tp-btn-primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} width={14} height={14}>
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Add New Task
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="tp-stats">
          {tasksStats.map(s => (
            <div key={s.id} className="tp-stat-card">
              <div className="tp-stat-top">
                <div className="tp-stat-icon" style={{ background: s.color }}>
                  <StatIcon name={s.icon} color={s.iconColor}/>
                </div>
                <div className="tp-stat-texts">
                  <p className="tp-stat-label">{s.label}</p>
                  <p className="tp-stat-value">{s.value}</p>
                </div>
              </div>
              <p className={`tp-stat-change ${s.positive ? "tp-up" : "tp-down"}`}>
                {s.positive ? "↑" : "↓"} {s.change}
              </p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="tp-filter-bar">
          <div className="tp-search-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={15} height={15} className="tp-search-ico">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input className="tp-search" placeholder="Search task, project, assignee..." value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}/>
          </div>
          <select className="tp-select" value={statusFilt} onChange={e => { setStatusFilt(e.target.value); setPage(1); }}>
            {["All Status","In Progress","Completed","Pending","Overdue"].map(o => <option key={o}>{o}</option>)}
          </select>
          <select className="tp-select" value={priorityFilt} onChange={e => { setPriorityFilt(e.target.value); setPage(1); }}>
            {["All Priority","High","Medium","Low"].map(o => <option key={o}>{o}</option>)}
          </select>
          <select className="tp-select" value={projectFilt} onChange={e => { setProjectFilt(e.target.value); setPage(1); }}>
            {["All Projects","E-Commerce Website","Mobile App Development","CRM Development","Web Hosting & Domain Setup","SEO Optimization","Digital Marketing Campaign"].map(o => <option key={o}>{o}</option>)}
          </select>
          <select className="tp-select" value={assignFilt} onChange={e => { setAssignFilt(e.target.value); setPage(1); }}>
            {["All Assignees","Rahul Sharma","Priya Mehta","Amit Patel","Neha Singh","Vikram Joshi"].map(o => <option key={o}>{o}</option>)}
          </select>
          <div className="tp-date-range">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={13} height={13}>
              <rect x="3" y="4" width="18" height="18" rx="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            <span>01 Aug 2026 – 09 Aug 2026</span>
          </div>
          <button className="tp-filter-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
            </svg>
            Filters
          </button>
        </div>

        {/* Tabs */}
        <div className="tp-tabs">
          {TASK_TABS.map(t => (
            <button key={t.key}
              className={`tp-tab ${activeTab === t.key ? "tp-tab--active" : ""}`}
              onClick={() => { setActiveTab(t.key); setPage(1); }}>
              {t.label} <span className="tp-tab-count">({t.count})</span>
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="tp-table-card">
          <div className="tp-table-wrap">
            <table className="tp-table">
              <thead>
                <tr>
                  <th><input type="checkbox" checked={selected.length === pageTasks.length && pageTasks.length > 0} onChange={toggleAll} className="tp-check"/></th>
                  <th>Task Name</th>
                  <th>Project</th>
                  <th>Assignee</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Due Date</th>
                  <th>Created On</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageTasks.map(task => (
                  <tr key={task.id} className={selected.includes(task.id) ? "tp-row--selected" : ""}>
                    <td><input type="checkbox" checked={selected.includes(task.id)} onChange={() => toggleSelect(task.id)} className="tp-check"/></td>
                    <td className="tp-td-name">{task.name}</td>
                    <td className="tp-td-project">{task.project}</td>
                    <td>
                      <div className="tp-assignee-cell">
                        <Av text={task.assigneeAvatar} bg="#f3f4f6" col="#374151" size={24}/>
                        <span className="tp-assignee-name">{task.assignee}</span>
                      </div>
                    </td>
                    <td>
                      <span className="tp-badge" style={{ background: task.priorityColor.bg, color: task.priorityColor.text }}>{task.priority}</span>
                    </td>
                    <td>
                      <span className="tp-badge" style={{ background: task.statusColor.bg, color: task.statusColor.text }}>{task.status}</span>
                    </td>
                    <td className="tp-td-date">{task.dueDate}</td>
                    <td className="tp-td-date">{task.createdOn}</td>
                    <td>
                      <div className="tp-action-icons">
                        <button className="tp-icon-btn" aria-label="View">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                            <circle cx="12" cy="12" r="3"/>
                          </svg>
                        </button>
                        <button className="tp-icon-btn" aria-label="Edit">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} width={14} height={14}>
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                          </svg>
                        </button>
                        <button className="tp-action-btn" aria-label="More">⋮</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="tp-pagination">
            <span className="tp-page-info">Showing 1 to {Math.min(PAGE_SIZE, filtered.length)} of {filtered.length} tasks</span>
            <div className="tp-page-btns">
              <button className="tp-page-btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>‹</button>
              {Array.from({ length: Math.min(totalPages, 3) }, (_, i) => i + 1).map(n => (
                <button key={n} className={`tp-page-btn ${page === n ? "tp-page-btn--active" : ""}`} onClick={() => setPage(n)}>{n}</button>
              ))}
              {totalPages > 3 && <span className="tp-page-ellipsis">...</span>}
              {totalPages > 3 && <button className="tp-page-btn" onClick={() => setPage(totalPages)}>{totalPages}</button>}
              <button className="tp-page-btn" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>›</button>
            </div>
          </div>
        </div>
      </div>

      {/* ══ SECTION 2 — Analytics row ══ */}
      <div className="tp-analytics-row">

        {/* Tasks by Status */}
        <div className="tp-card">
          <div className="tp-card-header-row">
            <h3 className="tp-card-title" style={{marginBottom:0}}>Tasks by Status</h3>
            <a href="#" className="tp-card-link">View Full Report →</a>
          </div>
          <div style={{height:12}}/>
          <div className="tp-donut-row">
            <Donut segments={tasksByStatus} total={153} label="Total"/>
            <div className="tp-legend">
              {tasksByStatus.map(s => (
                <div key={s.label} className="tp-legend-item">
                  <span className="tp-legend-dot" style={{ background: s.color }}/>
                  <span className="tp-legend-label">{s.label}</span>
                  <span className="tp-legend-pct">{s.percent}% ({s.count})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tasks by Priority */}
        <div className="tp-card">
          <div className="tp-card-header-row">
            <h3 className="tp-card-title" style={{marginBottom:0}}>Tasks by Priority</h3>
            <a href="#" className="tp-card-link">View Full Report →</a>
          </div>
          <div style={{height:12}}/>
          <div className="tp-donut-row">
            <Donut segments={tasksByPriority} total={153} label="Total"/>
            <div className="tp-legend">
              {tasksByPriority.map(s => (
                <div key={s.label} className="tp-legend-item">
                  <span className="tp-legend-dot" style={{ background: s.color }}/>
                  <span className="tp-legend-label">{s.label}</span>
                  <span className="tp-legend-pct">{s.percent}% ({s.count})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tasks by Project */}
        <div className="tp-card">
          <div className="tp-card-header-row">
            <h3 className="tp-card-title" style={{marginBottom:0}}>Tasks by Project</h3>
            <a href="#" className="tp-card-link">View Full Report →</a>
          </div>
          <div style={{height:12}}/>
          <div className="tp-project-list">
            {tasksByProject.map(p => (
              <div key={p.name} className="tp-project-item">
                <div className="tp-project-item-top">
                  <span>{p.name}</span>
                  <span className="tp-project-count">{p.count}</span>
                </div>
                <div className="tp-project-bar-bg">
                  <div className="tp-project-bar-fill" style={{ width: `${(p.count / maxProject) * 100}%`, background: p.color }}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ SECTION 3 — Bottom 3-col row ══ */}
      <div className="tp-bottom-row">

        {/* My Tasks */}
        <div className="tp-card">
          <div className="tp-card-header-row">
            <h3 className="tp-card-title" style={{marginBottom:0}}>My Tasks</h3>
            <a href="#" className="tp-card-link">View All</a>
          </div>
          <div style={{height:8}}/>
          <div className="tp-mytasks-list">
            {myTasks.map(t => (
              <div key={t.id} className="tp-mytask-item">
                <div className="tp-mytask-left">
                  <div className="tp-mytask-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth={1.8} width={14} height={14}>
                      <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6M9 13h6M9 17h4"/>
                    </svg>
                  </div>
                  <div>
                    <p className="tp-mytask-name">{t.name}</p>
                    <p className="tp-mytask-project">{t.project}</p>
                  </div>
                </div>
                <div className="tp-mytask-right">
                  <span className="tp-badge" style={{ background: t.statusColor.bg, color: t.statusColor.text }}>{t.status}</span>
                  <span className="tp-mytask-date">{t.dueDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="tp-card">
          <div className="tp-card-header-row">
            <h3 className="tp-card-title" style={{marginBottom:0}}>Upcoming Tasks</h3>
            <a href="#" className="tp-card-link">View Calendar</a>
          </div>
          <div style={{height:8}}/>
          <div className="tp-upcoming-list">
            {upcomingTasks.map(t => (
              <div key={t.id} className="tp-upcoming-item">
                <div className="tp-upcoming-left">
                  <div className="tp-upcoming-icon">📋</div>
                  <div>
                    <p className="tp-upcoming-name">{t.name}</p>
                    <p className="tp-upcoming-project">{t.project}</p>
                  </div>
                </div>
                <div className="tp-upcoming-right">
                  <span className="tp-upcoming-date">{t.dueDate}</span>
                  {t.overdue
                    ? <span className="tp-upcoming-days tp-upcoming-days--overdue">Overdue</span>
                    : t.daysLeft <= 3
                      ? <span className="tp-upcoming-days tp-upcoming-days--soon">In {t.daysLeft} days</span>
                      : <span className="tp-upcoming-days tp-upcoming-days--normal">In {t.daysLeft} days</span>
                  }
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Overdue Tasks */}
        <div className="tp-card">
          <div className="tp-card-header-row">
            <h3 className="tp-card-title" style={{marginBottom:0}}>Overdue Tasks</h3>
            <a href="#" className="tp-card-link">View All</a>
          </div>
          <div style={{height:8}}/>
          <div className="tp-overdue-list">
            {overdueTasks.map(t => (
              <div key={t.id} className="tp-overdue-item">
                <div className="tp-overdue-left">
                  <div className="tp-overdue-dot"/>
                  <div>
                    <p className="tp-overdue-name">{t.name}</p>
                    <p className="tp-overdue-project">{t.project}</p>
                  </div>
                </div>
                <span className="tp-overdue-badge">{t.daysOverdue} days overdue</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ SECTION 4 — Insight row: Trend + Productivity + Top Performers ══ */}
      <div className="tp-insight-row">

        {/* Tasks Completion Trend */}
        <div className="tp-card">
          <div className="tp-card-header-row">
            <h3 className="tp-card-title" style={{marginBottom:0}}>Tasks Completion Trend</h3>
            <span className="tp-filter-pill">This Week ▾</span>
          </div>
          <div className="tp-trend-chart">
            <TrendChart data={taskCompletionTrend}/>
          </div>
          <div className="tp-trend-legend">
            <span className="tp-trend-legend-dot"/>
            <span>Completed Tasks</span>
          </div>
        </div>

        {/* Productivity Score */}
        <div className="tp-card">
          <div className="tp-card-header-row">
            <h3 className="tp-card-title" style={{marginBottom:0}}>Productivity Score</h3>
            <span className="tp-filter-pill">This Week ▾</span>
          </div>
          <div className="tp-gauge-wrap">
            <svg viewBox="0 0 120 80" width="160" height="106">
              <defs>
                <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#16a34a"/>
                  <stop offset="100%" stopColor="#4ade80"/>
                </linearGradient>
              </defs>
              {/* background arc */}
              <path d="M10,70 A50,50 0 0,1 110,70" fill="none" stroke="#f3f4f6" strokeWidth="14" strokeLinecap="round"/>
              {/* filled arc — 78% of 180deg */}
              <path d={`M10,70 A50,50 0 0,1 ${10 + 100 * Math.cos(Math.PI - (0.78 * Math.PI))},${70 - 100 * 0.5 * Math.sin(0.78 * Math.PI)}`}
                fill="none" stroke="url(#gaugeGrad)" strokeWidth="14" strokeLinecap="round"/>
              <text x="60" y="68" textAnchor="middle" fontSize="22" fontWeight="900" fill="#111827">78%</text>
              <text x="60" y="78" textAnchor="middle" fontSize="8" fill="#16a34a" fontWeight="700">Good</text>
            </svg>
            <p className="tp-gauge-sub">You are doing great! Keep up the good work.</p>
            <p className="tp-gauge-change">↑ {productivityScore.change}</p>
          </div>
        </div>

        {/* Top Performers */}
        <div className="tp-card">
          <div className="tp-card-header-row">
            <h3 className="tp-card-title" style={{marginBottom:0}}>Top Performers</h3>
            <span className="tp-filter-pill">This Week ▾</span>
          </div>
          <div style={{height:8}}/>
          <div className="tp-performers-list">
            {topTaskPerformers.map(p => (
              <div key={p.name} className="tp-performer-item">
                <span className="tp-performer-av" style={{ background: p.bg, color: p.col }}>{p.avatar}</span>
                <div className="tp-performer-info">
                  <div className="tp-performer-top">
                    <span className="tp-performer-name">{p.name}</span>
                    <span className="tp-performer-tasks">{p.tasks} Tasks</span>
                  </div>
                  <div className="tp-performer-bar">
                    <div className="tp-performer-fill" style={{ width: `${p.percent}%` }}/>
                  </div>
                </div>
                <span className="tp-performer-pct">{p.percent}%</span>
              </div>
            ))}
          </div>
          <a href="#" className="tp-view-all-link">View Full Leaderboard →</a>
        </div>
      </div>

      {/* ══ CTA Banner ══ */}
      <div className="tp-cta-banner">
        <div className="tp-cta-text">
          <p className="tp-cta-title">Plan, prioritize and achieve more!</p>
          <p className="tp-cta-sub">Create new tasks, set deadlines and stay on top of your work.</p>
        </div>
        <div className="tp-cta-actions">
          <button className="tp-btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} width={14} height={14}>
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add New Task
          </button>
          <button className="tp-btn-outline">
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
      <footer className="tp-footer">
        <div className="tp-footer-top">
          <div className="tp-footer-brand">
            <div className="tp-footer-brand-row">
              <img src="/logo.png" alt="Logo" className="tp-footer-logo"/>
              <div>
                <p className="tp-footer-name">Wisdom<span className="tp-footer-red">Quantums</span></p>
                <p className="tp-footer-pvt">Solution Pvt. Ltd.</p>
              </div>
            </div>
            <p className="tp-footer-desc">Your all-in-one CRM to manage leads, clients, projects, services and grow your business efficiently.</p>
            <div className="tp-footer-socials">
              {["f","t","in","ig"].map(s => <a key={s} href="#" className="tp-footer-social">{s}</a>)}
            </div>
          </div>
          {[
            { title: "Quick Links", items: footerTasks.quickLinks },
            { title: "Services",    items: footerTasks.services   },
            { title: "Support",     items: footerTasks.support    },
          ].map(col => (
            <div key={col.title} className="tp-footer-col">
              <p className="tp-footer-col-title">{col.title}</p>
              {col.items.map(l => <a key={l} href="#" className="tp-footer-col-link">{l}</a>)}
            </div>
          ))}
          <div className="tp-footer-col">
            <p className="tp-footer-col-title">Contact Us</p>
            <p className="tp-footer-contact">📞 {footerTasks.contact.phone1}</p>
            <p className="tp-footer-contact">📞 {footerTasks.contact.phone2}</p>
            <p className="tp-footer-contact">✉ {footerTasks.contact.email}</p>
            <p className="tp-footer-contact">📍 {footerTasks.contact.address}</p>
          </div>
        </div>
        <div className="tp-footer-bottom">
          <p>© 2026 WisdomQuantums Solution Pvt. Ltd. All rights reserved.</p>
          <p>Made with ❤️ for better business</p>
        </div>
      </footer>

    </div>
  );
}
