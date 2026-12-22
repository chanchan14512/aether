"use client";

import { useState } from "react";
import { LockKeyhole, ArrowRight } from "lucide-react";

export default function ProLoginForm() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/pro/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Unable to sign in.");
        return;
      }
      window.location.reload();
    } catch {
      setError("A connection error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="pro-login-form" onSubmit={submit}>
      <label htmlFor="pro-password">ACCESS PASSWORD</label>
      <input
        id="pro-password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Enter your password"
        required
      />
      {error && <p className="pro-login-error" role="alert">{error}</p>}
      <button type="submit" disabled={loading || !password}>
        {loading ? "CHECKING..." : "ENTER AETHER PRO"} <ArrowRight size={15} />
      </button>
    </form>
  );
}
