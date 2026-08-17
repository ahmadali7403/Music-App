import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";

import tracks from "../data/tracks";
import artists from "../data/artists";
import usePlayerStore from "../store/playerStore";

const TrackCard = ({ track, rowTracks }) => {
  const [isHovered, setIsHovered] = useState(false);

  const currentTrack = usePlayerStore((state) => state.currentTrack);
  const isPlaying = usePlayerStore((state) => state.isPlaying);

  const playTrack = usePlayerStore((state) => state.playTrack);
  const togglePlay = usePlayerStore((state) => state.togglePlay);

  const artist = artists.find((item) => item.id === track.artistId);

  const isCurrentTrack = currentTrack?.id === track.id;
  const isActive = isCurrentTrack && isPlaying;

  const handlePlay = () => {
    if (isCurrentTrack) {
      togglePlay();
      return;
    }

    playTrack(track, rowTracks);
  };

  return (
    <motion.article
      className="group w-44 shrink-0 cursor-pointer sm:w-48"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handlePlay}
    >
      {/* Album Art */}
      <div className="relative aspect-square overflow-hidden rounded-xl bg-surface">
        <img
          src={track.cover}
          alt={track.title}
          loading="lazy"
          className="
            h-full w-full object-cover
            transition-transform duration-300
            group-hover:scale-105
          "
        />

        {/* Hover Overlay */}
        <div
          className={`
            absolute inset-0
            flex items-center justify-center
            bg-black/30
            transition-opacity duration-200
            ${isHovered ? "opacity-100" : "opacity-0"}
          `}
        >
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
              scale: isHovered ? 1 : 0.8,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
            }}
            onClick={(event) => {
              event.stopPropagation();
              handlePlay();
            }}
            className="
              flex h-12 w-12 items-center justify-center
              rounded-full bg-accent
              text-white shadow-lg
              transition-transform
              hover:scale-105
            "
            aria-label={isActive ? "Pause track" : "Play track"}
          >
            {isActive ? (
              <Pause className="h-5 w-5 fill-current" />
            ) : (
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            )}
          </motion.button>
        </div>

        {/* Currently Playing */}
        {isActive && (
          <div
            className="
              absolute bottom-2 left-2
              rounded-lg bg-background/80
              px-2 py-1
              text-xs text-accent
            "
          >
            Playing
          </div>
        )}
      </div>

      {/* Track Info */}
      <div className="mt-3">
        <h3 className="truncate font-display text-sm font-semibold text-text-primary">
          {track.title}
        </h3>

        <p className="mt-1 truncate text-xs text-text-muted">
          {artist?.name || "Unknown Artist"}
        </p>
      </div>
    </motion.article>
  );
};

const TrackRow = ({ title, tracks: rowTracks }) => {
  return (
    <section>
      <h2 className="mb-5 font-display text-2xl font-bold">{title}</h2>

      <div
        className="
          flex gap-5 overflow-x-auto
          scroll-smooth
          pb-3
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        {rowTracks.map((track) => (
          <TrackCard key={track.id} track={track} rowTracks={rowTracks} />
        ))}
      </div>
    </section>
  );
};

const Home = () => {
  const recentlyPlayed = tracks.slice(0, 8);

  const madeForYou = tracks.slice(7, 15);

  const trendingNow = tracks.slice(3, 11);

  return (
    <div className="space-y-12">
      {/* Header */}
      <header>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          Good morning
        </h1>

        <p className="mt-2 text-text-muted">Your music, your mood.</p>
      </header>

      {/* Recently Played */}
      <TrackRow title="Recently Played" tracks={recentlyPlayed} />

      {/* Made For You */}
      <TrackRow title="Made For You" tracks={madeForYou} />

      {/* Trending Now */}
      <TrackRow title="Trending Now" tracks={trendingNow} />
    </div>
  );
};

export default Home;
