import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../../shared/context/AuthContext";
import { loginRequest } from "../../../shared/api/authApi";
import "./Login.css";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe]     = useState(false);
  const [email, setEmail]               = useState("");
  const [password, setPassword]         = useState("");
  const [loading, setLoading]           = useState(false);
  const [error, setError]               = useState("");

  const { saveAuth, isLoggedIn, user }  = useAuth();
  const navigate   = useNavigate();
  const location   = useLocation();

  // If already logged in, redirect to correct dashboard
  if (isLoggedIn && user) {
    const dest = user.role === "super_admin" ? "/dashboard" : "/customer/dashboard";
    navigate(dest, { replace: true });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { token, user: loggedUser } = await loginRequest(email, password);
      saveAuth(token, loggedUser);

      // Redirect to intended page or role-based dashboard
      const from = location.state?.from?.pathname;
      if (from && from !== "/login") {
        navigate(from, { replace: true });
      } else {
        navigate(loggedUser.role === "super_admin" ? "/dashboard" : "/customer/dashboard", { replace: true });
      }
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-root">
      <div className="login-bg" />

      <div className="login-body">
        {/* ── LEFT ── */}
        <div className="login-left">
          <img src="/logo.png" alt="WisdomQuantums" className="left-logo" />
          <h1 className="brand-name">Wisdom<span className="red">Quantums</span></h1>
          <p className="brand-sub">Solution Pvt. Ltd.</p>
          <div className="brand-line">
            <span className="line-long" /><span className="line-short" />
          </div>
          <h2 className="tagline-1">One CRM.</h2>
          <h2 className="tagline-2">Every Connection.</h2>
          <p className="brand-desc">
            Manage your leads, clients, projects, services and business
            operations efficiently in one secure platform.
          </p>
          <div className="features">
            <FeatureItem
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>}
              title="Client Management"
              desc="Organize and manage all your clients and leads in one place."
            />
            <FeatureItem
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></svg>}
              title="Project Tracking"
              desc="Track tasks, milestones and project progress in real-time."
            />
            <FeatureItem
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>}
              title="Secure & Reliable"
              desc="Enterprise-grade security to keep your data safe."
            />
          </div>

          {/* Credential hint box */}
          <div className="demo-creds">
            <p className="demo-creds-title">🔑 Demo Credentials</p>
            <div className="demo-creds-row">
              <span className="demo-creds-role">Super Admin</span>
              <code>admin@wisdomquantums.com</code>
              <code>Admin@1234</code>
            </div>
            <div className="demo-creds-row">
              <span className="demo-creds-role">Customer</span>
              <code>abc@abcpvtltd.com</code>
              <code>Customer@1234</code>
            </div>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="login-right">
          <div className="login-card">
            <img src="/logo.png" alt="Logo" className="card-logo" />
            <h2 className="card-title">Welcome <span className="red">Back!</span></h2>
            <p className="card-sub">Sign in to access your account</p>

            {/* Error alert */}
            {error && (
              <div className="login-error">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={15} height={15}>
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="card-form">
              {/* Email */}
              <div className="input-wrap">
                <svg className="input-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(""); }}
                  className="input-field"
                  required
                  autoComplete="email"
                  disabled={loading}
                />
              </div>

              {/* Password */}
              <div className="input-wrap">
                <svg className="input-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(""); }}
                  className="input-field"
                  required
                  autoComplete="current-password"
                  disabled={loading}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="eye-btn" aria-label="Toggle password">
                  {showPassword ? (
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Remember / Forgot */}
              <div className="remember-row">
                <label className="remember-label">
                  <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="remember-check" />
                  <span>Remember me</span>
                </label>
                <a href="#" className="forgot-link">Forgot Password?</a>
              </div>

              {/* Submit */}
              <button type="submit" className="signin-btn" disabled={loading}>
                {loading ? (
                  <>
                    <span className="btn-spinner" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    <span>Sign In</span>
                    <svg className="arrow-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </>
                )}
              </button>
            </form>

            {/* divider */}
            <div className="divider">
              <span className="divider-line" />
              <span className="divider-text">or continue with</span>
              <span className="divider-line" />
            </div>

            {/* Google */}
            <button className="google-btn" disabled={loading}>
              <svg className="google-icon" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
              Sign in with Google
            </button>

            {/* security badge */}
            <div className="security-badge">
              <div className="shield-wrap">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div>
                <p className="badge-title">Secure • Private • Protected</p>
                <p className="badge-sub">Your data is safe with us</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="login-footer">
        © 2026{" "}
        <a href="#" className="footer-link">WisdomQuantums Solution Pvt. Ltd.</a>
        {" "}All rights reserved.
      </footer>
    </div>
  );
}

function FeatureItem({ icon, title, desc }) {
  return (
    <div className="feature-item">
      <div className="feature-icon-wrap">{icon}</div>
      <div>
        <p className="feature-title">{title}</p>
        <p className="feature-desc">{desc}</p>
      </div>
    </div>
  );
}
