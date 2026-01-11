import { useNavigate } from "react-router-dom";

export default function LandingPage() {
    const navigate = useNavigate();

    return (
        <div style={styles.container}>
            {/* Background Ambient Glow (Subtle) */}
            <div style={styles.glowSpot}></div>

            {/* Navbar */}
            <nav style={styles.nav}>
                <div style={styles.logoContainer}>
                    <LockIcon />
                    <span style={styles.logoText}>SecureVote</span>
                </div>
                <div style={styles.navLinks}>
                    <span style={styles.navItem}>Features</span>
                    <span style={styles.navItem}>About</span>
                    <span style={styles.navItem}>Contact</span>
                </div>
            </nav>

            {/* Main Content */}
            <div style={styles.heroSection}>
                
                {/* Left Side: Text */}
                <div style={styles.heroText}>
                    <div style={styles.pill}>
                        <span style={styles.pillDot}></span> Secure & Distributed
                    </div>
                    
                    <h1 style={styles.heading}>
                        The Future of <br />
                        <span style={styles.highlightText}>Digital Democracy</span>
                    </h1>
                    
                    <p style={styles.subHeading}>
                        Experience a voting system built on transparency. 
                        End-to-end encryption meets modern design for a 
                        tamper-proof election process.
                    </p>

                    <div style={styles.buttonRow}>
                        <button 
                            onClick={() => navigate("/login")}
                            style={styles.primaryBtn}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            Login to Vote
                        </button>
                        <button 
                            onClick={() => navigate("/signup")}
                            style={styles.secondaryBtn}
                            onMouseEnter={(e) => e.currentTarget.style.borderColor = '#065F46'}
                            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
                        >
                            Create Account
                        </button>
                    </div>

                    <div style={styles.statRow}>
                        <div>
                            <h4 style={styles.statNumber}>100%</h4>
                            <p style={styles.statLabel}>Secure</p>
                        </div>
                        <div style={styles.statDivider}></div>
                        <div>
                            <h4 style={styles.statNumber}>Real-time</h4>
                            <p style={styles.statLabel}>Updates</p>
                        </div>
                    </div>
                </div>

                {/* Right Side: Image */}
                <div style={styles.heroImageContainer}>
                    <div style={styles.imageCard}>
                        {/* Using a high-quality abstract tech image */}
                        <img 
                            src="https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=1000&q=80" 
                            alt="Secure Voting Abstract" 
                            style={styles.heroImage} 
                        />
                        <div style={styles.floatingCard}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                                <div style={{ width: '8px', height: '8px', background: '#065F46', borderRadius: '50%' }}></div>
                                <span style={{ fontSize: '0.8rem', color: '#ccc' }}>System Status</span>
                            </div>
                            <div style={{ fontWeight: '600', fontSize: '1rem' }}>Encryption Active</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Strip */}
            <div style={styles.featureStrip}>
                <div style={styles.featureItem}>
                    <ShieldIcon />
                    <div>
                        <h3 style={styles.featTitle}>Blockchain Integrity</h3>
                        <p style={styles.featDesc}>Tamper-proof ledger technology.</p>
                    </div>
                </div>
                <div style={styles.featureItem}>
                    <ChartIcon />
                    <div>
                        <h3 style={styles.featTitle}>Live Analytics</h3>
                        <p style={styles.featDesc}>Instant visual results.</p>
                    </div>
                </div>
                <div style={styles.featureItem}>
                    <BoltIcon />
                    <div>
                        <h3 style={styles.featTitle}>Fast & Scalable</h3>
                        <p style={styles.featDesc}>Built for high traffic.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// --- Icons (Premium Muted Green: #065F46) ---
const LockIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
);
const ShieldIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#065F46" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
);
const BoltIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#065F46" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
);
const ChartIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#065F46" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
);

// --- Premium Styles ---
const styles = {
    container: {
        minHeight: "100vh",
        background: "#0a0a0a", // Very dark grey, softer than pure black
        color: "#ffffff",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        overflowX: "hidden",
        position: "relative",
    },
    glowSpot: {
        position: "absolute",
        top: "-20%",
        right: "-10%",
        width: "600px",
        height: "600px",
        background: "radial-gradient(circle, rgba(6, 95, 70, 0.04) 0%, rgba(0,0,0,0) 60%)",
        filter: "blur(80px)",
        pointerEvents: "none",
    },
    nav: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "2rem 4rem",
        position: "relative",
        zIndex: 10,
    },
    logoContainer: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
    },
    logoText: {
        fontSize: "1.25rem",
        fontWeight: "700",
        letterSpacing: "-0.5px",
        color: "#fff",
    },
    navLinks: {
        display: "flex",
        gap: "30px",
        fontSize: "0.95rem",
        color: "#888",
    },
    navItem: {
        cursor: "pointer",
        transition: "color 0.2s",
    },
    heroSection: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "2rem 4rem",
        maxWidth: "1300px",
        margin: "0 auto",
        minHeight: "80vh",
        gap: "4rem",
        position: "relative",
        zIndex: 1,
    },
    heroText: {
        flex: 1,
        maxWidth: "600px",
    },
    pill: {
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        padding: "8px 16px",
        borderRadius: "50px",
        background: "rgba(255, 255, 255, 0.05)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        fontSize: "0.85rem",
        color: "#ccc",
        marginBottom: "2rem",
    },
    pillDot: {
        width: "6px",
        height: "6px",
        background: "#065F46",
        borderRadius: "50%",
        boxShadow: "0 0 10px rgba(6, 95, 70, 0.3)",
    },
    heading: {
        fontSize: "3.8rem",
        lineHeight: "1.1",
        fontWeight: "700",
        marginBottom: "1.5rem",
        letterSpacing: "-1.5px",
    },
    highlightText: {
        background: "linear-gradient(90deg, #fff 0%, #a7f3d0 100%)", // Soft white-to-light-green
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
    },
    subHeading: {
        fontSize: "1.1rem",
        color: "#9ca3af",
        lineHeight: "1.7",
        marginBottom: "2.5rem",
        maxWidth: "90%",
    },
    buttonRow: {
        display: "flex",
        gap: "1rem",
        marginBottom: "3rem",
    },
    primaryBtn: {
        padding: "16px 36px",
        borderRadius: "12px",
        border: "none",
        background: "linear-gradient(135deg, #065F46 0%, #047857 100%)",
        color: "#fff",
        fontSize: "1rem",
        fontWeight: "600",
        cursor: "pointer",
        transition: "all 0.3s ease",
        boxShadow: "0 4px 20px rgba(6, 95, 70, 0.2)",
    },
    secondaryBtn: {
        padding: "16px 36px",
        borderRadius: "12px",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        background: "transparent",
        color: "#fff",
        fontSize: "1rem",
        fontWeight: "600",
        cursor: "pointer",
        transition: "all 0.3s ease",
    },
    statRow: {
        display: "flex",
        alignItems: "center",
        gap: "2rem",
    },
    statNumber: {
        fontSize: "1.5rem",
        fontWeight: "700",
        marginBottom: "4px",
        color: "#fff",
    },
    statLabel: {
        fontSize: "0.9rem",
        color: "#6b7280",
    },
    statDivider: {
        width: "1px",
        height: "40px",
        background: "rgba(255,255,255,0.1)",
    },
    heroImageContainer: {
        flex: 1,
        display: "flex",
        justifyContent: "center",
        position: "relative",
    },
    imageCard: {
        position: "relative",
        borderRadius: "24px",
        overflow: "hidden",
        boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
        border: "1px solid rgba(255,255,255,0.1)",
    },
    heroImage: {
        width: "100%",
        maxWidth: "500px",
        height: "auto",
        display: "block",
        opacity: "0.9", // Slight transparency for blending
    },
    floatingCard: {
        position: "absolute",
        bottom: "30px",
        left: "-30px",
        background: "rgba(20, 20, 20, 0.8)",
        backdropFilter: "blur(12px)",
        padding: "16px 24px",
        borderRadius: "16px",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        minWidth: "180px",
    },
    featureStrip: {
        borderTop: "1px solid rgba(255,255,255,0.05)",
        background: "rgba(0,0,0,0.2)",
        padding: "3rem 4rem",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "2rem",
    },
    featureItem: {
        display: "flex",
        alignItems: "flex-start",
        gap: "1rem",
    },
    featTitle: {
        fontSize: "1.1rem",
        fontWeight: "600",
        marginBottom: "4px",
        color: "#fff",
    },
    featDesc: {
        fontSize: "0.9rem",
        color: "#6b7280",
        lineHeight: "1.4",
    },
};