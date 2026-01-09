// SongCard.jsx
import React, { useContext, useState } from "react";
import { PlayerContext } from "../context/PlayerContext";
import "../styles/SongCard.css"; // keep/adjust styling

export default function SongCard({ song }) {
  const { currentItem, togglePlay, playItem } = useContext(PlayerContext);
  const [open, setOpen] = useState(false);

  if (!song) return null;

  const isActive = currentItem && currentItem.id === song.id;

  return (
    <div className={`song-card ${isActive ? "active" : ""}`}>
      <div className="cover-container" onClick={() => togglePlay(song)}>
        <img src={song.cover} alt={song.title} className="song-cover" />
        <div className="play-overlay">{isActive && currentItem && currentItem.src ? (currentItem && currentItem.src && currentItem.id === song.id && currentItem.isPlaying ? "⏸" : "▶") : "▶"}</div>
      </div>

      <div className="card-body">
        <h4 className="song-title">{song.title}</h4>
        <p className="song-artist">{song.artist || song.narrator || ""}</p>
      </div>

      <div className="card-actions">
        <button onClick={() => playItem(song)}>Play</button>
      </div>
    </div>
  );
}
