// src/data/podcasts.js

const podcastsData = [
  {
    id: "p1",
    title: "Tech Talk Weekly",
    artist: "Sarah Johnson",
    cover: "https://images.unsplash.com/photo-1556761175-4b46a572b786",
    desc: "Your weekly dose of technology insights and trends.",
    src: "/podcasts/techtalk.mp3",
    type: "podcast",
    duration: 1200, // seconds (20 min)
  },
  {
    id: "p2",
    title: "Mindful Minutes",
    artist: "David Chen",
    cover: "https://images.unsplash.com/photo-1497339100210-9e87df79c218",
    desc: "Relax and unwind with short guided meditations.",
    src: "/podcasts/mindful.mp3",
    type: "podcast",
    duration: 600,
  },
  {
    id: "p3",
    title: "Startup Stories",
    artist: "Elena Brown",
    cover: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    desc: "Conversations with entrepreneurs building the future.",
    src: "/podcasts/startup.mp3",
    type: "podcast",
    duration: 1800,
  },
  {
    id: "p4",
    title: "History Unfolded",
    artist: "Tom Anderson",
    cover: "https://images.unsplash.com/photo-1534126511673-b6899657816a",
    desc: "Discover untold stories from the pages of history.",
    src: "/podcasts/history.mp3",
    type: "podcast",
    duration: 1500,
  },
  {
    id: "p5",
    title: "The Daily Byte",
    artist: "Lisa Torres",
    cover: "https://images.unsplash.com/photo-1494173853739-c21f58b16055",
    desc: "Morning headlines and global insights in under 15 minutes.",
    src: "/podcasts/dailybyte.mp3",
    type: "podcast",
    duration: 900,
  },
  {
    id: "p6",
    title: "Chill & Vibe",
    artist: "RJ Ananya",
    cover: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    desc: "A relaxed late-night show with smooth tunes and talk.",
    src: "/podcasts/chill.mp3",
    type: "podcast",
    duration: 2400,
  },
];

export default podcastsData; // ✅ fixed export
