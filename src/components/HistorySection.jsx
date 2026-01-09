import React, { useEffect, useState } from "react";

export default function HistorySection() {
  const [historyList, setHistoryList] = useState([]);
  const [selectedHistory, setSelectedHistory] = useState(null);

  useEffect(() => {
    fetch("https://api.api-ninjas.com/v1/historicalevents", {
      headers: { "X-Api-Key": "YOUR_API_KEY_HERE" }
    })
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok: " + res.status);
        return res.json();
      })
      .then((data) => {
        const items = data.slice(0,12).map((h,i) => ({
          id: i,
          title: h.event,
          text: h.description || h.event
        }));
        setHistoryList(items);
      })
      .catch((err) => {
        console.error("Error loading history:", err);
        setHistoryList([
          { id: "fallback1", title: "The Rise of the Roman Empire", text: "Rome evolved from a small city into a massive empire..." },
          { id: "fallback2", title: "The Egyptian Pyramids", text: "Built as monumental tombs for pharaohs..." },
          // add more fallback items here...
        ]);
      });
  }, []);

  if (selectedHistory) {
    return (
      <section className="p-4">
        <button onClick={() => setSelectedHistory(null)}>← Back</button>
        <h3 className="text-xl font-semibold">{selectedHistory.title}</h3>
        <p className="mt-4">{selectedHistory.text}</p>
      </section>
    );
  }

  return (
    <section className="p-4">
      <h2 className="text-2xl font-bold mb-4">🏺 History</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {historyList.map((h) => (
          <div
            key={h.id}
            onClick={() => setSelectedHistory(h)}
            className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl cursor-pointer transition-transform hover:scale-105 shadow-md text-center"
          >
            <h3 className="font-semibold text-lg">{h.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
