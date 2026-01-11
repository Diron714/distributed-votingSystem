import { useState, useEffect } from "react";

export default function NodeStatus() {
    // Mock distributed nodes state
    const [nodes, setNodes] = useState([
        { id: 1, name: "Node-Alpha (Primary)", status: "active", latency: "12ms" },
        { id: 2, name: "Node-Beta", status: "syncing", latency: "45ms" },
        { id: 3, name: "Node-Gamma", status: "active", latency: "18ms" }
    ]);

    // Simulate subtle interactions
    useEffect(() => {
        const interval = setInterval(() => {
            setNodes(prev => prev.map(n => ({
                ...n,
                latency: Math.floor(Math.random() * 40 + 10) + "ms",
                status: Math.random() > 0.95 ? (n.status === "active" ? "syncing" : "active") : n.status
            })));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{
            background: "rgba(20, 20, 20, 0.7)",
            borderRadius: "24px",
            padding: "28px",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 12px 32px rgba(0, 0, 0, 0.5)"
        }}>
            <div style={{
                marginBottom: "1.5rem",
                paddingBottom: "1rem",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)"
            }}>
                <h3 style={{ 
                    textTransform: "uppercase", 
                    letterSpacing: "0.1em", 
                    color: "rgba(255, 255, 255, 0.6)",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    margin: 0
                }}>
                    Network Status
                </h3>
            </div>

            <div style={{ display: "grid", gap: "1rem" }}>
                {nodes.map(node => (
                    <div key={node.id} style={{
                        padding: "1.25rem",
                        background: "rgba(0, 0, 0, 0.3)",
                        borderRadius: "16px",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        transition: "all 0.3s ease"
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "rgba(6, 95, 70, 0.25)";
                        e.currentTarget.style.background = "rgba(6, 95, 70, 0.05)";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
                        e.currentTarget.style.background = "rgba(0, 0, 0, 0.3)";
                    }}
                    >
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                            <div style={{
                                width: 12, 
                                height: 12, 
                                borderRadius: "50%",
                                background: node.status === "active" ? "#065F46" : "#F59E0B",
                                boxShadow: node.status === "active" 
                                    ? "0 0 12px rgba(6, 95, 70, 0.4)" 
                                    : "0 0 12px rgba(245, 158, 11, 0.6)",
                                animation: node.status === "active" ? "pulse 2s infinite" : "none"
                            }} />
                            <div>
                                <div style={{ 
                                    fontWeight: 600, 
                                    fontSize: "0.95rem",
                                    color: "#fff",
                                    marginBottom: "2px"
                                }}>{node.name}</div>
                                <div style={{ 
                                    fontSize: "0.75rem",
                                    color: "rgba(255, 255, 255, 0.5)"
                                }}>ID: {node.id.toString().padStart(4, '0')} • {node.latency}</div>
                            </div>
                        </div>

                        <span style={{ 
                            fontSize: "0.7em",
                            padding: "6px 12px",
                            borderRadius: "20px",
                            fontWeight: 700,
                            background: node.status === "active" 
                                ? "rgba(6, 95, 70, 0.15)" 
                                : "rgba(245, 158, 11, 0.2)",
                            color: node.status === "active" ? "#065F46" : "#F59E0B",
                            border: `1px solid ${node.status === "active" ? "rgba(6, 95, 70, 0.3)" : "rgba(245, 158, 11, 0.4)"}`
                        }}>
                            {node.status === "active" ? "CONSENSUS" : "SYNCING"}
                        </span>
                    </div>
                ))}
            </div>

            <div style={{ 
                marginTop: "1.5rem", 
                paddingTop: "1.5rem", 
                borderTop: "1px solid rgba(255, 255, 255, 0.08)", 
                fontSize: "0.85rem", 
                color: "rgba(255, 255, 255, 0.6)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
            }}>
                <div>
                    System Consensus: <span style={{ color: "#065F46", fontWeight: 700 }}>REACHED</span>
                </div>
                <div style={{ color: "#065F46", fontWeight: 600, fontFamily: "monospace" }}>
                    Block Height: #6,204,192
                </div>
            </div>
        </div>
    );
}
