// src/components/SongsSection.jsx
import React, { useEffect, useState } from "react";
import SongCard from "./SongCard";
import "../styles/SongSection.css";

export default function SongsSection() {
  const [songs, setSongs] = useState([]);
  const [query, setQuery] = useState("Ed Sheeran");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function fetchSongs() {
      setLoading(true);
      try {
        const term = encodeURIComponent(query.trim());
        const url = `https://itunes.apple.com/search?term=${term}&entity=song&limit=20`;
        const res = await fetch(url, { signal: controller.signal });
        const data = await res.json();

        const formatted = (data.results || []).map((t) => ({
          id: String(t.trackId || t.collectionId || Math.random()),
          title: t.trackName || "Unknown",
          artist: t.artistName || "Unknown",
          cover: t.artworkUrl100
            ? t.artworkUrl100.replace("100x100bb", "300x300bb")
            : "",
          src: t.previewUrl || "",
        }));
        setSongs(formatted);
      } catch (e) {
        if (e.name !== "AbortError") console.error(e);
        setSongs([]);
      } finally {
        setLoading(false);
      }
    }

    fetchSongs();
    return () => controller.abort();
  }, [query]);

  return (
    <section
      className="songs-section relative px-8 pt-24 pb-12"
      style={{
        width: "100%",
        maxWidth: "calc(100% - 350px)", // ✅ keeps your right panel space intact
        marginRight: "auto",
      }}
    >
      {/* --- Search Bar Header --- */}
      <div
        className="songs-header flex justify-between items-center flex-wrap gap-4 bg-gradient-to-r from-black/70 via-gray-900/70 to-black/60 backdrop-blur-lg p-4 rounded-xl shadow-md border border-white/10 mb-8"
        style={{
          position: "relative",
          top: "0",
          zIndex: 10,
        }}
      >
        <h2 className="text-2xl font-bold text-white tracking-wide">🎵 Songs</h2>

        <input
          type="text"
          className="bg-white/20 text-white placeholder-white/70 px-4 py-2 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all w-[280px] md:w-[340px]"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search artist or track..."
        />
      </div>

      {/* --- Songs Grid --- */}
      <div>
        {loading ? (
          <p className="text-gray-300 text-center">Loading...</p>
        ) : (
          <div className="songs-list grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
            {songs.length === 0 ? (
              <div className="text-gray-400">No songs found.</div>
            ) : (
              songs.map((s) => <SongCard key={s.id} song={s} />)
            )}
          </div>
        )}
      </div>
    </section>
  );
}
