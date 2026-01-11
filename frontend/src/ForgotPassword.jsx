import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiFetch } from "./api";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [step, setStep] = useState(1); // 1: Email, 2: OTP + New Password
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // --- Backend Logic (Strictly Preserved) ---
    const handleSendCode = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");
        setLoading(true);

        try {
            await apiFetch("/forgot-password", {
                method: "POST",
                body: JSON.stringify({ email }),
            });
            setStep(2);
            setMessage("Reset code sent to your email.");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");
        setLoading(true);

        try {
            await apiFetch("/reset-password", {
                method: "POST",
                body: JSON.stringify({ email, otp, new_password: newPassword }),
            });
            alert("Password reset successfully. Please login.");
            navigate("/login");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            {/* Ambient Background Glow */}
            <div style={styles.glowSpot}></div>

            <div style={styles.card}>
                {/* Header */}
                <div style={styles.header}>
                    <div style={styles.logoIcon}>
                        <KeyIcon />
                    </div>
                    <h2 style={styles.title}>Reset Password</h2>
                    <p style={styles.subtitle}>
                        {step === 1 
                            ? "Enter your email to receive a recovery code." 
                            : "Enter the code sent to your email."}
                    </p>
                </div>

                {/* Feedback Messages */}
                {error && (
                    <div style={styles.errorBox}>
                        <AlertIcon />
                        <span>{error}</span>
                    </div>
                )}
                {message && !error && (
                    <div style={styles.successBox}>
                        <CheckIcon />
                        <span>{message}</span>
                    </div>
                )}

                {/* Step 1: Email Form */}
                {step === 1 ? (
                    <form onSubmit={handleSendCode}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Email Address</label>
                            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                <div style={styles.inputIcon}><MailIcon /></div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    placeholder="name@example.com"
                                    style={styles.input}
                                    onFocus={(e) => e.target.style.borderColor = '#10b981'}
                                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                                />
                            </div>
                        </div>
                        <button 
                            type="submit" 
                            disabled={loading} 
                            style={styles.button}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            {loading ? "Sending..." : "Send Reset Code"}
                        </button>
                    </form>
                ) : (
                    /* Step 2: OTP & New Password Form */
                    <form onSubmit={handleResetPassword}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Reset Code (OTP)</label>
                            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                <div style={styles.inputIcon}><HashIcon /></div>
                                <input
                                    type="text"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    required
                                    placeholder="6-digit code"
                                    style={{...styles.input, letterSpacing: '2px'}}
                                    onFocus={(e) => e.target.style.borderColor = '#10b981'}
                                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                                />
                            </div>
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>New Password</label>
                            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                <div style={styles.inputIcon}><LockIcon /></div>
                                <input
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    required
                                    placeholder="Min 6 chars"
                                    style={styles.input}
                                    onFocus={(e) => e.target.style.borderColor = '#10b981'}
                                    onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                                />
                            </div>
                        </div>
                        <button 
                            type="submit" 
                            disabled={loading} 
                            style={styles.button}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            {loading ? "Resetting..." : "Confirm New Password"}
                        </button>
                    </form>
                )}

                {/* Footer Link */}
                <div style={styles.footer}>
                    <Link 
                        to="/login" 
                        style={styles.backLink}
                        onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                        onMouseLeave={(e) => e.currentTarget.style.color = '#10b981'}
                    >
                        <ArrowLeftIcon /> Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
}

// --- Icons ---
const KeyIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path></svg>;
const MailIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>;
const LockIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>;
const HashIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="9" x2="20" y2="9"></line><line x1="4" y1="15" x2="20" y2="15"></line><line x1="10" y1="3" x2="8" y2="21"></line><line x1="16" y1="3" x2="14" y2="21"></line></svg>;
const AlertIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>;
const CheckIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;
const ArrowLeftIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px'}}><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>;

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
        maxWidth: "400px",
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
    inputIcon: {
        position: "absolute",
        left: "14px",
        zIndex: 10,
        display: "flex",
        alignItems: "center",
    },
    input: {
        width: "100%",
        padding: "12px 16px 12px 42px", // Left padding for icon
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
    successBox: {
        background: "rgba(6, 95, 70, 0.08)",
        border: "1px solid rgba(6, 95, 70, 0.2)",
        color: "#065F46",
        padding: "12px",
        borderRadius: "8px",
        fontSize: "0.9rem",
        marginBottom: "20px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        justifyContent: "center",
    },
    footer: {
        textAlign: "center",
        marginTop: "20px",
        paddingTop: "20px",
        borderTop: "1px solid rgba(255,255,255,0.05)",
    },
    backLink: {
        color: "#065F46",
        fontSize: "0.9rem",
        textDecoration: "none",
        fontWeight: "500",
        display: "inline-flex",
        alignItems: "center",
        transition: "color 0.2s",
    }
};