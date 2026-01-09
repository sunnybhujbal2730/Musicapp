// src/components/StoriesSection.jsx
import React from "react";
import { stories } from "../data/stories";
import SongCard from "./SongCard";

export default function StoriesSection() {
  return (
    <div className="stories-section">
      <h2 className="section-title text-2xl font-bold mb-4">📖 Story Tales</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {stories.map((story) => (
          <SongCard key={story.id} song={story} />
        ))}
      </div>
    </div>
  );
}
