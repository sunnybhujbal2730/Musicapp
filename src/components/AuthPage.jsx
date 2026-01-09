// src/components/AuthPage.jsx
import React, { useContext, useState } from "react";
import { PlayerContext } from "../context/PlayerContext";

export default function AuthPage() {
  const { login } = useContext(PlayerContext);
  const [name, setName] = useState("");

  const handle = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert("Enter name");
    login(name.trim());
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Login (mock)</h2>
      <form onSubmit={handle}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
