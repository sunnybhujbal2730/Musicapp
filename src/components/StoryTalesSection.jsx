import React, { useEffect, useState } from "react";

export default function StoryTalesSection() {
  const [stories, setStories] = useState([]);
  const [selectedStory, setSelectedStory] = useState(null);

  useEffect(() => {
    fetch("https://api.sampleapis.com/futurama/quotes")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        const items = data.slice(0,12).map((s,i) => ({
          id: i,
          title: s.character,
          text: s.quote
        }));
        setStories(items);
      })
      .catch((err) => {
        console.error("Error loading stories:", err);
        setStories([
          { id: "fallback1", title: "The Fox and the Grapes", text: "A hungry fox tried to reach grapes hanging high on a vine..." },
          { id: "fallback2", title: "The Lion and the Mouse", text: "A small mouse helped a lion, proving kindness is never wasted." },
          // add more fallback stories here...
        ]);
      });
  }, []);

  if (selectedStory) {
    return (
      <section className="p-4">
        <button onClick={() => setSelectedStory(null)}>← Back</button>
        <h3 className="text-xl font-semibold">{selectedStory.title}</h3>
        <p className="mt-4">{selectedStory.text}</p>
      </section>
    );
  }

  return (
    <section className="p-4">
      <h2 className="text-2xl font-bold mb-4">📚 Stories</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {stories.map((s) => (
          <div
            key={s.id}
            onClick={() => setSelectedStory(s)}
            className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl cursor-pointer transition-transform hover:scale-105 shadow-md text-center"
          >
            <h3 className="font-semibold text-lg">{s.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
