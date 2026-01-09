import React, { useContext } from "react";
import { PlayerContext } from "../context/PlayerContext";
import SongCard from "./SongCard";
import "../styles/SongList.css";

export default function SongList(){
  const { getFilteredSorted } = useContext(PlayerContext);
  const songs = getFilteredSorted().filter(s => s.type === "music" || s.type === "music"); // ensure music
  return (
    <section className="song-section">
      <div className="section-header"><h2>🎵 Featured Songs</h2></div>
      <div className="song-scroll-container">
        <div className="song-row">
          {songs.map(s => <SongCard key={s.id} song={s} />)}
        </div>
      </div>
    </section>
  );
}
