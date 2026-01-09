// src/context/PlayerContext.jsx
import React, { createContext, useEffect, useRef, useState } from "react";

export const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
  // UI state
  const [authUser, setAuthUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("authUser")) || null; } catch { return null; }
  });
  const [currentTab, setCurrentTab] = useState("music");
  const [searchTerm, setSearchTerm] = useState("");

  // Player state
  const audioRef = useRef(null);
  const [currentItem, setCurrentItem] = useState(null); // { id, title, src, ... }
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);

  // Persist auth
  useEffect(() => {
    localStorage.setItem("authUser", JSON.stringify(authUser));
  }, [authUser]);

  // sync volume/mute to audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
      audioRef.current.muted = muted;
    }
  }, [volume, muted]);

  // helper: safe cleanup existing audio element
  const cleanupAudio = () => {
    const a = audioRef.current;
    if (!a) return;
    try {
      a.onloadedmetadata = null;
      a.ontimeupdate = null;
      a.onended = null;
      a.pause();
    } catch (e) { /* ignore */ }
    audioRef.current = null;
  };

  // create + play audio for an item (robust)
  const createAndPlay = async (item) => {
    if (!item || !item.src) {
      console.warn("createAndPlay: invalid item or missing src", item);
      return;
    }

    // stop previous
    cleanupAudio();

    try {
      const a = new Audio(item.src);
      a.crossOrigin = "anonymous";
      a.preload = "auto";
      a.volume = volume;

      a.onloadedmetadata = () => {
        setDuration(a.duration || item.duration || 0);
      };
      a.ontimeupdate = () => setCurrentTime(a.currentTime || 0);
      a.onended = () => setIsPlaying(false);

      audioRef.current = a;
      setCurrentItem(item);

      const p = a.play();
      if (p && typeof p.then === "function") {
        await p;
      }
      setIsPlaying(true);
      // console.log("Playing:", item.title || item.id);
    } catch (err) {
      console.warn("Audio play() failed:", err);
      setIsPlaying(false);
    }
  };

  // public controls
  const playItem = (item) => createAndPlay(item);

  const togglePlay = (item) => {
    // if item provided & different -> play it
    if (item && item.id !== currentItem?.id) {
      createAndPlay(item);
      return;
    }

    // else toggle existing audio
    const a = audioRef.current;
    if (!a) {
      // nothing loaded; if item passed, play it
      if (item) createAndPlay(item);
      return;
    }
    if (isPlaying) {
      try { a.pause(); } catch (e) {}
      setIsPlaying(false);
    } else {
      const p = a.play();
      if (p && typeof p.then === "function") {
        p.then(() => setIsPlaying(true)).catch((err) => {
          console.warn("togglePlay: play rejected:", err);
          setIsPlaying(false);
        });
      } else {
        setIsPlaying(true);
      }
    }
  };

  const pause = () => {
    try { audioRef.current?.pause(); } catch (e) {}
    setIsPlaying(false);
  };
  const resume = () => {
    try {
      const p = audioRef.current?.play();
      if (p && typeof p.then === "function") {
        p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      } else {
        setIsPlaying(true);
      }
    } catch (e) { setIsPlaying(false); }
  };

  const seekTo = (t) => {
    try {
      if (audioRef.current) audioRef.current.currentTime = t;
      setCurrentTime(t);
    } catch (e) { console.warn("seekTo failed", e); }
  };

  const setVol = (v) => {
    const vv = Math.max(0, Math.min(1, Number(v) || 0));
    setVolume(vv);
    if (audioRef.current) audioRef.current.volume = vv;
    setMuted(vv === 0);
  };

  const toggleMute = () => {
    setMuted((m) => {
      const nm = !m;
      if (audioRef.current) audioRef.current.muted = nm;
      return nm;
    });
  };

  // Auth helpers
  const login = (username) => {
    if (!username) return;
    const user = { name: username };
    setAuthUser(user);
    localStorage.setItem("authUser", JSON.stringify(user));
  };
  const logout = () => {
    setAuthUser(null);
    localStorage.removeItem("authUser");
  };

  return (
    <PlayerContext.Provider
      value={{
        // auth
        authUser, login, logout,

        // UI
        currentTab, setCurrentTab,
        searchTerm, setSearchTerm,

        // player
        audioRef,
        currentItem,
        isPlaying,
        currentTime,
        duration,
        volume,
        muted,
        playItem,
        togglePlay,
        pause,
        resume,
        seekTo,
        setVol,
        toggleMute,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};
