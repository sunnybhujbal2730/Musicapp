import React, { useContext, useState } from "react";
import { PlayerContext } from "../context/PlayerContext";
import "../styles/PlaylistPanel.css";

export default function PlaylistPanel() {
  const {
    playlists = [],
    createPlaylist,
    deletePlaylist,
    queue = [],
    currentItem,
    playItem
  } = useContext(PlayerContext) || {};

  const [newName, setNewName] = useState("");
  const [open, setOpen] = useState(true);

  const handleCreate = () => {
    if (!newName.trim()) return;
    createPlaylist(newName.trim());
    setNewName("");
  };

  return (
    <div className={`playlist-panel ${open ? "open" : "collapsed"} bg-white/10 rounded-2xl p-4 backdrop-blur-md`}>
      {/* HEADER */}
      <div className="panel-header flex justify-between items-center mb-3">
        <h3 className="text-lg font-semibold">🎵 Playlists & Queue</h3>
        <button
          className="toggle-btn text-xl bg-transparent hover:text-blue-400"
          onClick={() => setOpen(!open)}
        >
          {open ? "⮜" : "⮞"}
        </button>
      </div>

      {/* CONTENT */}
      {open && (
        <>
          {/* 🎧 Now Playing Queue */}
          <div className="queue-section mb-6">
            <h4 className="text-md font-semibold mb-2">Now Playing</h4>
            {(!queue || queue.length === 0) ? (
              <p className="text-gray-400 text-sm">No songs in queue</p>
            ) : (
              <ul className="space-y-2">
                {queue.map((item) => (
                  <li
                    key={item.id}
                    onClick={() => playItem(item)}
                    className={`p-2 rounded-lg cursor-pointer transition ${
                      currentItem?.id === item.id
                        ? "bg-blue-600"
                        : "bg-white/10 hover:bg-white/20"
                    }`}
                  >
                    <div className="font-medium">{item.title}</div>
                    <div className="text-sm text-gray-300">{item.artist}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* 🎶 User Playlists */}
          <div className="user-playlists">
            <h4 className="text-md font-semibold mb-2">Your Playlists</h4>
            <div className="create-row flex gap-2 mb-3">
              <input
                type="text"
                className="flex-1 p-2 rounded bg-white/20 border border-white/30 placeholder-gray-300 text-white"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="New playlist..."
              />
              <button
                className="bg-blue-500 px-3 py-1 rounded hover:bg-blue-600 transition"
                onClick={handleCreate}
              >
                ＋
              </button>
            </div>

            {playlists.length === 0 ? (
              <p className="text-gray-400 text-sm">No playlists yet</p>
            ) : (
              <ul className="playlist-list space-y-2">
                {playlists.map((p) => (
                  <li
                    key={p.id}
                    className="playlist-item flex justify-between items-center bg-white/10 hover:bg-white/20 p-2 rounded-lg"
                  >
                    <span>{p.name}</span>
                    <button
                      className="delete-btn text-red-400 hover:text-red-600"
                      onClick={() => deletePlaylist(p.id)}
                    >
                      🗑
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}
