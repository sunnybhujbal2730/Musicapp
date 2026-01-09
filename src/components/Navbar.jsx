// src/components/Navbar.jsx
import React, { useContext } from "react";
import { PlayerContext } from "../context/PlayerContext";
import "../styles/Navbar.css";

export default function Navbar() {
  const {
    searchTerm, setSearchTerm,
    currentTab, setCurrentTab,
    sortBy, setSortBy,
    theme, setTheme,
    authUser, logout
  } = useContext(PlayerContext);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="logo">🎶 Bala Player</div>
        <div className="nav-tabs">
          <button onClick={() => setCurrentTab("all")} className={currentTab === "all" ? "active" : ""}>All</button>
          <button onClick={() => setCurrentTab("music")} className={currentTab === "music" ? "active" : ""}>Music</button>
          <button onClick={() => setCurrentTab("stories")} className={currentTab === "stories" ? "active" : ""}>Stories</button>
          <button onClick={() => setCurrentTab("history")} className={currentTab === "history" ? "active" : ""}>History</button>
        </div>
      </div>

      <div className="nav-center">
        <input
          placeholder="Search songs, stories, or history..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="nav-right">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="default">Sort: Default</option>
          <option value="title">Title (A–Z)</option>
          <option value="duration">Duration (Long → Short)</option>
        </select>

        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        {authUser && (
          <>
            <div className="user-badge">{authUser.name}</div>
            <button className="logout" onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
