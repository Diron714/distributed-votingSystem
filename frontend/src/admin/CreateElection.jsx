import { useState } from "react";
import { apiFetch } from "../api";

export default function CreateElection() {
  const [title, setTitle] = useState("");
  const [startsAt, setStartsAt] = useState("");
  const [endsAt, setEndsAt] = useState("");

  // Candidates state
  const [candidates, setCandidates] = useState([]);
  const [newCandidate, setNewCandidate] = useState("");

  const addCandidate = () => {
    if (!newCandidate.trim()) return;
    setCandidates([...candidates, newCandidate.trim()]);
    setNewCandidate("");
  };

  const removeCandidate = (index) => {
    setCandidates(candidates.filter((_, i) => i !== index));
  };

  const create = async () => {
    if (!title || !startsAt || !endsAt) {
      alert("Please fill all election details");
      return;
    }
    if (new Date(startsAt) >= new Date(endsAt)) {
      alert("End time must be after start time");
      return;
    }
    if (candidates.length < 2) {
      alert("Please add at least 2 candidates");
      return;
    }

    try {
      // 1. Create Election
      const electionRes = await apiFetch("/elections", {
        method: "POST",
        body: JSON.stringify({
          title,
          starts_at: new Date(startsAt).toISOString(),
          ends_at: new Date(endsAt).toISOString(),
        }),
      });

      const electionId = electionRes.election_id;

      // 2. Add Candidates
      await apiFetch(`/elections/${electionId}/candidates`, {
        method: "POST",
        body: JSON.stringify({ candidates }),
      });

      alert("Election created successfully!");

      // reset form
      setTitle("");
      setStartsAt("");
      setEndsAt("");
      setCandidates([]);
    } catch (e) {
      alert("Error creating election: " + e.message);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: "2rem", paddingBottom: "1.5rem", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <h2 style={{ marginTop: 0, fontSize: "1.75rem", fontWeight: 700, color: "#fff", letterSpacing: "-0.5px" }}>Create New Election</h2>
        <p style={{ color: "rgba(255, 255, 255, 0.6)", marginTop: "0.5rem", fontSize: "0.95rem" }}>Set up a new ballot and add eligible candidates.</p>
      </div>

      <div style={{ display: "grid", gap: "1.5rem" }}>
        {/* Election Details */}
        <div>
          <label style={{ 
            fontWeight: 600, 
            display: "block", 
            marginBottom: "0.75rem",
            color: "#fff",
            fontSize: "0.9rem"
          }}>Election Title</label>
          <input
            placeholder="e.g. Student Council 2024"
            value={title}
            onChange={e => setTitle(e.target.value)}
            style={{
              background: "rgba(0, 0, 0, 0.4)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "12px",
              padding: "14px 18px",
              color: "#fff",
              fontSize: "1rem"
            }}
          />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
          <div>
            <label style={{ 
              fontWeight: 600, 
              display: "block", 
              marginBottom: "0.75rem",
              color: "#fff",
              fontSize: "0.9rem"
            }}>Start Time</label>
            <input
              type="datetime-local"
              value={startsAt}
              onChange={e => setStartsAt(e.target.value)}
              style={{
                background: "rgba(0, 0, 0, 0.4)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "12px",
                padding: "14px 18px",
                color: "#fff",
                fontSize: "1rem"
              }}
            />
          </div>
          <div>
            <label style={{ 
              fontWeight: 600, 
              display: "block", 
              marginBottom: "0.75rem",
              color: "#fff",
              fontSize: "0.9rem"
            }}>End Time</label>
            <input
              type="datetime-local"
              value={endsAt}
              onChange={e => setEndsAt(e.target.value)}
              style={{
                background: "rgba(0, 0, 0, 0.4)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "12px",
                padding: "14px 18px",
                color: "#fff",
                fontSize: "1rem"
              }}
            />
          </div>
        </div>

        {/* Candidates Section */}
        <div style={{ 
          background: "rgba(0, 0, 0, 0.3)", 
          padding: "1.75rem", 
          borderRadius: "16px",
          border: "1px solid rgba(6, 95, 70, 0.15)"
        }}>
          <label style={{ 
            fontWeight: 600, 
            display: "block", 
            marginBottom: "1.25rem",
            color: "#fff",
            fontSize: "0.9rem"
          }}>Candidates</label>

          <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.25rem" }}>
            <input
              placeholder="Candidate Name"
              value={newCandidate}
              onChange={e => setNewCandidate(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addCandidate()}
              style={{ 
                marginBottom: 0,
                background: "rgba(0, 0, 0, 0.4)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "12px",
                padding: "14px 18px",
                color: "#fff",
                fontSize: "1rem",
                flex: 1
              }}
            />
            <button 
              onClick={addCandidate} 
              style={{ 
                whiteSpace: "nowrap",
                background: "linear-gradient(135deg, #065F46 0%, #047857 100%)",
                color: "#000",
                border: "none",
                padding: "14px 24px",
                borderRadius: "12px",
                fontWeight: 600,
                cursor: "pointer",
                boxShadow: "0 4px 16px rgba(6, 95, 70, 0.25)"
              }}
            >+ Add</button>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            {candidates.map((c, i) => (
              <span key={i} style={{
                background: "rgba(6, 95, 70, 0.12)",
                border: "1px solid rgba(6, 95, 70, 0.25)",
                padding: "0.5em 1em",
                borderRadius: "99px",
                fontSize: "0.9em",
                display: "flex",
                alignItems: "center",
                gap: "0.75em",
                color: "#065F46",
                fontWeight: 500
              }}>
                {c}
                <button
                  onClick={() => removeCandidate(i)}
                  style={{
                    padding: 0,
                    background: "none",
                    color: "#ef4444",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "1.2em",
                    lineHeight: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "20px",
                    height: "20px",
                    borderRadius: "50%",
                    transition: "all 0.2s"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "rgba(239, 68, 68, 0.2)"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "none"}
                >×</button>
              </span>
            ))}
            {candidates.length === 0 && <span style={{ color: "rgba(255, 255, 255, 0.4)", fontStyle: "italic" }}>No candidates added yet.</span>}
          </div>
        </div>

        <button 
          onClick={create} 
          style={{ 
            marginTop: "1.5rem", 
            padding: "16px 32px",
            background: "linear-gradient(135deg, #065F46 0%, #047857 100%)",
            color: "#000",
            border: "none",
            borderRadius: "12px",
            fontSize: "1rem",
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "0 6px 24px rgba(6, 95, 70, 0.3)",
            transition: "all 0.3s ease",
            width: "100%"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 8px 28px rgba(6, 95, 70, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 6px 24px rgba(6, 95, 70, 0.3)";
          }}
        >
          🚀 Launch Election
        </button>
      </div>
    </div>
  );
}
