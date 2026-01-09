// src/App.jsx
import React, { useContext } from "react";
import { PlayerProvider, PlayerContext } from "./context/PlayerContext";

import Navbar from "./components/Navbar";
import SongsSection from "./components/SongsSection";
import StoryTalesSection from "./components/StoryTalesSection";
import HistorySection from "./components/HistorySection";
import Player from "./components/Player";
import PlaylistPanel from "./components/PlaylistPanel";
import AuthPage from "./components/AuthPage";

import "./App.css";

// -------------------- INNER APP --------------------
function AppInner() {
  const { authUser, currentTab } = useContext(PlayerContext);

  // show login page if user not logged in
  if (!authUser) {
    return <AuthPage />;
  }

  return (
    <div className="app-container bg-gradient-to-br from-black via-gray-900 to-black min-h-screen text-white flex flex-col">
      {/* 🌟 Navbar */}
      <Navbar />

      {/* 🧭 Main Layout */}
      <div className="app-body flex flex-1 overflow-hidden">
        {/* 🧩 Main Content Area */}
        <main className="main-content flex-1 p-4 overflow-y-auto space-y-8">
          {/* 🪄 Dynamic Sections */}
          {currentTab === "music" && <SongsSection />}
          {currentTab === "stories" && <StoryTalesSection />}
          {currentTab === "history" && <HistorySection />}
          {(!currentTab || currentTab === "all") && (
            <>
              <SongsSection />
              <StoryTalesSection />
              <HistorySection />
            </>
          )}
        </main>

        {/* 🎧 Playlist Sidebar */}
        <aside className="playlist-side w-[350px] bg-white/10 backdrop-blur-md border-l border-white/10 rounded-l-2xl p-4 overflow-y-auto">
          <PlaylistPanel />
        </aside>
      </div>

      {/* 🎵 Bottom Player */}
      <Player />
    </div>
  );
}

// -------------------- MAIN EXPORT --------------------
export default function App() {
  return (
    <PlayerProvider>
      <AppInner />
    </PlayerProvider>
  );
}
