import React, { useState, useEffect } from "react";

const JamendoFetch = () => {
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const res = await fetch(
          "https://api.jamendo.com/v3.0/tracks/?client_id=YOUR_CLIENT_ID&format=jsonpretty&limit=12"
        );
        const data = await res.json();
        setSongs(data.results);
      } catch (err) {
        console.error("Error fetching Jamendo songs:", err);
      }
    };

    fetchSongs();
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>🎧 Full Songs (Jamendo API)</h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {songs.map((song) => (
          <div
            key={song.id}
            style={{
              width: "200px",
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "10px",
              backgroundColor: "#f9f9f9",
            }}
          >
            <img
              src={song.album_image}
              alt={song.name}
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h4>{song.name}</h4>
            <p style={{ fontSize: "14px", color: "gray" }}>{song.artist_name}</p>
            <audio controls style={{ width: "100%" }}>
              <source src={song.audio} type="audio/mpeg" />
              Your browser does not support audio playback.
            </audio>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JamendoFetch;
