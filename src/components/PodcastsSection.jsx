import React, { useEffect, useState, useContext } from "react";
import { PlayerContext } from "../context/PlayerContext";
import "../styles/PodcastsSection.css";

export default function PodcastsSection() {
  const { togglePlay } = useContext(PlayerContext);

  const [podcasts, setPodcasts] = useState([]);

  useEffect(() => {
    const fetchPodcasts = async () => {
      try {
        const res = await fetch(
          "https://itunes.apple.com/search?term=motivation&media=podcast&limit=12"
        );
        const data = await res.json();
        console.log("Fetched podcasts:", data.results);
        setPodcasts(data.results || []);
      } catch (err) {
        console.error("Error fetching podcasts:", err);
      }
    };
    fetchPodcasts();
  }, []);

  const handlePlay = (podcast) => {
    console.log("Playing podcast:", podcast);

    // Some podcasts don’t include audio preview, so we fall back to a demo
    const audioUrl =
      podcast.feedUrl ||
      podcast.previewUrl ||
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

    togglePlay({
      title: podcast.collectionName || "Unknown Podcast",
      artist: podcast.artistName || "Unknown Host",
      image: podcast.artworkUrl600 || podcast.artworkUrl100,
      audio: audioUrl,
    });
  };

  return (
    <section className="section">
      <h2 className="section-title">🎧 Featured Podcasts</h2>

      {podcasts.length === 0 ? (
        <p>No podcasts found 😢</p>
      ) : (
        <div className="podcast-scroll">
          {podcasts.map((podcast, index) => (
            <div
              key={index}
              className="podcast-card"
              onClick={() => handlePlay(podcast)}
            >
              <img
                src={podcast.artworkUrl600 || podcast.artworkUrl100}
                alt={podcast.collectionName}
                className="podcast-img"
              />
              <div className="podcast-info">
                <h4>{podcast.collectionName}</h4>
                <p>{podcast.artistName}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
