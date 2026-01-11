import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#065F46", "#047857", "#064E3B", "#059669", "#065F46", "#064E3B"];

export default function AdminRealtimeResults({ electionId }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!electionId) return;

    const token = localStorage.getItem("token");

    const eventSource = new EventSource(
      `http://localhost:3000/elections/${electionId}/results/stream?token=${token}`
    );

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      // Transform for charts (votes comes as string from DB count)
      const chartData = data.map(r => ({
        name: r.name,
        value: parseInt(r.votes, 10)
      }));
      setResults(chartData);
    };

    eventSource.onerror = () => {
      eventSource.close();
    };

    return () => eventSource.close();
  }, [electionId]);

  return (
    <div>
      <div style={{ 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "space-between", 
        marginBottom: "2rem",
        paddingBottom: "1.5rem",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)"
      }}>
        <div>
          <h3 style={{ 
            fontSize: "1.5rem", 
            fontWeight: 700, 
            color: "#fff", 
            marginBottom: "0.5rem",
            letterSpacing: "-0.5px"
          }}>Live Results</h3>
          <div style={{ 
            fontSize: "2.5rem", 
            fontWeight: "bold",
            background: "linear-gradient(135deg, #065F46 0%, #047857 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            {results.reduce((acc, curr) => acc + curr.value, 0)} <span style={{ 
              fontSize: "1rem", 
              fontWeight: "normal", 
              color: "rgba(255, 255, 255, 0.6)",
              WebkitTextFillColor: "rgba(255, 255, 255, 0.6)"
            }}>votes cast</span>
          </div>
        </div>
        <span style={{ 
          fontSize: "0.85rem", 
          color: "#065F46", 
          display: "flex", 
          alignItems: "center", 
          gap: "0.75em",
          background: "rgba(6, 95, 70, 0.08)",
          padding: "8px 16px",
          borderRadius: "20px",
          border: "1px solid rgba(6, 95, 70, 0.25)",
          fontWeight: 600
        }}>
          <span style={{ 
            display: "block", 
            width: 10, 
            height: 10, 
            background: "#065F46", 
            borderRadius: "50%",
            boxShadow: "0 0 10px rgba(6, 95, 70, 0.5)",
            animation: "pulse 2s infinite"
          }}></span>
          Live updating
        </span>
      </div>

      {results.length === 0 ? (
        <div style={{
          padding: "3rem",
          textAlign: "center",
          background: "rgba(0, 0, 0, 0.2)",
          borderRadius: "16px",
          border: "1px solid rgba(255, 255, 255, 0.08)"
        }}>
          <p style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "1.1rem" }}>No votes yet.</p>
        </div>
      ) : (
        <div style={{ 
          width: "100%", 
          height: 400, 
          position: "relative",
          background: "rgba(0, 0, 0, 0.2)",
          borderRadius: "16px",
          padding: "1.5rem",
          border: "1px solid rgba(255, 255, 255, 0.08)"
        }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, padding: "1.5rem" }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={results}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  fill="#8884d8"
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  labelLine={false}
                >
                  {results.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    background: "rgba(20, 20, 20, 0.95)",
                    border: "1px solid rgba(6, 95, 70, 0.25)",
                    borderRadius: "8px",
                    color: "#fff"
                  }}
                />
                <Legend 
                  wrapperStyle={{ color: "#fff" }}
                  iconType="circle"
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Summary Table */}
      <div style={{ 
        marginTop: "2rem",
        background: "rgba(0, 0, 0, 0.2)",
        borderRadius: "16px",
        overflow: "hidden",
        border: "1px solid rgba(255, 255, 255, 0.08)"
      }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "rgba(6, 95, 70, 0.08)" }}>
              <th style={{ 
                padding: "1rem 1.5rem", 
                textAlign: "left",
                color: "#065F46",
                fontWeight: 600,
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "1px"
              }}>Candidate</th>
              <th style={{ 
                padding: "1rem 1.5rem", 
                textAlign: "right",
                color: "#065F46",
                fontWeight: 600,
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "1px"
              }}>Votes</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, i) => (
              <tr key={i} style={{ 
                borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
                transition: "background 0.2s"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(6, 95, 70, 0.05)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ padding: "1rem 1.5rem", color: "#fff", fontWeight: 500 }}>{r.name}</td>
                <td style={{ 
                  padding: "1rem 1.5rem", 
                  fontWeight: "bold",
                  textAlign: "right",
                  color: "#065F46",
                  fontSize: "1.1rem"
                }}>{r.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
