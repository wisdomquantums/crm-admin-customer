import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./shared/context/AuthContext";
import ProtectedRoute from "./shared/components/auth/ProtectedRoute";
import Login from "./features/admin/pages/Login";
import AdminLayout from "./features/admin/components/AdminLayout";
import Dashboard from "./features/admin/pages/Dashboard";
import LeadsPage from "./features/admin/pages/LeadsPage";
import ClientsPage from "./features/admin/pages/ClientsPage";
import ContactsPage from "./features/admin/pages/ContactsPage";
import FollowupsPage from "./features/admin/pages/FollowupsPage";
import ProjectsPage from "./features/admin/pages/ProjectsPage";
import TasksPage from "./features/admin/pages/TasksPage";
import CustomerLayout from "./features/customer/components/CustomerLayout";
import CustomerDashboard from "./features/customer/pages/CustomerDashboard";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<Login />} />

          {/* ── Admin Routes (super_admin only) ── */}
          <Route
            element={
              <ProtectedRoute role="super_admin">
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/leads" element={<LeadsPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/followups" element={<FollowupsPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/tasks" element={<TasksPage />} />
            <Route path="/milestones" element={<PlaceholderPage title="Milestones" />} />
            <Route path="/timesheet" element={<PlaceholderPage title="Timesheet" />} />
            <Route path="/services" element={<PlaceholderPage title="Services" />} />
            <Route path="/client-services" element={<PlaceholderPage title="Client Services" />} />
            <Route path="/invoices" element={<PlaceholderPage title="Invoices" />} />
            <Route path="/payments" element={<PlaceholderPage title="Payments" />} />
            <Route path="/messages" element={<PlaceholderPage title="Messages" />} />
            <Route path="/notifications" element={<PlaceholderPage title="Notifications" />} />
            <Route path="/tickets" element={<PlaceholderPage title="Tickets" />} />
            <Route path="/reports" element={<PlaceholderPage title="Reports & Analytics" />} />
            <Route path="/users" element={<PlaceholderPage title="Users" />} />
            <Route path="/roles" element={<PlaceholderPage title="Roles & Permissions" />} />
            <Route path="/settings" element={<PlaceholderPage title="Settings" />} />
          </Route>

          {/* ── Customer Routes (customer only) ── */}
          <Route
            path="/customer"
            element={
              <ProtectedRoute role="customer">
                <CustomerLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/customer/dashboard" replace />} />
            <Route path="dashboard" element={<CustomerDashboard />} />
            <Route path="projects" element={<PlaceholderPage title="My Projects" />} />
            <Route path="timeline" element={<PlaceholderPage title="Project Timeline" />} />
            <Route path="tasks" element={<PlaceholderPage title="Tasks & Progress" />} />
            <Route path="milestones" element={<PlaceholderPage title="Milestones" />} />
            <Route path="deliverables" element={<PlaceholderPage title="Deliverables" />} />
            <Route path="services" element={<PlaceholderPage title="My Services" />} />
            <Route path="renewals" element={<PlaceholderPage title="Renewals" />} />
            <Route path="invoices" element={<PlaceholderPage title="Invoices" />} />
            <Route path="payments" element={<PlaceholderPage title="Payments" />} />
            <Route path="payment-history" element={<PlaceholderPage title="Payment History" />} />
            <Route path="messages" element={<PlaceholderPage title="Messages" />} />
            <Route path="tickets" element={<PlaceholderPage title="Support Tickets" />} />
            <Route path="notifications" element={<PlaceholderPage title="Notifications" />} />
            <Route path="profile" element={<PlaceholderPage title="My Profile" />} />
            <Route path="settings" element={<PlaceholderPage title="Settings" />} />
          </Route>

          {/* Fallback → login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

function PlaceholderPage({ title }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "center",
      height: "60vh", flexDirection: "column", gap: 12,
      color: "#6b7280", fontFamily: "Inter, sans-serif",
    }}>
      <div style={{
        width: 64, height: 64, borderRadius: 16, background: "#f3f4f6",
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28,
      }}>🚧</div>
      <p style={{ fontSize: "1.1rem", fontWeight: 700, color: "#374151" }}>{title}</p>
      <p style={{ fontSize: "0.85rem" }}>This page is coming soon.</p>
    </div>
  );
}
