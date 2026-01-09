// src/components/LyricsModal.jsx
import React, { useEffect, useState } from "react";
import "../styles/LyricsModal.css";

export default function LyricsModal({ song, onClose }) {
  const [lyrics, setLyrics] = useState("Loading lyrics...");
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchLyrics() {
      try {
        const response = await fetch(
          `https://api.lyrics.ovh/v1/${song.artist}/${song.title}`
        );
        const data = await response.json();

        if (data.lyrics) {
          setLyrics(data.lyrics);
        } else {
          setLyrics("Sorry, lyrics not found for this song.");
        }
      } catch (err) {
        console.error(err);
        setError("Error fetching lyrics. Please try again later.");
      }
    }

    fetchLyrics();
  }, [song]);

  return (
    <div className="lyrics-modal">
      <div className="lyrics-content">
        <button className="close-btn" onClick={onClose}>
          ✖
        </button>
        <h2>{song.title} — {song.artist}</h2>
        <pre className="lyrics-text">
          {error ? error : lyrics}
        </pre>
      </div>
    </div>
  );
}
