import { useEffect, useState } from "react";
import { PieChart, Pie, Tooltip, Cell, Legend, ResponsiveContainer } from "recharts";
import { apiFetch } from "../api";

const COLORS = ["#065F46", "#047857", "#064E3B", "#059669", "#065F46", "#064E3B"];

export default function ElectionResults({ electionId, endTime }) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [timeRemaining, setTimeRemaining] = useState(null);
    const [isEnded, setIsEnded] = useState(false);

    // Countdown Timer Logic
    useEffect(() => {
        if (!endTime) return;

        const checkTime = () => {
            const now = new Date();
            const end = new Date(endTime);
            const diff = end - now;

            if (diff <= 0) {
                setIsEnded(true);
                return true; // ended
            } else {
                setIsEnded(false);
                setTimeRemaining(diff);
                return false; // still running
            }
        };

        // Initial check
        const ended = checkTime();
        if (ended) return;

        // Ticker
        const timer = setInterval(() => {
            const ended = checkTime();
            if (ended) clearInterval(timer);
        }, 1000);

        return () => clearInterval(timer);
    }, [endTime]);

    // Data Fetching Logic (only runs if ended)
    useEffect(() => {
        if (!isEnded) return;

        setLoading(true);
        const token = localStorage.getItem("token");
        const eventSource = new EventSource(
            `http://localhost:3000/elections/${electionId}/results/stream?token=${token}`
        );

        eventSource.onmessage = (event) => {
            const parsed = JSON.parse(event.data);
            const formatted = parsed.map(r => ({
                name: r.name,
                value: parseInt(r.votes, 10)
            }));
            setData(formatted);
            setLoading(false);
        };

        eventSource.onerror = (err) => {
            console.error("Stream error", err);
            eventSource.close();
            setLoading(false);
        };

        return () => eventSource.close();
    }, [electionId, isEnded]);

    // Format millisecond duration
    const formatTime = (ms) => {
        if (!ms) return "";
        const seconds = Math.floor((ms / 1000) % 60);
        const minutes = Math.floor((ms / (1000 * 60)) % 60);
        const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
        const days = Math.floor(ms / (1000 * 60 * 60 * 24));
        return `${days}d ${hours}h ${minutes}m ${seconds}s`;
    };

    // Render Logic
    if (!isEnded) {
        return (
            <div style={{
                minHeight: 300,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(0, 0, 0, 0.2)",
                borderRadius: "16px",
                textAlign: "center",
                padding: "3rem",
                border: "1px solid rgba(255, 255, 255, 0.08)"
            }}>
                <h4 style={{ 
                    margin: "0 0 1.5rem 0", 
                    color: "rgba(255, 255, 255, 0.6)",
                    fontSize: "1.1rem",
                    fontWeight: 500
                }}>Results Pending</h4>
                <div style={{ 
                    fontSize: "2.5rem", 
                    fontWeight: "bold",
                    background: "linear-gradient(135deg, #065F46 0%, #047857 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    fontFamily: "monospace",
                    marginBottom: "1rem"
                }}>
                    {timeRemaining ? formatTime(timeRemaining) : "Loading..."}
                </div>
                <p style={{ 
                    marginTop: "1rem", 
                    fontSize: "0.95em", 
                    color: "rgba(255, 255, 255, 0.5)" 
                }}>
                    Results will be released automatically when the election ends.
                </p>
            </div>
        );
    }

    if (loading) return (
        <div style={{
            padding: "3rem",
            textAlign: "center",
            background: "rgba(0, 0, 0, 0.2)",
            borderRadius: "16px",
            border: "1px solid rgba(255, 255, 255, 0.08)"
        }}>
            <p style={{ color: "rgba(255, 255, 255, 0.6)" }}>Loading final results...</p>
        </div>
    );
    if (data.length === 0) return (
        <div style={{
            padding: "3rem",
            textAlign: "center",
            background: "rgba(0, 0, 0, 0.2)",
            borderRadius: "16px",
            border: "1px solid rgba(255, 255, 255, 0.08)"
        }}>
            <p style={{ color: "rgba(255, 255, 255, 0.6)" }}>No votes cast.</p>
        </div>
    );

    return (
        <div style={{ 
            width: "100%", 
            height: 350, 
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
                            dataKey="value"
                            data={data}
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            fill="#8884d8"
                            label={(entry) => `${entry.name}: ${entry.value}`}
                            labelLine={false}
                        >
                            {data.map((entry, index) => (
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
    );
}
