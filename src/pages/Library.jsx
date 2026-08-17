import { Grid2X2, List, Play } from "lucide-react";

import tracks from "../data/tracks";
import albums from "../data/albums";
import playlists from "../data/playlists";

import usePlayerStore from "../store/playerStore";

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

  const renderCard = (item, type) => {
    const title = item.name || item.title;

    const image = item.cover || item.image;

    const handlePlay =
      type === "playlist"
        ? () => handlePlayPlaylist(item)
        : () => handlePlayAlbum(item);

    return (
      <div
        key={`${type}-${item.id}`}
        className="
          group
          rounded-xl
          bg-surface
          p-4
          transition-colors
          hover:bg-elevated
        "
      >
        <div className="relative overflow-hidden rounded-xl">
          <img
            src={image}
            alt={title}
            className="
              aspect-square
              w-full
              object-cover
            "
          />

          <button
            onClick={handlePlay}
            className="
              absolute
              bottom-3
              right-3
              flex
              h-10
              w-10
              translate-y-2
              items-center
              justify-center
              rounded-full
              bg-accent
              text-white
              opacity-0
              shadow-lg
              transition-all
              duration-200
              group-hover:translate-y-0
              group-hover:opacity-100
            "
            aria-label={`Play ${title}`}
          >
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </button>
        </div>

        <h3 className="mt-4 truncate font-display font-semibold">{title}</h3>

        <p className="mt-1 text-sm text-text-muted">
          {type === "playlist" ? "Playlist" : "Album"}
        </p>
      </div>
    );
  };

  return (
    <div className="space-y-10 pb-8">
      {/* =========================
          HEADER
      ========================= */}

      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">
            Your Library
          </h1>

          <p className="mt-2 text-text-muted">
            Your saved playlists and albums.
          </p>
        </div>

        {/* =========================
            VIEW TOGGLE
        ========================= */}

        <div className="flex w-fit items-center rounded-xl bg-surface p-1">
          <button
            onClick={() => setViewMode("grid")}
            className={`
              flex
              items-center
              gap-2
              rounded-lg
              px-3
              py-2
              text-sm
              transition-colors

              ${
                viewMode === "grid"
                  ? "bg-elevated text-accent"
                  : "text-text-muted hover:text-text-primary"
              }
            `}
            aria-label="Grid view"
          >
            <Grid2X2 className="h-4 w-4" />

            <span className="hidden sm:block">Grid</span>
          </button>

          <button
            onClick={() => setViewMode("list")}
            className={`
              flex
              items-center
              gap-2
              rounded-lg
              px-3
              py-2
              text-sm
              transition-colors

              ${
                viewMode === "list"
                  ? "bg-elevated text-accent"
                  : "text-text-muted hover:text-text-primary"
              }
            `}
            aria-label="List view"
          >
            <List className="h-4 w-4" />

            <span className="hidden sm:block">List</span>
          </button>
        </div>
      </div>

      {/* =========================
          EMPTY STATE
      ========================= */}

      {albums.length === 0 && playlists.length === 0 && (
        <div
          className="
              flex
              min-h-[40vh]
              items-center
              justify-center
              rounded-xl
              bg-surface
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
        </div>
      )}

      {/* =========================
          GRID VIEW
      ========================= */}

      {viewMode === "grid" && (
        <div className="space-y-12">
          {/* Albums */}

          {albums.length > 0 && (
            <section>
              <h2 className="mb-5 font-display text-2xl font-bold">Albums</h2>

              <div
                className="
                  grid
                  grid-cols-2
                  gap-5

                  sm:grid-cols-3

                  lg:grid-cols-4
                "
              >
                {albums.map((album) => renderCard(album, "album"))}
              </div>
            </section>
          )}

          {/* Playlists */}

          {playlists.length > 0 && (
            <section>
              <h2 className="mb-5 font-display text-2xl font-bold">
                Playlists
              </h2>

              <div
                className="
                  grid
                  grid-cols-2
                  gap-5

                  sm:grid-cols-3

                  lg:grid-cols-4
                "
              >
                {playlists.map((playlist) => renderCard(playlist, "playlist"))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* =========================
          LIST VIEW
      ========================= */}

      {viewMode === "list" && (
        <div className="space-y-10">
          {/* Albums */}

          {albums.length > 0 && (
            <section>
              <h2 className="mb-5 font-display text-2xl font-bold">Albums</h2>

              <div className="space-y-2">
                {albums.map((album) => (
                  <div
                    key={`album-${album.id}`}
                    className="
                      group
                      flex
                      items-center
                      gap-4
                      rounded-xl
                      bg-surface
                      p-3
                      transition-colors
                      hover:bg-elevated
                    "
                  >
                    <img
                      src={album.cover}
                      alt={album.title}
                      className="
                        h-16
                        w-16
                        shrink-0
                        rounded-lg
                        object-cover
                      "
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-display font-semibold">
                        {album.title}
                      </h3>

                      <p className="mt-1 text-sm text-text-muted">Album</p>
                    </div>

                    <button
                      onClick={() => handlePlayAlbum(album)}
                      className="
                        flex
                        h-10
                        w-10
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        bg-accent
                        text-white
                        opacity-100
                        transition-transform
                        hover:scale-105
                      "
                      aria-label={`Play ${album.title}`}
                    >
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Playlists */}

          {playlists.length > 0 && (
            <section>
              <h2 className="mb-5 font-display text-2xl font-bold">
                Playlists
              </h2>

              <div className="space-y-2">
                {playlists.map((playlist) => (
                  <div
                    key={`playlist-${playlist.id}`}
                    className="
                        group
                        flex
                        items-center
                        gap-4
                        rounded-xl
                        bg-surface
                        p-3
                        transition-colors
                        hover:bg-elevated
                      "
                  >
                    <img
                      src={playlist.cover}
                      alt={playlist.name || playlist.title}
                      className="
                          h-16
                          w-16
                          shrink-0
                          rounded-lg
                          object-cover
                        "
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-display font-semibold">
                        {playlist.name || playlist.title}
                      </h3>

                      <p className="mt-1 text-sm text-text-muted">Playlist</p>
                    </div>

                    <button
                      onClick={() => handlePlayPlaylist(playlist)}
                      className="
                          flex
                          h-10
                          w-10
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          bg-accent
                          text-white
                          transition-transform
                          hover:scale-105
                        "
                      aria-label={`Play ${playlist.name || playlist.title}`}
                    >
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};

export default Library;
