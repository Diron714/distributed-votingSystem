import { useState, useEffect } from "react";
import ElectionList from "./ElectionList";
import ElectionResults from "./ElectionResults";
import Layout from "../components/Layout";
import { apiFetch } from "../api";

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState("vote"); // vote | results
  const [pastElections, setPastElections] = useState([]);

  useEffect(() => {
    // In a real app we'd filter by status on the backend
    apiFetch("/elections").then(all => {
      // Mocking status logic: simple assumption or just show all for now
      // Since backend doesn't support status, we will just list all in results for now
      setPastElections(all);
    });
  }, []);

  return (
    <Layout role="Voter">
      <div style={{ 
        display: "flex", 
        gap: "0.75rem", 
        marginBottom: "2rem",
        background: "rgba(255, 255, 255, 0.03)",
        padding: "6px",
        borderRadius: "12px",
        width: "fit-content"
      }}>
        <button
          style={activeTab === "vote" ? {
            background: "linear-gradient(135deg, #065F46 0%, #047857 100%)",
            color: "#000",
            border: "none",
            padding: "12px 24px",
            borderRadius: "10px",
            fontSize: "0.95rem",
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "0 4px 20px rgba(6, 95, 70, 0.3)"
          } : {
            background: "transparent",
            color: "rgba(255, 255, 255, 0.5)",
            border: "none",
            padding: "12px 24px",
            borderRadius: "10px",
            fontSize: "0.95rem",
            fontWeight: 500,
            cursor: "pointer"
          }}
          onClick={() => setActiveTab("vote")}
        >
          Active Elections
        </button>
        <button
          style={activeTab === "results" ? {
            background: "linear-gradient(135deg, #065F46 0%, #047857 100%)",
            color: "#000",
            border: "none",
            padding: "12px 24px",
            borderRadius: "10px",
            fontSize: "0.95rem",
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "0 4px 20px rgba(6, 95, 70, 0.3)"
          } : {
            background: "transparent",
            color: "rgba(255, 255, 255, 0.5)",
            border: "none",
            padding: "12px 24px",
            borderRadius: "10px",
            fontSize: "0.95rem",
            fontWeight: 500,
            cursor: "pointer"
          }}
          onClick={() => setActiveTab("results")}
        >
          Past Results
        </button>
      </div>

      {activeTab === "vote" ? (
        <ElectionList />
      ) : (
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", 
          gap: "2rem" 
        }}>
          {pastElections.length === 0 && (
            <div style={{
              padding: "3rem",
              textAlign: "center",
              background: "rgba(20, 20, 20, 0.6)",
              borderRadius: "20px",
              border: "1px solid rgba(255, 255, 255, 0.08)"
            }}>
              <p style={{ color: "rgba(255, 255, 255, 0.6)" }}>No past elections.</p>
            </div>
          )}
          {pastElections.map(e => (
            <div key={e.id} style={{
              background: "rgba(20, 20, 20, 0.7)",
              borderRadius: "24px",
              padding: "28px",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              backdropFilter: "blur(16px)",
              boxShadow: "0 12px 32px rgba(0, 0, 0, 0.5)"
            }}>
              <h3 style={{ 
                fontSize: "1.5rem",
                fontWeight: 700,
                color: "#fff",
                marginBottom: "1.5rem",
                letterSpacing: "-0.5px"
              }}>{e.title}</h3>
              <ElectionResults electionId={e.id} endTime={e.end_time} />
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
}
