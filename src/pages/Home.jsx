import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";

import tracks from "../data/tracks";
import artists from "../data/artists";
import usePlayerStore from "../store/playerStore";

const TrackCard = ({ track, rowTracks }) => {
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

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handlePlay();
    }
  };

  return (
    <motion.article
      className="group w-44 shrink-0 cursor-pointer outline-none sm:w-48"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      tabIndex={0}
      role="button"
      aria-label={`${isActive ? "Pause" : "Play"} ${track.title}`}
      onKeyDown={handleKeyDown}
      onClick={handlePlay}
    >
      {/* Album Art */}
      <div
        className="
          relative
          aspect-square
          overflow-hidden
          rounded-xl
          bg-surface
          shadow-md
        "
      >
        <motion.img
          src={track.cover}
          alt={track.title}
          loading="lazy"
          className="h-full w-full object-cover"
          whileHover={{ scale: 1.07 }}
          transition={{
            duration: 0.35,
            ease: "easeOut",
          }}
        />

        {/* Hover Overlay */}
        <motion.div
          className="
            absolute
            inset-0
            flex
            items-center
            justify-center
            bg-black/30
          "
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          <motion.button
            type="button"
            initial={{
              scale: 0.75,
              opacity: 0,
            }}
            whileHover={{ scale: 1.08 }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            transition={{
              type: "spring",
              stiffness: 350,
              damping: 20,
            }}
            onClick={(event) => {
              event.stopPropagation();
              handlePlay();
            }}
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              bg-accent
              text-white
              shadow-xl
              outline-none
              transition-shadow
              hover:shadow-2xl
              focus-visible:ring-2
              focus-visible:ring-white
              focus-visible:ring-offset-2
              focus-visible:ring-offset-black
            "
            aria-label={
              isActive ? `Pause ${track.title}` : `Play ${track.title}`
            }
          >
            {isActive ? (
              <Pause className="h-5 w-5 fill-current" />
            ) : (
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            )}
          </motion.button>
        </motion.div>

        {/* Currently Playing */}
        {isActive && (
          <motion.div
            initial={{
              opacity: 0,
              y: 5,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="
              absolute
              bottom-2
              left-2
              rounded-lg
              bg-background/80
              px-2
              py-1
              text-xs
              font-medium
              text-accent
              backdrop-blur-sm
            "
          >
            Playing
          </motion.div>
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
    <motion.section
      initial={{
        opacity: 0,
        y: 18,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.4,
        ease: "easeOut",
      }}
    >
      <h2 className="mb-5 font-display text-2xl font-bold">{title}</h2>

      <div
        className="
          flex
          gap-5
          overflow-x-auto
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
    </motion.section>
  );
};

const Home = () => {
  const hour = new Date().getHours();

  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const recentlyPlayed = tracks.slice(0, 8);
  const madeForYou = tracks.slice(7, 15);
  const trendingNow = tracks.slice(3, 11);

  return (
    <div className="space-y-12">
      {/* Header */}
      <motion.header
        initial={{
          opacity: 0,
          y: -10,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.4,
        }}
      >
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          {greeting}
        </h1>

        <p className="mt-2 text-text-muted">Your music, your mood.</p>
      </motion.header>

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
