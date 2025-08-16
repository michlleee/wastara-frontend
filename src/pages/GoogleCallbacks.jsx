import { useEffect, useState } from "react";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "https://wastara-backend-production.up.railway.app";

export default function GoogleCallback() {
  const [msg, setMsg] = useState("Processing Google login...");
  useEffect(() => {
    (async () => {
      const p = new URLSearchParams(location.search);
      const code = p.get("code");
      const state = p.get("state");
      if (!code) { setMsg("Missing code"); return; }
      const res = await fetch(`${BACKEND_URL}/api/auth/google/exchange`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          state,
          redirectUri: "https://wastara-frontend.vercel.app/auth/google/callback",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setMsg(data.message || "Exchange failed"); return; }
      location.replace(data.redirect || "/");
    })();
  }, []);
  return <p style={{padding:24}}>{msg}</p>;
}