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

const usePlayerStore = create((set) => ({
  // Player state
  currentTrack: null,
  queue: [],
  isPlaying: false,
  progress: 0,
  duration: 0,
  volume: 1,

  // Player actions — logic will be added later
  playTrack: () => {},
  togglePlay: () => {},
  next: () => {},
  prev: () => {},
  seek: () => {},
  setVolume: () => {},
}));

export default usePlayerStore;
