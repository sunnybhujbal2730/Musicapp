// Player.jsx
import React, { useContext, useRef, useState, useEffect } from "react";
import { PlayerContext } from "../context/PlayerContext";
import "../styles/Player.css"; // keep or adjust style path

function fmt(s = 0) {
  const mm = Math.floor(s / 60);
  const ss = Math.floor(s % 60).toString().padStart(2, "0");
  return `${mm}:${ss}`;
}

export default function Player() {
  const {
    currentItem,
    isPlaying,
    togglePlay,
    pause,
    resume,
    audioRef,
    currentTime,
    duration,
    seekTo,
    volume,
    setVol,
    muted,
    toggleMute,
  } = useContext(PlayerContext);

  const progressRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleSeek = (e) => {
    if (!progressRef.current) return;
    const rect = progressRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, x / rect.width));
    const t = (audioRef.current?.duration || duration || 0) * ratio;
    seekTo(t);
  };

  useEffect(() => {
    // if user clicks on play in card while audioRef created, keep UI synced
    const a = audioRef.current;
    if (!a) return;
    const onTime = () => {};
    a.addEventListener("timeupdate", onTime);
    return () => a.removeEventListener("timeupdate", onTime);
  }, [audioRef]);

  if (!currentItem) {
    return <div className="player">No item playing</div>;
  }

  const progress = (currentTime / (duration || audioRef.current?.duration || 1)) * 100;

  return (
    <div className="player">
      <div className="left">
        <img src={currentItem.cover} alt="cover" className="player-cover" />
        <div className="meta">
          <div className="title">{currentItem.title}</div>
          <div className="artist">{currentItem.artist || currentItem.narrator || ""}</div>
        </div>
      </div>

      <div className="center">
        <div className="controls">
          <button onClick={() => {
            // if togglePlay called without param toggles current
            togglePlay();
          }}>{isPlaying ? "⏸" : "▶️"}</button>
        </div>

        <div className="progress-row">
          <div className="t left">{fmt(currentTime)}</div>
          <div className="progress" ref={progressRef} onClick={handleSeek}>
            <div className="bar" style={{ width: `${progress}%` }} />
          </div>
          <div className="t right">{fmt(duration || audioRef.current?.duration || 0)}</div>
        </div>
      </div>

      <div className="right">
        <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(e) => setVol(Number(e.target.value))} />
        <button onClick={toggleMute}>{muted ? "🔇" : "🔊"}</button>
      </div>
    </div>
  );
}
