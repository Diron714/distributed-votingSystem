import { useNavigate } from "react-router-dom";

// Premium Icons
const DashboardIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7"></rect>
        <rect x="14" y="3" width="7" height="7"></rect>
        <rect x="14" y="14" width="7" height="7"></rect>
        <rect x="3" y="14" width="7" height="7"></rect>
    </svg>
);

const ElectionIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path>
        <path d="M3 7v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7"></path>
        <path d="M12 7v7"></path>
        <path d="M12 18h.01"></path>
    </svg>
);

const NodeIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
        <line x1="6" y1="6" x2="6.01" y2="6"></line>
        <line x1="6" y1="18" x2="6.01" y2="18"></line>
    </svg>
);

const LogsIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line>
        <polyline points="10 9 9 9 8 9"></polyline>
    </svg>
);

const LogoutIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
        <polyline points="16 17 21 12 16 7"></polyline>
        <line x1="21" y1="12" x2="9" y2="12"></line>
    </svg>
);

export default function Sidebar({ activePage, onNavigate, onLogout }) {
    const navigate = useNavigate();

    const menu = [
        { id: "dashboard", label: "Dashboard", icon: DashboardIcon },
        { id: "elections", label: "Elections", icon: ElectionIcon },
        { id: "nodes", label: "Node Health", icon: NodeIcon },
        { id: "logs", label: "Audit Logs", icon: LogsIcon },
    ];

    return (
        <div style={{
            width: "var(--sidebar-width)",
            background: "rgba(15, 15, 15, 0.95)",
            backdropFilter: "blur(20px)",
            borderRight: "1px solid rgba(255, 255, 255, 0.08)",
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            left: 0, 
            top: 0,
            zIndex: 100,
            boxShadow: "4px 0 24px rgba(0, 0, 0, 0.5)"
        }}>
            <div style={{
                height: "var(--header-height)",
                display: "flex",
                alignItems: "center",
                padding: "0 1.5rem",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                background: "rgba(6, 95, 70, 0.05)"
            }}>
                <div style={{
                    width: 40, 
                    height: 40, 
                    background: "linear-gradient(135deg, #065F46 0%, #047857 100%)", 
                    borderRadius: 10, 
                    marginRight: "0.75rem",
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center", 
                    color: "#000", 
                    fontWeight: "bold",
                    fontSize: "1.2rem",
                    boxShadow: "0 4px 16px rgba(6, 95, 70, 0.25)"
                }}>V</div>
                <span style={{ 
                    fontWeight: 700, 
                    fontSize: "1.125rem", 
                    color: "#fff",
                    letterSpacing: "-0.5px"
                }}>VotingSys</span>
            </div>

            <nav style={{ padding: "1.5rem 1rem", flex: 1, overflowY: "auto" }}>
                <div style={{ 
                    paddingLeft: "0.75rem", 
                    marginBottom: "1rem", 
                    textTransform: "uppercase", 
                    fontSize: "0.7rem", 
                    fontWeight: 700,
                    color: "rgba(255, 255, 255, 0.4)",
                    letterSpacing: "1px"
                }}>
                    Admin Console
                </div>
                {menu.map(item => {
                    const IconComponent = item.icon;
                    const isActive = activePage === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onNavigate ? onNavigate(item.id) : null}
                            style={{
                                width: "100%",
                                justifyContent: "flex-start",
                                background: isActive 
                                    ? "linear-gradient(135deg, rgba(6, 95, 70, 0.15) 0%, rgba(6, 95, 70, 0.08) 100%)" 
                                    : "transparent",
                                color: isActive ? "#065F46" : "rgba(255, 255, 255, 0.7)",
                                marginBottom: "0.5rem",
                                border: isActive ? "1px solid rgba(6, 95, 70, 0.25)" : "1px solid transparent",
                                textAlign: "left",
                                padding: "0.75rem 1rem",
                                borderRadius: "10px",
                                fontWeight: isActive ? 600 : 500,
                                transition: "all 0.3s ease",
                                display: "flex",
                                alignItems: "center",
                                gap: "0.75rem"
                            }}
                            onMouseEnter={(e) => {
                                if (!isActive) {
                                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
                                    e.currentTarget.style.color = "#fff";
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isActive) {
                                    e.currentTarget.style.background = "transparent";
                                    e.currentTarget.style.color = "rgba(255, 255, 255, 0.7)";
                                }
                            }}
                        >
                            <IconComponent />
                            {item.label}
                        </button>
                    );
                })}
            </nav>

            <div style={{ 
                padding: "1rem", 
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                background: "rgba(0, 0, 0, 0.2)"
            }}>
                <button 
                    className="outline" 
                    onClick={onLogout} 
                    style={{ 
                        width: "100%", 
                        justifyContent: "flex-start",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem"
                    }}
                >
                    <LogoutIcon />
                    Logout
                </button>
            </div>
        </div>
    );
}
