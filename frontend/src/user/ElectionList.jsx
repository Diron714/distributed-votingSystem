import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../api";
import Modal from "../components/Modal";

export default function ElectionList() {
  const navigate = useNavigate();

  const [elections, setElections] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [selectedElection, setSelectedElection] = useState(null);
  const [candidateId, setCandidateId] = useState(null);
  const [error, setError] = useState("");

  // 🔒 Auth guard + load elections
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    apiFetch("/elections")
      .then(setElections)
      .catch(err => {
        console.error("Election load failed", err);
        navigate("/login"); // simple fallback
      });
  }, [navigate]);

  const loadCandidates = async (id) => {
    setSelectedElection(id);
    setCandidateId(null); // reset previous vote
    setError("");
    try {
      const data = await apiFetch(`/elections/${id}/candidates`);
      setCandidates(data.candidates);
    } catch (e) {
      setError("Failed to load candidates");
    }
  };

  const [showConfirm, setShowConfirm] = useState(false);

  const confirmVote = () => {
    setShowConfirm(true);
  }

  const handleVote = async () => {
    if (!candidateId) return;

    // ... logic 
    try {
      await apiFetch("/vote", {
        method: "POST",
        body: JSON.stringify({
          election_id: selectedElection,
          candidate_id: candidateId,
        }),
      });

      // Update local state to reflect voted status
      setElections(prev => prev.map(e =>
        e.id === selectedElection ? { ...e, has_voted: true } : e
      ));

      setCandidateId(null);
      setSelectedElection(null);
      setShowConfirm(false);
      // Show success toast or modal ideally, but alert is fine for success state for now or small notification
      // Let's use a simple success state in the UI if possible, but for now just clear it.
      alert("✅ Vote successfully recorded on the ledger.");
    } catch (e) {
      let msg = e.message;
      if (msg.includes("Already voted") || msg.includes("400")) {
        msg = "⚠️ You have already voted in this election.";
      }
      alert(msg);
      setShowConfirm(false);
    }
  };

  const getCandidateName = (id) => candidates.find(c => c.id === id)?.name;

  return (
    <div>
      <div style={{ marginBottom: "2rem", paddingBottom: "1.5rem", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <h2 style={{ 
          marginTop: 0, 
          fontSize: "2rem", 
          fontWeight: 700, 
          color: "#fff",
          letterSpacing: "-0.5px",
          marginBottom: "0.5rem"
        }}>Active Elections</h2>
        <p style={{ 
          color: "rgba(255, 255, 255, 0.6)", 
          fontSize: "0.95rem"
        }}>Select a ballot to cast your vote.</p>
      </div>

      {error && <div style={{
        padding: "1rem 1.5rem",
        background: "rgba(239, 68, 68, 0.1)",
        border: "1px solid rgba(239, 68, 68, 0.3)",
        color: "#ef4444",
        borderRadius: "12px",
        marginBottom: "1.5rem",
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        fontWeight: 500
      }}>
        <span>⚠️</span> {error}
      </div>}

      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", 
        gap: "1.5rem" 
      }}>
        {elections.map(e => {
          const now = new Date();
          const start = new Date(e.start_time);
          const end = new Date(e.end_time);
          const isEnded = now > end;
          const isUpcoming = now < start;
          const isVoted = e.has_voted;
          const isActive = !isEnded && !isUpcoming && !isVoted;

          return (
            <div key={e.id} style={{
              border: selectedElection === e.id 
                ? "2px solid #065F46" 
                : "1px solid rgba(255, 255, 255, 0.08)",
              cursor: (isEnded || isVoted) ? "not-allowed" : "pointer",
              transition: "all 0.3s ease",
              opacity: (isEnded || isVoted) ? 0.6 : 1,
              background: "rgba(20, 20, 20, 0.7)",
              borderRadius: "20px",
              padding: "24px",
              backdropFilter: "blur(16px)",
              boxShadow: selectedElection === e.id 
                ? "0 12px 40px rgba(6, 95, 70, 0.25)" 
                : "0 8px 24px rgba(0, 0, 0, 0.4)"
            }} 
            onClick={() => !isEnded && !isVoted && loadCandidates(e.id)}
            onMouseEnter={(e) => {
              if (!isEnded && !isVoted) {
                e.currentTarget.style.borderColor = "rgba(6, 95, 70, 0.3)";
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 16px 40px rgba(0, 0, 0, 0.5)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isEnded && !isVoted) {
                e.currentTarget.style.borderColor = selectedElection === e.id 
                  ? "#065F46" 
                  : "rgba(255, 255, 255, 0.08)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = selectedElection === e.id 
                  ? "0 12px 40px rgba(6, 95, 70, 0.25)" 
                  : "0 8px 24px rgba(0, 0, 0, 0.4)";
              }
            }}
            >
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "start", 
                marginBottom: "1rem" 
              }}>
                <h3 style={{ 
                  fontSize: "1.35rem", 
                  margin: 0,
                  fontWeight: 700,
                  color: "#fff",
                  letterSpacing: "-0.5px"
                }}>{e.title}</h3>
                {isEnded && <span style={{
                  padding: "6px 12px",
                  borderRadius: "20px",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  background: "rgba(239, 68, 68, 0.2)",
                  color: "#ef4444",
                  border: "1px solid rgba(239, 68, 68, 0.4)"
                }}>Ended</span>}
                {isVoted && <span style={{
                  padding: "6px 12px",
                  borderRadius: "20px",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  background: "rgba(6, 95, 70, 0.15)",
                  color: "#065F46",
                  border: "1px solid rgba(6, 95, 70, 0.3)"
                }}>Voted</span>}
                {isUpcoming && <span style={{
                  padding: "6px 12px",
                  borderRadius: "20px",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  background: "rgba(245, 158, 11, 0.2)",
                  color: "#F59E0B",
                  border: "1px solid rgba(245, 158, 11, 0.4)"
                }}>Upcoming</span>}
                {isActive && <span style={{
                  padding: "6px 12px",
                  borderRadius: "20px",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  background: "rgba(6, 95, 70, 0.15)",
                  color: "#065F46",
                  border: "1px solid rgba(6, 95, 70, 0.3)"
                }}>Active</span>}
              </div>

              <div style={{ 
                display: "grid", 
                gridTemplateColumns: "1fr 1fr", 
                gap: "1.5rem", 
                fontSize: "0.9em", 
                color: "rgba(255, 255, 255, 0.6)",
                padding: "1rem",
                background: "rgba(0, 0, 0, 0.2)",
                borderRadius: "12px",
                marginBottom: "1rem"
              }}>
                <div>
                  <div style={{ 
                    fontWeight: 600, 
                    fontSize: "0.7rem", 
                    textTransform: "uppercase",
                    color: "rgba(255, 255, 255, 0.4)",
                    letterSpacing: "1px",
                    marginBottom: "4px"
                  }}>Starts</div>
                  <div style={{ color: "#fff", fontWeight: 500 }}>{start.toLocaleDateString()}</div>
                  <div style={{ fontSize: "0.85em", color: "rgba(255, 255, 255, 0.5)" }}>{start.toLocaleTimeString()}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ 
                    fontWeight: 600, 
                    fontSize: "0.7rem", 
                    textTransform: "uppercase",
                    color: "rgba(255, 255, 255, 0.4)",
                    letterSpacing: "1px",
                    marginBottom: "4px"
                  }}>Ends</div>
                  <div style={{ color: "#fff", fontWeight: 500 }}>{end.toLocaleDateString()}</div>
                  <div style={{ fontSize: "0.85em", color: "rgba(255, 255, 255, 0.5)" }}>{end.toLocaleTimeString()}</div>
                </div>
              </div>

              {/* Show candidates inside the card if selected */}
              {selectedElection === e.id && (
                <div style={{ 
                  marginTop: "1.5rem", 
                  borderTop: "1px solid rgba(255, 255, 255, 0.08)", 
                  paddingTop: "1.5rem" 
                }} onClick={e => e.stopPropagation()}>
                  <h4 style={{ 
                    fontSize: "1.1rem", 
                    marginBottom: "1rem",
                    fontWeight: 600,
                    color: "#fff"
                  }}>Select Candidate:</h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {candidates.map(c => (
                      <label key={c.id} style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                        padding: "1rem",
                        borderRadius: "12px",
                        background: candidateId === c.id 
                          ? "rgba(6, 95, 70, 0.12)"
                          : "rgba(0, 0, 0, 0.2)",
                        border: candidateId === c.id 
                          ? "1px solid rgba(6, 95, 70, 0.3)"
                          : "1px solid rgba(255, 255, 255, 0.08)",
                        cursor: "pointer",
                        transition: "all 0.3s ease"
                      }}
                      onMouseEnter={(e) => {
                        if (candidateId !== c.id) {
                          e.currentTarget.style.background = "rgba(6, 95, 70, 0.08)";
                          e.currentTarget.style.borderColor = "rgba(6, 95, 70, 0.2)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (candidateId !== c.id) {
                          e.currentTarget.style.background = "rgba(0, 0, 0, 0.2)";
                          e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
                        }
                      }}
                      >
                        <input
                          type="radio"
                          name="candidate"
                          checked={candidateId === c.id}
                          onChange={() => setCandidateId(c.id)}
                          style={{ 
                            width: "20px", 
                            height: "20px",
                            margin: 0,
                            accentColor: "#065F46"
                          }}
                        />
                        <span style={{ 
                          color: candidateId === c.id ? "#065F46" : "#fff",
                          fontWeight: candidateId === c.id ? 600 : 500
                        }}>
                          {c.name}
                          {c.party && <span style={{ 
                            fontSize: "0.85em", 
                            color: "rgba(255, 255, 255, 0.5)",
                            marginLeft: "0.5rem"
                          }}>({c.party})</span>}
                        </span>
                      </label>
                    ))}
                  </div>

                  <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.75rem" }}>
                    <button 
                      onClick={confirmVote} 
                      disabled={!candidateId} 
                      style={{ 
                        flex: 1, 
                        opacity: !candidateId ? 0.5 : 1,
                        background: !candidateId 
                          ? "rgba(6, 95, 70, 0.25)" 
                          : "linear-gradient(135deg, #065F46 0%, #047857 100%)",
                        color: "#000",
                        border: "none",
                        padding: "14px",
                        borderRadius: "12px",
                        fontWeight: 600,
                        cursor: candidateId ? "pointer" : "not-allowed",
                        boxShadow: candidateId ? "0 4px 16px rgba(6, 95, 70, 0.25)" : "none"
                      }}
                    >
                      Proceed to Vote
                    </button>
                    <button 
                      onClick={() => setSelectedElection(null)} 
                      style={{ 
                        flex: 1,
                        background: "transparent",
                        color: "rgba(255, 255, 255, 0.7)",
                        border: "1px solid rgba(255, 255, 255, 0.2)",
                        padding: "14px",
                        borderRadius: "12px",
                        fontWeight: 500,
                        cursor: "pointer"
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        title="Confirm Your Vote"
        actions={
          <>
            <button className="outline" onClick={() => setShowConfirm(false)}>Cancel</button>
            <button onClick={handleVote}>Confirm & Cast Vote</button>
          </>
        }
      >
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "rgba(255, 255, 255, 0.7)", marginBottom: "1rem" }}>You are about to cast your vote for:</p>
          <h3 style={{ 
            fontSize: "1.75rem", 
            background: "linear-gradient(135deg, #065F46 0%, #047857 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            margin: "1.5rem 0",
            fontWeight: 700
          }}>
            {getCandidateName(candidateId)}
          </h3>
          <div style={{ 
            fontSize: "0.9rem", 
            padding: "12px 20px",
            background: "rgba(245, 158, 11, 0.1)",
            border: "1px solid rgba(245, 158, 11, 0.3)",
            borderRadius: "12px",
            color: "#F59E0B",
            fontWeight: 600,
            display: "inline-block"
          }}>
            ⚠️ This action cannot be undone.
          </div>
        </div>
      </Modal>

      {elections.length === 0 && (
        <div style={{
          padding: "3rem",
          textAlign: "center",
          background: "rgba(20, 20, 20, 0.6)",
          borderRadius: "20px",
          border: "1px solid rgba(255, 255, 255, 0.08)"
        }}>
          <p style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "1.1rem" }}>No active elections found.</p>
        </div>
      )}
    </div>
  );
}
