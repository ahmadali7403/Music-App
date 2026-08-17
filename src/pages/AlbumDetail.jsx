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
  if (!Number.isFinite(seconds)) {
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

  /*
    Find whether the ID belongs to
    an album or a playlist.
  */

  const album = albums.find((item) => item.id === id);

  const playlist = playlists.find((item) => item.id === id);

  const isPlaylist = Boolean(playlist);

  /*
    Get tracks for the current album/playlist.
  */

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

  /*
    Header information
  */

  const title = album?.title || playlist?.name || "Not Found";

  const cover = album?.cover || playlist?.cover || tracks[0]?.cover;

  const artist = album
    ? artists.find((item) => item.id === album.artistId)
    : null;

  const owner = artist?.name || playlist?.owner || "Your Collection";

  /*
    Total duration
  */

  const totalDuration = detailTracks.reduce(
    (total, track) => total + (track.duration || 0),
    0,
  );

  /*
    Play selected track.

    IMPORTANT:
    We keep the FULL track list as the queue.
    This allows Previous to work correctly.

    Example:

    1 → 2 → 3 → 4

    Click 3:

    Current = 3

    Previous → 2
    Next → 4
  */

  const handlePlayTrack = (track) => {
    playTrack(track, detailTracks);
  };

  /*
    Not found
  */

  if (!album && !playlist) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-3xl font-bold">Not Found</h1>

          <p className="mt-2 text-text-muted">
            The album or playlist you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-8">
      {/* =========================
          HEADER
      ========================= */}

      <header
        className="
          flex flex-col gap-6
          md:flex-row md:items-end
        "
      >
        {/* Album / Playlist Art */}

        <img
          src={cover}
          alt={title}
          className="
            h-52 w-52
            rounded-xl
            object-cover
            shadow-2xl

            sm:h-60 sm:w-60

            md:h-64 md:w-64
          "
        />

        {/* Header Information */}

        <div className="min-w-0">
          <p
            className="
              mb-2
              text-sm
              font-medium
              uppercase
              tracking-wider
              text-text-muted
            "
          >
            {isPlaylist ? "Playlist" : "Album"}
          </p>

          <h1
            className="
              font-display
              text-4xl
              font-bold

              sm:text-5xl

              lg:text-6xl
            "
          >
            {title}
          </h1>

          <div
            className="
              mt-5
              flex
              flex-wrap
              items-center
              gap-2
              text-sm
              text-text-muted
            "
          >
            <span
              className="
                font-medium
                text-text-primary
              "
            >
              {owner}
            </span>

            <span>•</span>

            <span>
              {detailTracks.length}{" "}
              {detailTracks.length === 1 ? "track" : "tracks"}
            </span>

            {!isPlaylist && album?.year && (
              <>
                <span>•</span>

                <span>{album.year}</span>
              </>
            )}

            {totalDuration > 0 && (
              <>
                <span>•</span>

                <span>{formatDuration(totalDuration)}</span>
              </>
            )}
          </div>
        </div>
      </header>

      {/* =========================
          TRACK TABLE
      ========================= */}

      <div
        className="
          mt-12
          overflow-hidden
          rounded-xl
          bg-surface
        "
      >
        {/* Table Header */}

        <div
          className="
            grid

            grid-cols-[40px_minmax(0,2fr)_minmax(120px,1fr)_80px]

            gap-4

            border-b
            border-elevated

            px-4
            py-3

            text-xs
            font-medium
            uppercase
            tracking-wider
            text-text-muted

            md:grid-cols-[50px_minmax(0,2fr)_minmax(160px,1fr)_100px_80px]
          "
        >
          <span>#</span>

          <span>Title</span>

          <span className="hidden sm:block">Album</span>

          <span className="hidden md:block">Plays</span>

          <span className="text-right">Time</span>
        </div>

        {/* Track Rows */}

        <div>
          {detailTracks.map((track, index) => {
            const trackArtist = artists.find(
              (item) => item.id === track.artistId,
            );

            const isCurrent = currentTrack?.id === track.id;

            const isActive = isCurrent && isPlaying;

            /*
                Mock play count.
              */

            const playCount = 1200 + (index + 1) * 847;

            return (
              <div
                key={track.id}
                onClick={() => {
                  if (isCurrent) {
                    togglePlay();
                  } else {
                    handlePlayTrack(track);
                  }
                }}
                className={`
                    group
                    grid
                    cursor-pointer

                    grid-cols-[40px_minmax(0,2fr)_minmax(120px,1fr)_80px]

                    gap-4

                    border-b
                    border-elevated/50

                    px-4
                    py-3

                    transition-colors

                    md:grid-cols-[50px_minmax(0,2fr)_minmax(160px,1fr)_100px_80px]

                    ${isCurrent ? "bg-elevated" : "hover:bg-elevated/70"}
                  `}
              >
                {/* =========================
                      INDEX / PLAY / EQUALIZER
                  ========================= */}

                <div className="flex items-center">
                  {isActive ? (
                    <Equalizer />
                  ) : (
                    <>
                      <span
                        className={`
                            text-sm
                            text-text-muted

                            group-hover:hidden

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
                          "
                      />
                    </>
                  )}
                </div>

                {/* =========================
                      TITLE + ARTIST
                  ========================= */}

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
                    className="
                        hidden
                        h-10
                        w-10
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

                          ${isCurrent ? "text-accent" : "text-text-primary"}
                        `}
                    >
                      {track.title}
                    </p>

                    <p
                      className="
                          truncate
                          text-xs
                          text-text-muted
                        "
                    >
                      {trackArtist?.name || "Unknown Artist"}
                    </p>
                  </div>
                </div>

                {/* =========================
                      ALBUM
                  ========================= */}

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

                {/* =========================
                      PLAY COUNT
                  ========================= */}

                <div
                  className="
                      hidden
                      items-center

                      md:flex
                    "
                >
                  <span
                    className="
                        text-sm
                        text-text-muted
                      "
                  >
                    {playCount.toLocaleString()}
                  </span>
                </div>

                {/* =========================
                      DURATION
                  ========================= */}

                <div
                  className="
                      flex
                      items-center
                      justify-end
                    "
                >
                  <span
                    className="
                        text-sm
                        text-text-muted
                      "
                  >
                    {formatDuration(track.duration)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AlbumDetail;
