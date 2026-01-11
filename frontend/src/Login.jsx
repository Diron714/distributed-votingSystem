import { useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "./api";

export default function Login({ onLogin, onSwitchToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // --- Logic remains exactly the same ---
  const login = async () => {
    setError("");
    try {
      const data = await apiFetch("/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      localStorage.setItem("token", data.token);
      onLogin();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div style={styles.container}>
      {/* Ambient Background Glow */}
      <div style={styles.glowSpot}></div>

      <div style={styles.card}>
        {/* Header Section */}
        <div style={styles.header}>
            <div style={styles.logoIcon}>
                <LockIcon />
            </div>
            <h2 style={styles.title}>Welcome Back</h2>
            <p style={styles.subtitle}>Enter your credentials to access the secure voting terminal.</p>
        </div>

        {/* Input Fields */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>Email Address</label>
          <input
            placeholder="name@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={styles.input}
            onFocus={(e) => e.target.style.borderColor = '#10b981'}
            onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={styles.input}
            onFocus={(e) => e.target.style.borderColor = '#10b981'}
            onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
          />
        </div>

        {/* Forgot Password Link */}
        <div style={styles.forgotContainer}>
          <Link to="/forgot-password" style={styles.link}>
            Forgot password?
          </Link>
        </div>

        {/* Login Button */}
        <button 
            onClick={login} 
            style={styles.button}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
            Sign In
        </button>

        {/* Error Message */}
        {error && (
            <div style={styles.errorBox}>
                <AlertIcon />
                <span>{error}</span>
            </div>
        )}

        {/* Signup Switch */}
        <p style={styles.footerText}>
          Don’t have an account?{" "}
          <button 
            onClick={onSwitchToSignup} 
            style={styles.textButton}
            onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#10b981'}
          >
            Create Account
          </button>
        </p>
      </div>
    </div>
  );
}

// --- Icons ---
const LockIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
);
const AlertIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
);

// --- Styles ---
const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#0a0a0a",
    fontFamily: "'Inter', sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  glowSpot: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "600px",
    height: "600px",
    background: "radial-gradient(circle, rgba(6, 95, 70, 0.03) 0%, rgba(0,0,0,0) 70%)",
    filter: "blur(60px)",
    pointerEvents: "none",
    zIndex: 0,
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    background: "rgba(255, 255, 255, 0.03)",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    backdropFilter: "blur(12px)",
    padding: "40px",
    borderRadius: "24px",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
    zIndex: 1,
  },
  header: {
    textAlign: "center",
    marginBottom: "30px",
  },
  logoIcon: {
    background: "rgba(6, 95, 70, 0.08)",
    width: "48px",
    height: "48px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 20px auto",
  },
  title: {
    color: "#fff",
    fontSize: "1.75rem",
    fontWeight: "700",
    marginBottom: "8px",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    color: "#9ca3af",
    fontSize: "0.95rem",
    lineHeight: "1.5",
  },
  inputGroup: {
    marginBottom: "20px",
  },
  label: {
    display: "block",
    color: "#d1d5db",
    fontSize: "0.9rem",
    fontWeight: "500",
    marginBottom: "8px",
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    background: "rgba(0, 0, 0, 0.2)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "10px",
    color: "#fff",
    fontSize: "1rem",
    outline: "none",
    transition: "border-color 0.2s ease",
  },
  forgotContainer: {
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: "24px",
  },
  link: {
    color: "#065F46",
    fontSize: "0.875rem",
    textDecoration: "none",
    fontWeight: "500",
  },
  button: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #065F46 0%, #047857 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "transform 0.2s ease",
    marginBottom: "20px",
  },
  errorBox: {
    background: "rgba(239, 68, 68, 0.1)",
    border: "1px solid rgba(239, 68, 68, 0.2)",
    color: "#ef4444",
    padding: "12px",
    borderRadius: "8px",
    fontSize: "0.9rem",
    marginBottom: "20px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    justifyContent: "center",
  },
  footerText: {
    textAlign: "center",
    fontSize: "0.9rem",
    color: "#9ca3af",
    marginTop: "10px",
  },
  textButton: {
    background: "none",
    border: "none",
    color: "#065F46",
    fontWeight: "600",
    cursor: "pointer",
    padding: "0 0 0 4px",
    fontSize: "0.9rem",
    transition: "color 0.2s",
  }
};