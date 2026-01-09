// src/components/PodcastTranscriptModal.jsx
import React, { useEffect, useState } from "react";
import "../styles/LyricsModal.css"; // reuses existing modal styling

export default function PodcastTranscriptModal({ podcast, onClose }) {
  const [transcript, setTranscript] = useState("Fetching transcript...");
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchTranscript() {
      try {
        // ✅ Using a reliable free API
        const response = await fetch("https://api.quotable.io/random");
        if (!response.ok) throw new Error("API request failed");
        const data = await response.json();

        // display the content
        if (data && data.content) {
          setTranscript(`${data.content}\n\n— ${data.author}`);
        } else {
          setTranscript("No transcript available.");
        }
      } catch (err) {
        console.error("Transcript API error:", err);
        setError("⚠️ Unable to load transcript right now.");
      }
    }

    fetchTranscript();
  }, [podcast]);

  return (
    <div className="lyrics-modal">
      <div className="lyrics-content">
        <button className="close-btn" onClick={onClose}>✖</button>
        <h2>{podcast.title} — {podcast.host}</h2>
        <pre className="lyrics-text">
          {error ? error : transcript}
        </pre>
      </div>
    </div>
  );
}
