import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import "./AdminLayout.css";

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="admin-layout">
      <Sidebar collapsed={collapsed} onCollapse={() => setCollapsed((v) => !v)} />
      <div className="admin-main">
        <Topbar onMenuToggle={() => setCollapsed((v) => !v)} />
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
