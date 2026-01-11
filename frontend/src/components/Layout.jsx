import { useNavigate } from "react-router-dom";

import Sidebar from "./Sidebar";

export default function Layout({ children, role, activePage, onNavigate }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    const isAdmin = role === "Admin" || role === "ADMIN";

    if (isAdmin) {
        return (
            <div style={{ 
                minHeight: "100vh", 
                background: "#0a0a0a",
                position: "relative",
                overflow: "hidden"
            }}>
                {/* Ambient background glow */}
                <div style={{
                    position: "absolute",
                    top: "-20%",
                    right: "-10%",
                    width: "800px",
                    height: "800px",
                    background: "radial-gradient(circle, rgba(6, 95, 70, 0.03) 0%, rgba(0,0,0,0) 70%)",
                    filter: "blur(100px)",
                    pointerEvents: "none",
                    zIndex: 0
                }}></div>
                <Sidebar
                    activePage={activePage || "dashboard"}
                    onNavigate={onNavigate}
                    onLogout={handleLogout}
                />
                <main style={{
                    marginLeft: "var(--sidebar-width)",
                    padding: "2rem",
                    minHeight: "100vh",
                    boxSizing: "border-box",
                    position: "relative",
                    zIndex: 1
                }}>
                    {children}
                </main>
            </div>
        );
    }

    // Voter / Public Layout
    return (
        <div style={{ 
            minHeight: "100vh", 
            display: "flex", 
            flexDirection: "column",
            background: "#0a0a0a",
            position: "relative"
        }}>
            {/* Ambient background glow */}
            <div style={{
                position: "absolute",
                top: "-20%",
                right: "-10%",
                width: "600px",
                height: "600px",
                background: "radial-gradient(circle, rgba(16, 185, 129, 0.05) 0%, rgba(0,0,0,0) 70%)",
                filter: "blur(80px)",
                pointerEvents: "none",
                zIndex: 0
            }}></div>
            
            <nav style={{
                background: "rgba(20, 20, 20, 0.8)",
                backdropFilter: "blur(12px)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                padding: "0 2rem",
                height: "var(--header-height)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
                position: "relative",
                zIndex: 10
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <div style={{
                        width: 40, 
                        height: 40, 
                        background: "linear-gradient(135deg, #065F46 0%, #047857 100%)", 
                        borderRadius: 10,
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
                        fontSize: "1.25rem", 
                        color: "#fff",
                        letterSpacing: "-0.5px"
                    }}>VotingSys</span>

                    {role && <span className="badge active" style={{ fontSize: "0.75rem" }}>
                        {role} Portal
                    </span>}
                </div>

                <div>
                    {role ? (
                        <button className="outline" onClick={handleLogout}>Logout</button>
                    ) : (
                        <button className="secondary" onClick={() => navigate("/login")}>Login</button>
                    )}
                </div>
            </nav>

            <main className="container" style={{ 
                flex: 1, 
                marginTop: "2rem",
                position: "relative",
                zIndex: 1
            }}>
                {children}
            </main>
        </div>
    );
}
