import { useState } from "react";
import NowPlaying from "./NowPlaying";
import { NavLink, Outlet } from "react-router-dom";
import {
  Home,
  Search,
  Library,
  Music2,
  ChevronDown,
  SkipBack,
  SkipForward,
  Play,
  Pause,
  Volume2,
} from "lucide-react";

import usePlayerStore from "../store/playerStore";
import useAudioPlayer from "../hooks/useAudioPlayer";

const navItems = [
  {
    name: "Home",
    path: "/",
    icon: Home,
  },
  {
    name: "Search",
    path: "/search",
    icon: Search,
  },
  {
    name: "Library",
    path: "/library",
    icon: Library,
  },
];

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "00:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds,
  ).padStart(2, "0")}`;
};

const Layout = () => {
  const [isPlaylistsOpen, setIsPlaylistsOpen] = useState(true);
  const [isNowPlayingOpen, setIsNowPlayingOpen] = useState(false);

  // Keep the single Audio instance mounted with Layout
  useAudioPlayer();

  const currentTrack = usePlayerStore((state) => state.currentTrack);

  const isPlaying = usePlayerStore((state) => state.isPlaying);

  const progress = usePlayerStore((state) => state.progress);

  const duration = usePlayerStore((state) => state.duration);

  const volume = usePlayerStore((state) => state.volume);

  const togglePlay = usePlayerStore((state) => state.togglePlay);

  const next = usePlayerStore((state) => state.next);

  const prev = usePlayerStore((state) => state.prev);

  const seek = usePlayerStore((state) => state.seek);

  const setVolume = usePlayerStore((state) => state.setVolume);

  const handleSeek = (event) => {
    const value = Number(event.target.value);

    seek(value);
  };

  const handleVolume = (event) => {
    const value = Number(event.target.value);

    setVolume(value);
  };

  const openNowPlaying = () => {
    if (!currentTrack) return;

    setIsNowPlayingOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-text-primary">
      {/* =========================
          DESKTOP / TABLET SIDEBAR
          ========================= */}

      <aside
        className="
          fixed
          left-0
          top-0
          z-40
          hidden
          h-screen
          flex-col
          border-r
          border-elevated
          bg-surface

          md:flex
          md:w-20
          md:p-3

          lg:w-64
          lg:p-6
        "
      >
        {/* Logo */}

        <div
          className="
            mb-10
            flex
            items-center
            justify-center
            gap-3

            lg:justify-start
          "
        >
          <Music2 className="h-7 w-7 shrink-0 text-accent" />

          <span
            className="
              hidden
              font-display
              text-xl
              font-bold

              lg:block
            "
          >
            MusicApp
          </span>
        </div>

        {/* Navigation */}

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                title={item.name}
                className={({ isActive }) =>
                  `
                    flex
                    items-center
                    justify-center
                    rounded-xl
                    px-3
                    py-3
                    transition-colors

                    lg:justify-start
                    lg:gap-3
                    lg:px-4

                    ${
                      isActive
                        ? "bg-elevated text-accent"
                        : "text-text-muted hover:bg-elevated hover:text-text-primary"
                    }
                  `
                }
              >
                <Icon className="h-5 w-5 shrink-0" />

                <span className="hidden lg:block">{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Playlists */}

        <div className="mt-10">
          <button
            onClick={() => setIsPlaylistsOpen((prev) => !prev)}
            className="
              flex
              w-full
              items-center
              justify-center
              rounded-xl
              px-3
              py-2
              text-xs
              font-semibold
              uppercase
              tracking-wider
              text-text-muted
              transition-colors
              hover:text-text-primary

              lg:justify-between
              lg:px-4
            "
            title="Playlists"
          >
            <span className="hidden lg:block">Playlists</span>

            <ChevronDown
              className={`
                hidden
                h-4
                w-4
                transition-transform
                lg:block

                ${isPlaylistsOpen ? "rotate-0" : "-rotate-90"}
              `}
            />
          </button>

          {isPlaylistsOpen && (
            <div
              className="
                mt-2
                hidden
                rounded-xl
                border
                border-elevated
                p-4
                text-sm
                text-text-muted

                lg:block
              "
            >
              Playlist list coming soon...
            </div>
          )}
        </div>
      </aside>

      {/* =========================
          MAIN CONTENT
          ========================= */}

      <main
        className="
          h-[calc(100vh-254px)]
          overflow-y-auto
          pb-8

          md:ml-20
          md:h-[calc(100vh-90px)]

          lg:ml-64
        "
      >
        <div
          className="
            mx-auto
            w-full
            max-w-7xl
            px-4
            py-8

            sm:px-6

            lg:px-8
          "
        >
          <Outlet />
        </div>
      </main>

      {/* =========================
          MOBILE BOTTOM TAB BAR
          ========================= */}

      <nav
        className="
          fixed
          bottom-0
          left-0
          right-0
          z-50
          flex
          h-16
          items-center
          justify-around
          border-t
          border-elevated
          bg-surface

          md:hidden
        "
      >
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `
                  flex
                  flex-col
                  items-center
                  justify-center
                  gap-1
                  text-xs
                  transition-colors

                  ${isActive ? "text-accent" : "text-text-muted"}
                `
              }
            >
              <Icon className="h-5 w-5" />

              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* =========================
          REAL BOTTOM PLAYER
          ========================= */}

      <div
        onClick={openNowPlaying}
        className="
          fixed
          bottom-16
          left-0
          right-0
          z-40
          h-[190px]
          cursor-pointer
          border-t
          border-elevated
          bg-surface

          md:bottom-0
          md:h-[90px]
        "
      >
        <div
          className="
            mx-auto
            flex
            h-full
            max-w-7xl
            flex-col
            justify-center
            gap-3
            px-4

            md:flex-row
            md:items-center
            md:gap-6

            sm:px-6

            lg:px-8
          "
        >
          {/* Track Info */}

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              openNowPlaying();
            }}
            disabled={!currentTrack}
            className="
              flex
              min-w-0
              items-center
              gap-3
              text-left
              transition-opacity
              hover:opacity-80
              disabled:cursor-default
              disabled:opacity-100

              md:w-1/4
            "
            aria-label="Open now playing"
          >
            {currentTrack?.cover ? (
              <img
                src={currentTrack.cover}
                alt={currentTrack.title}
                className="
                  h-12
                  w-12
                  shrink-0
                  rounded-xl
                  object-cover
                "
              />
            ) : (
              <div
                className="
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  bg-elevated
                "
              >
                <Music2 className="h-5 w-5 text-text-muted" />
              </div>
            )}

            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-text-primary">
                {currentTrack?.title || "No track selected"}
              </p>

              <p className="truncate text-xs text-text-muted">
                {currentTrack
                  ? "Now playing"
                  : "Choose a song to start listening"}
              </p>
            </div>
          </button>

          {/* Controls + Seek */}

          <div
            onClick={(event) => event.stopPropagation()}
            className="flex flex-1 flex-col gap-2"
          >
            <div className="flex items-center justify-center gap-5">
              <button
                onClick={prev}
                disabled={!currentTrack}
                className="
                  text-text-muted
                  transition-colors
                  hover:text-text-primary
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
                aria-label="Previous track"
              >
                <SkipBack className="h-5 w-5" />
              </button>

              <button
                onClick={togglePlay}
                disabled={!currentTrack}
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  bg-accent
                  text-white
                  transition-transform
                  hover:scale-105
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                )}
              </button>

              <button
                onClick={next}
                disabled={!currentTrack}
                className="
                  text-text-muted
                  transition-colors
                  hover:text-text-primary
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
                aria-label="Next track"
              >
                <SkipForward className="h-5 w-5" />
              </button>
            </div>

            {/* Seek Bar */}

            <div className="flex items-center gap-2">
              <span className="w-10 text-right text-[11px] text-text-muted">
                {formatTime(progress)}
              </span>

              <input
                type="range"
                min="0"
                max={duration || 0}
                step="0.1"
                value={Math.min(progress, duration || 0)}
                onChange={handleSeek}
                disabled={!currentTrack || !duration}
                className="
                  h-1
                  flex-1
                  cursor-pointer
                  accent-accent
                  disabled:cursor-not-allowed
                "
              />

              <span className="w-10 text-[11px] text-text-muted">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Volume */}

          <div
            onClick={(event) => event.stopPropagation()}
            className="
              hidden
              items-center
              gap-2

              md:flex
              md:w-1/5
              md:justify-end
            "
          >
            <Volume2 className="h-5 w-5 text-text-muted" />

            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolume}
              className="
                w-24
                cursor-pointer
                accent-accent
              "
              aria-label="Volume"
            />
          </div>
        </div>
      </div>

      {/* =========================
          NOW PLAYING OVERLAY
          ========================= */}

      {isNowPlayingOpen && (
        <NowPlaying onClose={() => setIsNowPlayingOpen(false)} />
      )}
    </div>
  );
};

export default Layout;
