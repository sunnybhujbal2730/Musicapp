// src/components/PodcastCard.jsx
import React, { useContext, useState } from "react";
import { PlayerContext } from "../context/PlayerContext";
import PodcastTranscriptModal from "./PodcastTranscriptModal";
import "../styles/SongCard.css"; // reuse styles

export default function PodcastCard({ podcast }) {
  const { currentItem, togglePlay, likedIds, toggleLike, playNext } =
    useContext(PlayerContext);
  const [openTranscript, setOpenTranscript] = useState(false);

  const isActive = currentItem && currentItem.id === podcast.id;
  const liked = likedIds.includes(podcast.id);

  return (
    <>
      <div className={`song-card ${isActive ? "active" : ""}`}>
        <div className="cover-container" onClick={() => togglePlay(podcast)}>
          <img src={podcast.cover} alt={podcast.title} className="song-cover" />
          <div className="play-overlay">▶</div>
        </div>

        <div className="card-body">
          <div className="title-row">
            <h4 className="song-title">{podcast.title}</h4>
            <button
              className={`like-btn ${liked ? "liked" : ""}`}
              onClick={() => toggleLike(podcast.id)}
            >
              {liked ? "❤️" : "🤍"}
            </button>
          </div>
          <p className="song-artist">{podcast.host}</p>
        </div>

        <div className="card-actions">
          <button
            onClick={() => playNext(podcast.id)}
            className="action-btn play-next"
          >
            ➕ Play Next
          </button>
          <button
            onClick={() => setOpenTranscript(true)}
            className="action-btn lyrics-btn"
          >
            🗒 Transcript
          </button>
        </div>
      </div>

      {openTranscript && (
        <PodcastTranscriptModal
          podcast={podcast}
          onClose={() => setOpenTranscript(false)}
        />
      )}
    </>
  );
}
