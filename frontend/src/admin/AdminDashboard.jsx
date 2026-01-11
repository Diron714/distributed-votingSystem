import { useState, useEffect } from "react";
import { apiFetch } from "../api";
import AdminRealtimeResults from "./AdminRealtimeResults";
import CreateElection from "./CreateElection";
import Layout from "../components/Layout";
import NodeStatus from "../components/NodeStatus";

export default function AdminDashboard() {
  const [view, setView] = useState("dashboard"); // dashboard | elections | nodes | logs
  const [activeTab, setActiveTab] = useState("create"); // for elections view
  const [elections, setElections] = useState([]);
  const [selectedElection, setSelectedElection] = useState("");

  // --- Backend Logic (Strictly Preserved) ---
  useEffect(() => {
    apiFetch("/elections").then(setElections);
  }, []);

  const deleteElection = async (id) => {
    if (!confirm("Are you sure you want to delete this election? This will wipe all associated votes.")) return;
    try {
      await apiFetch(`/elections/${id}`, { method: "DELETE" });
      setElections(prev => prev.filter(e => e.id !== id));
      if (selectedElection === id) setSelectedElection("");
    } catch (e) {
      alert("Failed to delete election: " + e.message);
    }
  };

  // --- UI Rendering ---
  const renderContent = () => {
    switch (view) {
      case "dashboard":
        return (
          <div style={styles.fadeIn}>
            <div style={styles.header}>
              <h2 style={styles.pageTitle}>System Overview</h2>
              <span style={styles.liveBadge}><span style={styles.pulseDot}></span> Live</span>
            </div>
            
            <div style={styles.dashboardGrid}>
              {/* Left Column: Stats & Activity */}
              <div style={styles.colLeft}>
                <div style={styles.statsGrid}>
                  {/* Stat Card 1 */}
                  <div style={styles.statCard}>
                    <div style={styles.statIconWrapper}><VoteIcon /></div>
                    <div>
                        <h3 style={styles.statLabel}>Active Elections</h3>
                        <div style={styles.statValue}>{elections.length}</div>
                    </div>
                  </div>
                  {/* Stat Card 2 */}
                  <div style={styles.statCard}>
                    <div style={styles.statIconWrapper}><ServerIcon /></div>
                    <div>
                        <h3 style={styles.statLabel}>Total Nodes</h3>
                        <div style={styles.statValue}>3</div>
                    </div>
                  </div>
                </div>

                <div style={styles.card}>
                  <div style={styles.cardHeader}>
                    <ActivityIcon />
                    <h3 style={styles.cardTitle}>Recent Activity</h3>
                  </div>
                  <div style={styles.activityFeed}>
                    <div style={styles.activityItem}>
                        <div style={styles.activityDot}></div>
                        <p style={styles.activityText}>Node-Beta synced successfully <span style={styles.timeAgo}>(2 mins ago)</span></p>
                    </div>
                    <div style={styles.activityItem}>
                        <div style={styles.activityDot}></div>
                        <p style={styles.activityText}>Election "{elections[0]?.title || '...'}" created <span style={styles.timeAgo}>(1 hour ago)</span></p>
                    </div>
                    <div style={styles.activityItem}>
                        <div style={styles.activityDot}></div>
                        <p style={styles.activityText}>System audit complete. Integrity verified.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Node Status */}
              <div>
                <NodeStatus />
              </div>
            </div>
          </div>
        );

      case "nodes":
        return (
          <div style={styles.fadeIn}>
            <h2 style={styles.pageTitle}>Network Health</h2>
            <div style={{ marginBottom: "2rem" }}>
                <NodeStatus />
            </div>
            <div style={styles.card}>
              <div style={styles.cardHeader}>
                 <TerminalIcon />
                 <h3 style={styles.cardTitle}>Consensus Logs</h3>
              </div>
              <div style={styles.terminalWindow}>
                <div style={styles.terminalHeader}>
                    <div style={{...styles.windowBtn, background: '#ef4444'}}></div>
                    <div style={{...styles.windowBtn, background: '#f59e0b'}}></div>
                    <div style={{...styles.windowBtn, background: '#065F46'}}></div>
                </div>
                <pre style={styles.terminalContent}>
{`[INFO] [10:42:01] Block #6204192 finalized. Hash: 0x7f8...
[INFO] [10:42:05] Node-Alpha broadcasting heartbeat...
[INFO] [10:42:05] Node-Beta acknowledged.
[INFO] [10:42:06] Node-Gamma acknowledged.`}
                </pre>
              </div>
            </div>
          </div>
        );

      case "elections":
        return (
          <div style={styles.fadeIn}>
            <h2 style={styles.pageTitle}>Election Management</h2>
            
            {/* Custom Tab Bar */}
            <div style={styles.tabContainer}>
              <button
                style={activeTab === "create" ? styles.tabActive : styles.tabInactive}
                onClick={() => setActiveTab("create")}
              >
                <PlusIcon /> Create Election
              </button>
              <button
                style={activeTab === "results" ? styles.tabActive : styles.tabInactive}
                onClick={() => setActiveTab("results")}
              >
                <ChartIcon /> Live Analytics
              </button>
              <button
                style={activeTab === "manage" ? styles.tabActive : styles.tabInactive}
                onClick={() => setActiveTab("manage")}
              >
                <SettingsIcon /> Manage
              </button>
            </div>

            {activeTab === "create" && (
              <div style={styles.card}>
                <CreateElection />
              </div>
            )}

            {activeTab === "results" && (
              <div style={styles.card}>
                <div style={styles.cardHeaderBlock}>
                  <h3 style={styles.cardTitle}>Detailed Analytics</h3>
                  <p style={styles.cardSubtitle}>Real-time vote stream from the distributed ledger.</p>
                </div>

                <div style={styles.selectWrapper}>
                    <select 
                        onChange={(e) => setSelectedElection(e.target.value)} 
                        style={styles.selectInput}
                    >
                        <option value="">Select an election to monitor...</option>
                        {elections.map((e) => (
                            <option key={e.id} value={e.id}>
                            {e.title}
                            </option>
                        ))}
                    </select>
                    <div style={styles.selectArrow}><ChevronDownIcon /></div>
                </div>

                {selectedElection && (
                  <div style={{ marginTop: "2rem" }}>
                    <AdminRealtimeResults electionId={selectedElection} />
                  </div>
                )}
              </div>
            )}

            {activeTab === "manage" && (
              <div style={styles.card}>
                <div style={styles.cardHeader}>
                    <ListIcon />
                    <h3 style={styles.cardTitle}>All Elections</h3>
                </div>
                {elections.length === 0 ? <p style={{color: '#888', fontStyle: 'italic', padding: '20px'}}>No elections found in the registry.</p> : (
                  <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                        <tr style={styles.tableHeadRow}>
                            <th style={styles.th}>Title</th>
                            <th style={styles.th}>Status</th>
                            <th style={{...styles.th, textAlign: "right"}}>Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {elections.map(e => {
                            const now = new Date();
                            const start = new Date(e.start_time);
                            const end = new Date(e.end_time);
                            let status = "Active";
                            let statusColor = "#065F46"; // Muted Green
                            let statusBg = "rgba(6, 95, 70, 0.1)";

                            if (now < start) { status = "Scheduled"; statusColor = "#f59e0b"; statusBg = "rgba(245, 158, 11, 0.1)"; }
                            else if (now > end) { status = "Ended"; statusColor = "#6b7280"; statusBg = "rgba(107, 114, 128, 0.1)"; }

                            return (
                                <tr key={e.id} style={styles.tableRow}>
                                    <td style={{...styles.td, fontWeight: '500', color: '#fff'}}>{e.title}</td>
                                    <td style={styles.td}>
                                        <span style={{
                                            padding: "4px 12px",
                                            borderRadius: "20px",
                                            fontSize: "0.85rem",
                                            background: statusBg,
                                            color: statusColor,
                                            border: `1px solid ${statusColor}40`
                                        }}>
                                            {status}
                                        </span>
                                    </td>
                                    <td style={{...styles.td, textAlign: "right"}}>
                                    <button
                                        onClick={() => deleteElection(e.id)}
                                        style={styles.deleteButton}
                                        title="Delete Election"
                                    >
                                        <TrashIcon /> <span>Delete</span>
                                    </button>
                                    </td>
                                </tr>
                            );
                        })}
                        </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        );

      default:
        return <div style={styles.card}><h3>Feature coming soon...</h3></div>;
    }
  };

  return (
    <Layout role="Admin" activePage={view} onNavigate={setView}>
      {renderContent()}
    </Layout>
  );
}

// --- Icons (Embedded SVG) ---
const VoteIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#065F46" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path><path d="M3 7v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7"></path><path d="M12 7v7"></path><path d="M12 18h.01"></path></svg>;
const ServerIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#065F46" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>;
const ActivityIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a1a1aa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>;
const TerminalIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#065F46" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>;
const PlusIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const ChartIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>;
const SettingsIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>;
const ChevronDownIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a1a1aa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>;
const ListIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a1a1aa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>;
const TrashIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>;

// --- Styles ---
const styles = {
  fadeIn: {
    animation: "fadeIn 0.5s ease-out",
  },
  header: {
    display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem",
    borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: "1rem"
  },
  pageTitle: {
    fontSize: "2rem", fontWeight: "700", color: "#fff", margin: 0, letterSpacing: "-0.5px"
  },
  liveBadge: {
    display: "flex", alignItems: "center", gap: "8px", 
    background: "rgba(6, 95, 70, 0.08)", color: "#065F46", 
    padding: "6px 12px", borderRadius: "20px", fontSize: "0.85rem", fontWeight: "600",
    border: "1px solid rgba(6, 95, 70, 0.2)"
  },
  pulseDot: {
    width: "8px", height: "8px", borderRadius: "50%", background: "#065F46",
    boxShadow: "0 0 8px rgba(6, 95, 70, 0.5)"
  },
  dashboardGrid: {
    display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2rem",
    '@media (max-width: 900px)': { gridTemplateColumns: "1fr" }
  },
  colLeft: {
    display: "flex", flexDirection: "column", gap: "2rem"
  },
  statsGrid: {
    display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem"
  },
  statCard: {
    background: "linear-gradient(135deg, rgba(20, 20, 20, 0.8) 0%, rgba(15, 15, 15, 0.9) 100%)",
    border: "1px solid rgba(6, 95, 70, 0.15)", borderRadius: "20px", padding: "28px",
    display: "flex", alignItems: "center", gap: "20px", backdropFilter: "blur(12px)",
    transition: "all 0.3s ease",
    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.4)"
  },
  statIconWrapper: {
    width: "56px", height: "56px", borderRadius: "16px", 
    background: "linear-gradient(135deg, rgba(6, 95, 70, 0.15) 0%, rgba(6, 95, 70, 0.08) 100%)",
    display: "flex", alignItems: "center", justifyContent: "center",
    border: "1px solid rgba(6, 95, 70, 0.25)",
    boxShadow: "0 4px 12px rgba(6, 95, 70, 0.15)"
  },
  statLabel: {
    fontSize: "0.9rem", color: "#a1a1aa", margin: "0 0 4px 0", fontWeight: "500"
  },
  statValue: {
    fontSize: "2.5rem", fontWeight: "700", 
    background: "linear-gradient(135deg, #065F46 0%, #047857 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    lineHeight: "1.1"
  },
  card: {
    background: "rgba(20, 20, 20, 0.7)", borderRadius: "24px", padding: "28px",
    border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(16px)",
    boxShadow: "0 12px 32px rgba(0, 0, 0, 0.5)",
    transition: "all 0.3s ease"
  },
  cardHeader: {
    display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px",
  },
  cardHeaderBlock: {
    marginBottom: "24px", borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: "16px"
  },
  cardTitle: {
    fontSize: "1.2rem", fontWeight: "600", color: "#fff", margin: 0
  },
  cardSubtitle: {
    fontSize: "0.9rem", color: "#a1a1aa", marginTop: "4px", margin: 0
  },
  activityFeed: {
    display: "flex", flexDirection: "column", gap: "16px"
  },
  activityItem: {
    display: "flex", alignItems: "center", gap: "12px",
    paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.03)"
  },
  activityDot: {
    width: "6px", height: "6px", borderRadius: "50%", background: "#a1a1aa"
  },
  activityText: {
    fontSize: "0.95rem", color: "#d1d5db", margin: 0
  },
  timeAgo: {
    fontSize: "0.85rem", color: "#6b7280", fontStyle: "italic", marginLeft: "6px"
  },
  // Terminal Styles
  terminalWindow: {
    background: "#0d0d0d", borderRadius: "12px", border: "1px solid #333", overflow: "hidden"
  },
  terminalHeader: {
    background: "#1f1f1f", padding: "10px 16px", display: "flex", gap: "8px"
  },
  windowBtn: {
    width: "10px", height: "10px", borderRadius: "50%"
  },
  terminalContent: {
    padding: "16px", color: "#065F46", fontFamily: "'Fira Code', monospace", fontSize: "0.85rem",
    lineHeight: "1.6", margin: 0, whiteSpace: "pre-wrap"
  },
  // Tabs
  tabContainer: {
    display: "flex", gap: "8px", marginBottom: "24px", background: "rgba(255,255,255,0.03)",
    padding: "6px", borderRadius: "12px", width: "fit-content"
  },
  tabActive: {
    background: "linear-gradient(135deg, #065F46 0%, #047857 100%)", 
    color: "#000", border: "none", padding: "12px 24px", borderRadius: "10px",
    fontSize: "0.95rem", fontWeight: "600", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px",
    boxShadow: "0 4px 20px rgba(6, 95, 70, 0.3)",
    transition: "all 0.3s ease"
  },
  tabInactive: {
    background: "transparent", color: "rgba(255, 255, 255, 0.5)", border: "none", padding: "12px 24px", borderRadius: "10px",
    fontSize: "0.95rem", fontWeight: "500", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px",
    transition: "all 0.3s ease"
  },
  // Select Input
  selectWrapper: {
    position: "relative", maxWidth: "400px", marginBottom: "20px"
  },
  selectInput: {
    width: "100%", appearance: "none", background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.1)",
    padding: "14px 18px", borderRadius: "12px", color: "#fff", fontSize: "1rem", outline: "none",
    transition: "all 0.3s ease"
  },
  selectArrow: {
    position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none"
  },
  // Table
  tableContainer: {
    overflowX: "auto"
  },
  table: {
    width: "100%", borderCollapse: "collapse"
  },
  tableHeadRow: {
    borderBottom: "1px solid rgba(255,255,255,0.1)"
  },
  th: {
    textAlign: "left", padding: "16px", color: "#a1a1aa", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "1px"
  },
  tableRow: {
    borderBottom: "1px solid rgba(255,255,255,0.05)", transition: "background 0.2s"
  },
  td: {
    padding: "16px", fontSize: "0.95rem", color: "#d1d5db"
  },
  deleteButton: {
    background: "rgba(239, 68, 68, 0.1)", color: "#ef4444", border: "1px solid rgba(239, 68, 68, 0.3)",
    padding: "10px 18px", borderRadius: "10px", cursor: "pointer", fontSize: "0.85rem",
    display: "inline-flex", alignItems: "center", gap: "8px", fontWeight: "600", transition: "all 0.3s ease"
  }
};