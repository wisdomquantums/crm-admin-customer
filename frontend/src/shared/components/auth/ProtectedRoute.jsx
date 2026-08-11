import { Navigate, useLocation, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/**
 * ProtectedRoute
 * - If `children` is provided → wraps children (used for layout routes)
 * - Without children → renders <Outlet /> (not needed here since we pass children)
 * - Redirects to /login if unauthenticated
 * - Redirects to correct dashboard if wrong role
 */
export default function ProtectedRoute({ children, role }) {
  const { isLoggedIn, user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        height: "100vh", background: "#f3f4f6",
        fontFamily: "Inter, sans-serif", flexDirection: "column", gap: 12,
      }}>
        <div style={{
          width: 36, height: 36,
          border: "3px solid #e5e7eb",
          borderTopColor: "#e53e3e",
          borderRadius: "50%",
          animation: "spin 0.7s linear infinite",
        }} />
        <p style={{ fontSize: "0.88rem", color: "#6b7280" }}>Loading...</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (role && user.role !== role) {
    const redirect = user.role === "super_admin" ? "/dashboard" : "/customer/dashboard";
    return <Navigate to={redirect} replace />;
  }

  return children ?? <Outlet />;
}
