import { useState } from "react";
import { apiFetch } from "./api";

export default function Signup({ onSwitchToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");

  const [step, setStep] = useState(1); // 1: Register, 2: OTP
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // --- Backend Logic (Exact Preservation) ---
  const register = async () => {
    setError("");
    setLoading(true);
    try {
      await apiFetch("/register", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setStep(2);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const verify = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await apiFetch("/verify-email", {
        method: "POST",
        body: JSON.stringify({ email, otp }),
      });

      // Auto-login
      localStorage.setItem("token", data.token);
      window.location.href = "/dashboard";
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* Ambient Background Glow */}
      <div style={styles.glowSpot}></div>

      <div style={styles.card}>
        
        {/* Step 1: Registration UI */}
        {step === 1 && (
          <>
            <div style={styles.header}>
              <div style={styles.logoIcon}>
                <UserIcon />
              </div>
              <h2 style={styles.title}>Create Account</h2>
              <p style={styles.subtitle}>Join the secure decentralized voting network.</p>
            </div>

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
                placeholder="Create a strong password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={styles.input}
                onFocus={(e) => e.target.style.borderColor = '#10b981'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            </div>

            <button 
              onClick={register} 
              disabled={loading}
              style={styles.button}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              {loading ? "Processing..." : "Next: Verify Email"}
            </button>
          </>
        )}

        {/* Step 2: OTP Verification UI */}
        {step === 2 && (
          <>
            <div style={styles.header}>
              <div style={styles.logoIcon}>
                <ShieldIcon />
              </div>
              <h2 style={styles.title}>Verify Email</h2>
              <p style={styles.subtitle}>
                We sent a 6-digit code to <br />
                <span style={{ color: "#10b981", fontWeight: "600" }}>{email}</span>
              </p>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Verification Code</label>
              <input
                placeholder="000000"
                value={otp}
                onChange={e => setOtp(e.target.value)}
                maxLength={6}
                style={{...styles.input, textAlign: 'center', letterSpacing: '0.5em', fontSize: '1.2rem', padding: '14px'}}
                onFocus={(e) => e.target.style.borderColor = '#10b981'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
            </div>

            <button 
              onClick={verify} 
              disabled={loading}
              style={styles.button}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              {loading ? "Verifying..." : "Verify & Login"}
            </button>

            <button
              onClick={() => setStep(1)}
              disabled={loading}
              style={styles.secondaryButton}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            >
              Back to details
            </button>
          </>
        )}

        {/* Error Message */}
        {error && (
            <div style={styles.errorBox}>
                <AlertIcon />
                <span>{error}</span>
            </div>
        )}

        {/* Login Switch */}
        <p style={styles.footerText}>
          Already have an account?{" "}
          <button 
            onClick={onSwitchToLogin} 
            style={styles.textButton}
            onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#10b981'}
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
}

// --- Icons ---
const UserIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>
);
const ShieldIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>
);
const AlertIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
);

// --- Styles (Matching Login) ---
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
  secondaryButton: {
    width: "100%",
    padding: "12px",
    background: "transparent",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    color: "#fff",
    borderRadius: "10px",
    fontSize: "0.9rem",
    fontWeight: "500",
    cursor: "pointer",
    transition: "background 0.2s ease",
    marginBottom: "10px",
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