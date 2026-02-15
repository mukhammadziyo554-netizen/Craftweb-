"use client";
import { useState } from "react";

export default function SignInModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/[...nextauth]", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem("token", data.token);
        window.location.href = "/admin";
      } else {
        setError(data.error || "Unauthorized");
      }
    } catch (e) {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur" onClick={onClose}>
      <form
        className="bg-neutral-900 rounded-2xl p-8 max-w-xs w-full relative flex flex-col gap-4"
        onClick={e => e.stopPropagation()}
        onSubmit={handleSignIn}
      >
        <h2 className="text-xl font-bold text-white mb-2">Sign In (Admin)</h2>
        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-2 rounded bg-neutral-800 text-white border border-neutral-700 focus:border-blue-500 outline-none"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        {error && <span className="text-red-500 text-sm">{error}</span>}
        <button
          type="submit"
          className="w-full py-2 rounded bg-blue-600 hover:bg-blue-700 text-white font-bold mt-2 transition-all"
          disabled={loading}
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
        <button type="button" className="absolute top-2 right-2 text-neutral-400 hover:text-white text-2xl" onClick={onClose}>&times;</button>
      </form>
    </div>
  );
}
