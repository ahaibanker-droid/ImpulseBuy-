"use client";
import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  const handleBuy = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      const data = await res.json();
      setToken(data.token);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!token) return;
    const url = `/api/download?token=${encodeURIComponent(token)}`;
    window.location.href = url;
  };

  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      gap: 16,
      fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial"
    }}>
      <h1 style={{ fontSize: 28, margin: 0 }}>ImpulseBuy Button</h1>
      <p style={{ opacity: 0.8, margin: 0 }}>One click. Instant dopamine. Fake checkout.</p>
      {!token ? (
        <button onClick={handleBuy} disabled={loading} style={{
          padding: "12px 20px",
          background: loading ? "#9ca3af" : "#111827",
          color: "white",
          border: "none",
          borderRadius: 8,
          cursor: loading ? "not-allowed" : "pointer",
          fontWeight: 700
        }}>
          {loading ? "Processing…" : "Buy for $1"}
        </button>
      ) : (
        <button onClick={handleDownload} style={{
          padding: "12px 20px",
          background: "#059669",
          color: "white",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
          fontWeight: 700
        }}>
          Download unlock.txt
        </button>
      )}
      <small style={{ opacity: 0.6 }}>No real payments. Local-only demo.</small>
    </main>
  );
}
