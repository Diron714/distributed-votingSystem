export default function Modal({ isOpen, onClose, title, children, actions }) {
    if (!isOpen) return null;

    return (
        <div style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            background: "rgba(0, 0, 0, 0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 50,
            backdropFilter: "blur(8px)",
            animation: "fadeIn 0.3s ease-out"
        }}>
            <div className="card" style={{
                width: "100%", 
                maxWidth: "500px",
                margin: "1rem",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.8)",
                padding: 0,
                overflow: "hidden",
                background: "rgba(20, 20, 20, 0.95)",
                border: "1px solid rgba(6, 95, 70, 0.2)",
                animation: "slideUp 0.3s ease-out"
            }}>
                <div style={{
                    padding: "1.5rem 1.75rem",
                    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                    display: "flex", 
                    justifyContent: "space-between", 
                    alignItems: "center",
                    background: "rgba(6, 95, 70, 0.05)"
                }}>
                    <h3 style={{ 
                        margin: 0, 
                        fontSize: "1.25rem",
                        fontWeight: 600,
                        color: "#fff"
                    }}>{title}</h3>
                    <button 
                        onClick={onClose} 
                        style={{
                            background: "transparent", 
                            border: "none", 
                            color: "rgba(255, 255, 255, 0.6)", 
                            padding: "4px 8px",
                            cursor: "pointer",
                            borderRadius: "6px",
                            fontSize: "1.5rem",
                            lineHeight: 1,
                            transition: "all 0.2s",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "32px",
                            height: "32px"
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                            e.currentTarget.style.color = "#fff";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.color = "rgba(255, 255, 255, 0.6)";
                        }}
                    >✕</button>
                </div>

                <div style={{ padding: "1.75rem" }}>
                    {children}
                </div>

                {actions && (
                    <div style={{
                        padding: "1.25rem 1.75rem",
                        background: "rgba(0, 0, 0, 0.2)",
                        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                        display: "flex", 
                        justifyContent: "flex-end", 
                        gap: "0.75rem"
                    }}>
                        {actions}
                    </div>
                )}
            </div>
        </div>
    );
}
