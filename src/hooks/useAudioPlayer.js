import { useEffect, useRef } from "react";
import usePlayerStore from "../store/playerStore";

const useAudioPlayer = () => {
  const audioRef = useRef(null);

  const currentTrack = usePlayerStore((state) => state.currentTrack);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const queue = usePlayerStore((state) => state.queue);
  const volume = usePlayerStore((state) => state.volume);

  const setProgress = usePlayerStore((state) => state.setProgress);
  const setDuration = usePlayerStore((state) => state.setDuration);
  const setPlaying = usePlayerStore((state) => state.setPlaying);

  const next = usePlayerStore((state) => state.next);
  const prev = usePlayerStore((state) => state.prev);

  /*
    Create ONE Audio instance.

    This hook is mounted by the persistent Layout,
    so the Audio object does not get recreated when
    the user navigates between routes.
  */
  if (!audioRef.current) {
    audioRef.current = new Audio();
  }

  const audio = audioRef.current;

  // Track change
  useEffect(() => {
    if (!currentTrack) return;

    audio.src = currentTrack.audioUrl;
    audio.load();

    if (isPlaying) {
      audio.play().catch((error) => {
        console.error("Audio playback failed:", error);
        setPlaying(false);
      });
    }
  }, [currentTrack]);

  // Play / pause
  useEffect(() => {
    if (!currentTrack) return;

    if (isPlaying) {
      audio.play().catch((error) => {
        console.error("Audio playback failed:", error);
        setPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrack]);

  // Volume
  useEffect(() => {
    audio.volume = volume;
  }, [volume]);

  // Audio events
  useEffect(() => {
    const handleTimeUpdate = () => {
      setProgress(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      next();
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [next, setProgress, setDuration]);

  return {
    audio,
  };
};

export default useAudioPlayer;
