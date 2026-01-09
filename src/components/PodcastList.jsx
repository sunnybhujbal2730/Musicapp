import React, { useContext } from "react";
import PodcastCard from "./PodcastCard";
import "../styles/PodcastList.css";
import { PlayerContext } from "../context/PlayerContext";

export default function PodcastList(){
  const { getFilteredSorted } = useContext(PlayerContext);
  const items = getFilteredSorted().filter(i => i.type === "podcast");
  return (
    <section className="podcast-section">
      <div className="section-header"><h2>🎙 Featured Podcasts</h2></div>
      <div className="podcast-list">
        {items.map(p => <PodcastCard key={p.id} podcast={p} />)}
      </div>
    </section>
  );
}
