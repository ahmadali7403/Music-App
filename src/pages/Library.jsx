import { motion, AnimatePresence } from "framer-motion";
import { Grid2X2, List, Play } from "lucide-react";

import tracks from "../data/tracks";
import albums from "../data/albums";
import playlists from "../data/playlists";

import usePlayerStore from "../store/playerStore";

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      delay: Math.min(index * 0.05, 0.3),
      ease: "easeOut",
    },
  }),
};

const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

const Library = () => {
  const viewMode = usePlayerStore((state) => state.viewMode);

  const setViewMode = usePlayerStore((state) => state.setViewMode);

  const playTrack = usePlayerStore((state) => state.playTrack);

  const handlePlayPlaylist = (playlist) => {
    const playlistTracks = tracks.filter((track) =>
      playlist.trackIds?.includes(track.id),
    );

    if (playlistTracks.length === 0) return;

    playTrack(playlistTracks[0], playlistTracks);
  };

  const handlePlayAlbum = (album) => {
    const albumTracks = tracks.filter((track) => track.albumId === album.id);

    if (albumTracks.length === 0) return;

    playTrack(albumTracks[0], albumTracks);
  };

  const handleKeyboardPlay = (event, callback) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      callback();
    }
  };

  const renderCard = (item, type, index) => {
    const title = item.name || item.title;
    const image = item.cover || item.image;

    const handlePlay =
      type === "playlist"
        ? () => handlePlayPlaylist(item)
        : () => handlePlayAlbum(item);

    return (
      <motion.article
        key={`${type}-${item.id}`}
        custom={index}
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover={{
          y: -5,
        }}
        transition={{
          duration: 0.2,
        }}
        tabIndex={0}
        role="button"
        aria-label={`${title} ${type}`}
        onKeyDown={(event) => handleKeyboardPlay(event, handlePlay)}
        className="
          group
          cursor-pointer
          rounded-2xl
          bg-surface
          p-3
          outline-none
          transition-colors
          hover:bg-elevated
          focus-visible:ring-2
          focus-visible:ring-accent
          sm:p-4
        "
        onClick={handlePlay}
      >
        {/* COVER */}

        <div className="relative overflow-hidden rounded-xl">
          <motion.img
            src={image}
            alt={title}
            loading="lazy"
            className="
              aspect-square
              w-full
              object-cover
            "
            whileHover={{
              scale: 1.06,
            }}
            transition={{
              duration: 0.35,
              ease: "easeOut",
            }}
          />

          {/* PLAY BUTTON */}

          <motion.button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              handlePlay();
            }}
            initial={{
              opacity: 0,
              scale: 0.8,
              y: 8,
            }}
            whileHover={{
              scale: 1.08,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            className="
              absolute
              bottom-3
              right-3
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              bg-accent
              text-white
              opacity-0
              shadow-xl
              transition-opacity
              duration-200
              group-hover:opacity-100
              group-focus-within:opacity-100
              sm:h-11
              sm:w-11
            "
            aria-label={`Play ${title}`}
          >
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </motion.button>
        </div>

        {/* INFO */}

        <div className="mt-3 sm:mt-4">
          <h3 className="truncate font-display text-sm font-semibold sm:text-base">
            {title}
          </h3>

          <p className="mt-1 text-xs text-text-muted sm:text-sm">
            {type === "playlist" ? "Playlist" : "Album"}
          </p>
        </div>
      </motion.article>
    );
  };

  return (
    <div className="space-y-8 pb-8 sm:space-y-10">
      {/* =========================
          HEADER
      ========================= */}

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
          ease: "easeOut",
        }}
        className="
          flex
          flex-col
          gap-4
          sm:flex-row
          sm:items-end
          sm:justify-between
        "
      >
        <div className="min-w-0">
          <h1 className="font-display text-3xl font-bold sm:text-4xl">
            Your Library
          </h1>

          <p className="mt-2 text-sm text-text-muted sm:text-base">
            Your saved playlists and albums.
          </p>
        </div>

        {/* VIEW TOGGLE */}

        <div
          className="
            flex
            w-fit
            items-center
            rounded-xl
            bg-surface
            p-1
          "
          role="group"
          aria-label="Library view mode"
        >
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            aria-label="Switch to grid view"
            aria-pressed={viewMode === "grid"}
            className={`
              flex
              min-h-9
              items-center
              gap-2
              rounded-lg
              px-3
              py-2
              text-sm
              outline-none
              transition-colors
              focus-visible:ring-2
              focus-visible:ring-accent

              ${
                viewMode === "grid"
                  ? "bg-elevated text-accent"
                  : "text-text-muted hover:text-text-primary"
              }
            `}
          >
            <Grid2X2 className="h-4 w-4" />

            <span className="hidden sm:block">Grid</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("list")}
            aria-label="Switch to list view"
            aria-pressed={viewMode === "list"}
            className={`
              flex
              min-h-9
              items-center
              gap-2
              rounded-lg
              px-3
              py-2
              text-sm
              outline-none
              transition-colors
              focus-visible:ring-2
              focus-visible:ring-accent

              ${
                viewMode === "list"
                  ? "bg-elevated text-accent"
                  : "text-text-muted hover:text-text-primary"
              }
            `}
          >
            <List className="h-4 w-4" />

            <span className="hidden sm:block">List</span>
          </button>
        </div>
      </motion.header>

      {/* =========================
          EMPTY STATE
      ========================= */}

      {albums.length === 0 && playlists.length === 0 && (
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.98,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          className="
            flex
            min-h-[40vh]
            items-center
            justify-center
            rounded-2xl
            bg-surface
            px-5
            text-center
          "
        >
          <div>
            <h2 className="font-display text-xl font-bold">
              Your library is empty
            </h2>

            <p className="mt-2 text-sm text-text-muted">
              Albums and playlists you save will appear here.
            </p>
          </div>
        </motion.div>
      )}

      {/* =========================
          GRID VIEW
      ========================= */}

      <AnimatePresence mode="wait">
        {viewMode === "grid" && (
          <motion.div
            key="grid"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.2,
            }}
            className="space-y-10 sm:space-y-12"
          >
            {/* ALBUMS */}

            {albums.length > 0 && (
              <motion.section
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
              >
                <h2 className="mb-4 font-display text-xl font-bold sm:mb-5 sm:text-2xl">
                  Albums
                </h2>

                <div
                  className="
                    grid
                    grid-cols-2
                    gap-3
                    sm:grid-cols-3
                    sm:gap-5
                    lg:grid-cols-4
                    xl:grid-cols-5
                  "
                >
                  {albums.map((album, index) =>
                    renderCard(album, "album", index),
                  )}
                </div>
              </motion.section>
            )}

            {/* PLAYLISTS */}

            {playlists.length > 0 && (
              <motion.section
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
              >
                <h2 className="mb-4 font-display text-xl font-bold sm:mb-5 sm:text-2xl">
                  Playlists
                </h2>

                <div
                  className="
                    grid
                    grid-cols-2
                    gap-3
                    sm:grid-cols-3
                    sm:gap-5
                    lg:grid-cols-4
                    xl:grid-cols-5
                  "
                >
                  {playlists.map((playlist, index) =>
                    renderCard(playlist, "playlist", index),
                  )}
                </div>
              </motion.section>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================
          LIST VIEW
      ========================= */}

      <AnimatePresence mode="wait">
        {viewMode === "list" && (
          <motion.div
            key="list"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.2,
            }}
            className="space-y-8 sm:space-y-10"
          >
            {/* ALBUMS */}

            {albums.length > 0 && (
              <motion.section
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
              >
                <h2 className="mb-4 font-display text-xl font-bold sm:mb-5 sm:text-2xl">
                  Albums
                </h2>

                <div className="space-y-2">
                  {albums.map((album, index) => (
                    <motion.div
                      key={`album-${album.id}`}
                      custom={index}
                      variants={cardVariants}
                      initial="hidden"
                      animate="visible"
                      tabIndex={0}
                      role="button"
                      aria-label={`Play album ${album.title}`}
                      onClick={() => handlePlayAlbum(album)}
                      onKeyDown={(event) =>
                        handleKeyboardPlay(event, () => handlePlayAlbum(album))
                      }
                      className="
                        group
                        flex
                        cursor-pointer
                        items-center
                        gap-3
                        rounded-xl
                        bg-surface
                        p-2.5
                        outline-none
                        transition-colors
                        hover:bg-elevated
                        focus-visible:ring-2
                        focus-visible:ring-accent
                        sm:gap-4
                        sm:p-3
                      "
                    >
                      <motion.img
                        src={album.cover}
                        alt={album.title}
                        loading="lazy"
                        whileHover={{
                          scale: 1.04,
                        }}
                        className="
                          h-14
                          w-14
                          shrink-0
                          rounded-lg
                          object-cover
                          sm:h-16
                          sm:w-16
                        "
                      />

                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-display text-sm font-semibold sm:text-base">
                          {album.title}
                        </h3>

                        <p className="mt-1 text-xs text-text-muted sm:text-sm">
                          Album
                        </p>
                      </div>

                      <motion.button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          handlePlayAlbum(album);
                        }}
                        whileHover={{
                          scale: 1.08,
                        }}
                        whileTap={{
                          scale: 0.95,
                        }}
                        className="
                          flex
                          h-9
                          w-9
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          bg-accent
                          text-white
                          shadow-lg
                          outline-none
                          focus-visible:ring-2
                          focus-visible:ring-accent
                          focus-visible:ring-offset-2
                          focus-visible:ring-offset-surface
                          sm:h-10
                          sm:w-10
                        "
                        aria-label={`Play ${album.title}`}
                      >
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      </motion.button>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* PLAYLISTS */}

            {playlists.length > 0 && (
              <motion.section
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
              >
                <h2 className="mb-4 font-display text-xl font-bold sm:mb-5 sm:text-2xl">
                  Playlists
                </h2>

                <div className="space-y-2">
                  {playlists.map((playlist, index) => {
                    const playlistTitle = playlist.name || playlist.title;

                    return (
                      <motion.div
                        key={`playlist-${playlist.id}`}
                        custom={index}
                        variants={cardVariants}
                        initial="hidden"
                        animate="visible"
                        tabIndex={0}
                        role="button"
                        aria-label={`Play playlist ${playlistTitle}`}
                        onClick={() => handlePlayPlaylist(playlist)}
                        onKeyDown={(event) =>
                          handleKeyboardPlay(event, () =>
                            handlePlayPlaylist(playlist),
                          )
                        }
                        className="
                          group
                          flex
                          cursor-pointer
                          items-center
                          gap-3
                          rounded-xl
                          bg-surface
                          p-2.5
                          outline-none
                          transition-colors
                          hover:bg-elevated
                          focus-visible:ring-2
                          focus-visible:ring-accent
                          sm:gap-4
                          sm:p-3
                        "
                      >
                        <motion.img
                          src={playlist.cover}
                          alt={playlistTitle}
                          loading="lazy"
                          whileHover={{
                            scale: 1.04,
                          }}
                          className="
                            h-14
                            w-14
                            shrink-0
                            rounded-lg
                            object-cover
                            sm:h-16
                            sm:w-16
                          "
                        />

                        <div className="min-w-0 flex-1">
                          <h3 className="truncate font-display text-sm font-semibold sm:text-base">
                            {playlistTitle}
                          </h3>

                          <p className="mt-1 text-xs text-text-muted sm:text-sm">
                            Playlist
                          </p>
                        </div>

                        <motion.button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            handlePlayPlaylist(playlist);
                          }}
                          whileHover={{
                            scale: 1.08,
                          }}
                          whileTap={{
                            scale: 0.95,
                          }}
                          className="
                            flex
                            h-9
                            w-9
                            shrink-0
                            items-center
                            justify-center
                            rounded-full
                            bg-accent
                            text-white
                            shadow-lg
                            outline-none
                            focus-visible:ring-2
                            focus-visible:ring-accent
                            focus-visible:ring-offset-2
                            focus-visible:ring-offset-surface
                            sm:h-10
                            sm:w-10
                          "
                          aria-label={`Play ${playlistTitle}`}
                        >
                          <Play className="ml-0.5 h-4 w-4 fill-current" />
                        </motion.button>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.section>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Library;
