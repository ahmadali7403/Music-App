import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { Play } from "lucide-react";
import { motion } from "framer-motion";

import albums from "../data/albums";
import artists from "../data/artists";
import tracks from "../data/tracks";
import playlists from "../data/playlists";
import usePlayerStore from "../store/playerStore";

const formatDuration = (seconds) => {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "00:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds,
  ).padStart(2, "0")}`;
};

const Equalizer = () => {
  return (
    <div
      className="flex h-4 items-end gap-[2px]"
      role="status"
      aria-label="Currently playing"
    >
      <motion.span
        className="w-[3px] rounded-full bg-accent"
        animate={{
          height: ["35%", "100%", "55%"],
        }}
        transition={{
          duration: 0.7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.span
        className="w-[3px] rounded-full bg-accent"
        animate={{
          height: ["70%", "40%", "100%"],
        }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.span
        className="w-[3px] rounded-full bg-accent"
        animate={{
          height: ["100%", "50%", "75%"],
        }}
        transition={{
          duration: 0.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};

const AlbumDetail = () => {
  const { id } = useParams();

  const currentTrack = usePlayerStore((state) => state.currentTrack);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const playTrack = usePlayerStore((state) => state.playTrack);
  const togglePlay = usePlayerStore((state) => state.togglePlay);

  const album = albums.find((item) => item.id === id);
  const playlist = playlists.find((item) => item.id === id);

  const isPlaylist = Boolean(playlist);

  const detailTracks = useMemo(() => {
    if (album) {
      return tracks.filter((track) => track.albumId === album.id);
    }

    if (playlist) {
      return playlist.trackIds
        .map((trackId) => tracks.find((track) => track.id === trackId))
        .filter(Boolean);
    }

    return [];
  }, [album, playlist]);

  const title = album?.title || playlist?.name || "Not Found";

  const cover = album?.cover || playlist?.cover || tracks[0]?.cover;

  const artist = album
    ? artists.find((item) => item.id === album.artistId)
    : null;

  const owner = artist?.name || playlist?.owner || "Your Collection";

  const totalDuration = detailTracks.reduce(
    (total, track) => total + (track.duration || 0),
    0,
  );

  const handlePlayTrack = (track) => {
    playTrack(track, detailTracks);
  };

  const handleTrackKeyDown = (event, track) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();

      if (currentTrack?.id === track.id) {
        togglePlay();
      } else {
        handlePlayTrack(track);
      }
    }
  };

  if (!album && !playlist) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-[60vh] items-center justify-center px-4"
      >
        <div className="text-center">
          <h1 className="font-display text-3xl font-bold">Not Found</h1>

          <p className="mt-2 text-sm text-text-muted sm:text-base">
            The album or playlist you're looking for doesn't exist.
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="pb-8">
      {/* =========================
          HEADER
      ========================= */}

      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.45,
          ease: "easeOut",
        }}
        className="
          flex
          flex-col
          gap-6
          md:flex-row
          md:items-end
          md:gap-8
        "
      >
        {/* COVER */}

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.5,
            ease: "easeOut",
          }}
          className="
            mx-auto
            w-full
            max-w-[260px]
            shrink-0
            sm:max-w-[280px]
            md:mx-0
            md:max-w-[256px]
            lg:max-w-[280px]
          "
        >
          <motion.img
            src={cover}
            alt={title}
            loading="eager"
            whileHover={{
              scale: 1.025,
            }}
            transition={{
              duration: 0.3,
              ease: "easeOut",
            }}
            className="
              aspect-square
              w-full
              rounded-2xl
              object-cover
              shadow-2xl
            "
          />
        </motion.div>

        {/* HEADER INFO */}

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.45,
            delay: 0.1,
            ease: "easeOut",
          }}
          className="
            min-w-0
            flex-1
            text-center
            md:text-left
          "
        >
          <p
            className="
              mb-2
              text-xs
              font-semibold
              uppercase
              tracking-[0.18em]
              text-text-muted
              sm:text-sm
            "
          >
            {isPlaylist ? "Playlist" : "Album"}
          </p>

          <h1
            className="
              break-words
              font-display
              text-3xl
              font-bold
              leading-tight
              sm:text-4xl
              lg:text-5xl
            "
          >
            {title}
          </h1>

          <div
            className="
              mt-4
              flex
              flex-wrap
              items-center
              justify-center
              gap-x-2
              gap-y-1
              text-xs
              text-text-muted
              sm:mt-5
              sm:text-sm
              md:justify-start
            "
          >
            <span className="font-medium text-text-primary">{owner}</span>

            <span aria-hidden="true">•</span>

            <span>
              {detailTracks.length}{" "}
              {detailTracks.length === 1 ? "track" : "tracks"}
            </span>

            {!isPlaylist && album?.year && (
              <>
                <span aria-hidden="true">•</span>
                <span>{album.year}</span>
              </>
            )}

            {totalDuration > 0 && (
              <>
                <span aria-hidden="true">•</span>
                <span>{formatDuration(totalDuration)}</span>
              </>
            )}
          </div>
        </motion.div>
      </motion.header>

      {/* =========================
          TRACK TABLE
      ========================= */}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.45,
          delay: 0.15,
          ease: "easeOut",
        }}
        className="
          mt-8
          overflow-hidden
          rounded-2xl
          bg-surface
          sm:mt-10
        "
      >
        {/* TABLE HEADER */}

        <div
          className="
            grid
            grid-cols-[36px_minmax(0,1fr)_70px]
            gap-3
            border-b
            border-elevated
            px-3
            py-3
            text-[10px]
            font-semibold
            uppercase
            tracking-wider
            text-text-muted
            sm:grid-cols-[40px_minmax(0,2fr)_minmax(120px,1fr)_80px]
            sm:gap-4
            sm:px-4
            sm:text-xs
            md:grid-cols-[50px_minmax(0,2fr)_minmax(160px,1fr)_100px_80px]
          "
        >
          <span>#</span>

          <span>Title</span>

          <span className="hidden sm:block">Album</span>

          <span className="hidden md:block">Plays</span>

          <span className="text-right">Time</span>
        </div>

        {/* TRACK ROWS */}

        <div>
          {detailTracks.map((track, index) => {
            const trackArtist = artists.find(
              (item) => item.id === track.artistId,
            );

            const isCurrent = currentTrack?.id === track.id;

            const isActive = isCurrent && isPlaying;

            const playCount = 1200 + (index + 1) * 847;

            return (
              <motion.div
                key={track.id}
                initial={{
                  opacity: 0,
                  y: 8,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.25,
                  delay: Math.min(index * 0.035, 0.3),
                  ease: "easeOut",
                }}
                whileHover={{
                  x: 2,
                }}
                tabIndex={0}
                role="button"
                aria-label={`${
                  isCurrent && isPlaying ? "Pause" : "Play"
                } ${track.title}`}
                onClick={() => {
                  if (isCurrent) {
                    togglePlay();
                  } else {
                    handlePlayTrack(track);
                  }
                }}
                onKeyDown={(event) => handleTrackKeyDown(event, track)}
                className={`
                  group
                  grid
                  cursor-pointer
                  outline-none

                  grid-cols-[36px_minmax(0,1fr)_70px]
                  gap-3

                  border-b
                  border-elevated/50

                  px-3
                  py-3

                  transition-colors

                  hover:bg-elevated/70
                  focus-visible:bg-elevated
                  focus-visible:ring-2
                  focus-visible:ring-inset
                  focus-visible:ring-accent

                  sm:grid-cols-[40px_minmax(0,2fr)_minmax(120px,1fr)_80px]
                  sm:gap-4
                  sm:px-4

                  md:grid-cols-[50px_minmax(0,2fr)_minmax(160px,1fr)_100px_80px]

                  ${isCurrent ? "bg-elevated/90" : ""}
                `}
              >
                {/* INDEX / PLAY / EQUALIZER */}

                <div className="flex items-center">
                  {isActive ? (
                    <Equalizer />
                  ) : (
                    <>
                      <span
                        className={`
                          text-xs
                          text-text-muted
                          group-hover:hidden
                          sm:text-sm

                          ${isCurrent ? "text-accent" : ""}
                        `}
                      >
                        {index + 1}
                      </span>

                      <Play
                        className="
                          hidden
                          h-4
                          w-4
                          fill-current
                          text-text-primary
                          group-hover:block
                          group-focus:block
                        "
                        aria-hidden="true"
                      />
                    </>
                  )}
                </div>

                {/* TITLE + ARTIST */}

                <div
                  className="
                    flex
                    min-w-0
                    items-center
                    gap-3
                  "
                >
                  <img
                    src={track.cover}
                    alt=""
                    loading="lazy"
                    className="
                      hidden
                      h-10
                      w-10
                      shrink-0
                      rounded-lg
                      object-cover
                      sm:block
                    "
                  />

                  <div className="min-w-0">
                    <p
                      className={`
                        truncate
                        text-sm
                        font-medium
                        sm:text-[15px]

                        ${isCurrent ? "text-accent" : "text-text-primary"}
                      `}
                    >
                      {track.title}
                    </p>

                    <p
                      className="
                        mt-0.5
                        truncate
                        text-[11px]
                        text-text-muted
                        sm:text-xs
                      "
                    >
                      {trackArtist?.name || "Unknown Artist"}
                    </p>
                  </div>
                </div>

                {/* ALBUM */}

                <div
                  className="
                    hidden
                    items-center
                    sm:flex
                  "
                >
                  <span
                    className="
                      truncate
                      text-sm
                      text-text-muted
                    "
                  >
                    {albums.find((item) => item.id === track.albumId)?.title ||
                      "Single"}
                  </span>
                </div>

                {/* PLAY COUNT */}

                <div
                  className="
                    hidden
                    items-center
                    md:flex
                  "
                >
                  <span className="text-sm text-text-muted">
                    {playCount.toLocaleString()}
                  </span>
                </div>

                {/* DURATION */}

                <div
                  className="
                    flex
                    items-center
                    justify-end
                  "
                >
                  <span
                    className="
                      text-xs
                      text-text-muted
                      sm:text-sm
                    "
                  >
                    {formatDuration(track.duration)}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

export default AlbumDetail;
