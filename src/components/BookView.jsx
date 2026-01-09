// src/components/BookView.jsx
import React from "react";

export default function BookView({ title, content, onBack }) {
  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center text-white z-50 p-6 overflow-y-auto">
      <div className="max-w-3xl w-full bg-gray-900 rounded-2xl shadow-2xl p-8 border border-white/10">
        <h1 className="text-3xl font-bold mb-4 text-center">{title}</h1>
        <div className="text-gray-200 leading-relaxed text-lg whitespace-pre-line">
          {content}
        </div>

        <button
          onClick={onBack}
          className="mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-indigo-600 hover:to-purple-600 px-6 py-2 rounded-xl font-semibold shadow-md"
        >
          ← Back
        </button>
      </div>
    </div>
  );
}
