import { create } from "zustand";

/*
  WHY GLOBAL STORE?

  A persistent music player needs to stay active while the user navigates
  between different pages such as Home, Search, Library, and Album/Playlist.

  If the player state was stored inside individual components, it could
  reset or become difficult to share when the user changes pages.

  Therefore, we use a global Zustand store to keep the player's state
  accessible across the entire application and maintain a persistent
  playback experience.
*/

const usePlayerStore = create((set, get) => ({
  // =========================
  // Player State
  // =========================

  currentTrack: null,
  queue: [],
  isPlaying: false,
  progress: 0,
  duration: 0,
  volume: 1,

  // =========================
  // Library State
  // =========================

  viewMode: "grid",

  // =========================
  // Player Actions
  // =========================

  playTrack: (track, newQueue = []) => {
    set({
      currentTrack: track,
      queue: newQueue.length ? newQueue : [track],
      isPlaying: true,
      progress: 0,
      duration: 0,
    });
  },

  togglePlay: () => {
    set((state) => ({
      isPlaying: !state.isPlaying,
    }));
  },

  next: () => {
    const { currentTrack, queue } = get();

    if (!currentTrack || queue.length === 0) return;

    const currentIndex = queue.findIndex(
      (track) => track.id === currentTrack.id,
    );

    const nextIndex = currentIndex + 1;

    if (nextIndex < queue.length) {
      set({
        currentTrack: queue[nextIndex],
        isPlaying: true,
        progress: 0,
        duration: 0,
      });
    } else {
      set({
        isPlaying: false,
        progress: 0,
      });
    }
  },

  prev: () => {
    const { currentTrack, queue } = get();

    if (!currentTrack || queue.length === 0) return;

    const currentIndex = queue.findIndex(
      (track) => track.id === currentTrack.id,
    );

    const prevIndex = currentIndex - 1;

    if (prevIndex >= 0) {
      set({
        currentTrack: queue[prevIndex],
        isPlaying: true,
        progress: 0,
        duration: 0,
      });
    }
  },

  seek: (time) => {
    set({
      progress: time,
    });
  },

  setVolume: (volume) => {
    set({
      volume,
    });
  },

  // =========================
  // Library Actions
  // =========================

  setViewMode: (mode) => {
    set({
      viewMode: mode,
    });
  },

  // =========================
  // Internal Audio Updates
  // =========================

  setProgress: (progress) => {
    set({
      progress,
    });
  },

  setDuration: (duration) => {
    set({
      duration,
    });
  },

  setPlaying: (isPlaying) => {
    set({
      isPlaying,
    });
  },
}));

export default usePlayerStore;
