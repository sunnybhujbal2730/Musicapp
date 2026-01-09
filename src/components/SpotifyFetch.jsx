import React, { useState } from "react";

const SpotifyFetch = () => {
  const [query, setQuery] = useState(""); // search input
  const [songs, setSongs] = useState([]);

  const token = "YOUR_SPOTIFY_ACCESS_TOKEN"; // ⚠️ Replace with your token

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;

    const response = await fetch(
      `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=10`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();
    setSongs(data.tracks.items);
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>🎵 Spotify Song Search</h2>

      {/* Search Bar */}
      <form onSubmit={handleSearch} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search for a song..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            padding: "10px",
            width: "60%",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid gray",
          }}
        />
        <button
          type="submit"
          style={{
            marginLeft: "10px",
            padding: "10px 20px",
            backgroundColor: "#1DB954",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </form>

      {/* Song Results */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        {songs.map((song) => (
          <div
            key={song.id}
            style={{
              width: "180px",
              textAlign: "center",
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "10px",
              backgroundColor: "#f8f8f8",
            }}
          >
            <img
              src={song.album.images[0]?.url}
              alt={song.name}
              style={{
                width: "100%",
                borderRadius: "10px",
                marginBottom: "8px",
              }}
            />
            <strong>{song.name}</strong>
            <p style={{ color: "gray", fontSize: "14px" }}>
              {song.artists[0].name}
            </p>
            <audio controls style={{ width: "100%" }}>
              <source src={song.preview_url} type="audio/mpeg" />
              Your browser does not support audio playback.
            </audio>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpotifyFetch;
