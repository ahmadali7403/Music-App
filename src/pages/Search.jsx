import { useEffect, useState } from "react";
import { Search as SearchIcon, X, Play } from "lucide-react";
import { useNavigate } from "react-router-dom";

import tracks from "../data/tracks";
import artists from "../data/artists";
import albums from "../data/albums";
import playlists from "../data/playlists";

import usePlayerStore from "../store/playerStore";

const Search = () => {
  const navigate = useNavigate();

  const playTrack = usePlayerStore((state) => state.playTrack);

  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const [results, setResults] = useState({
    tracks: [],
    artists: [],
    albums: [],
    playlists: [],
  });

  // =========================
  // DEBOUNCE SEARCH
  // =========================

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // =========================
  // FILTER DATA
  // =========================

  useEffect(() => {
    if (!debouncedQuery) {
      setResults({
        tracks: [],
        artists: [],
        albums: [],
        playlists: [],
      });

      return;
    }

    const searchTerm = debouncedQuery.toLowerCase();

    const filteredTracks = tracks.filter((track) => {
      const artist = artists.find((item) => item.id === track.artistId);

      return (
        track.title?.toLowerCase().includes(searchTerm) ||
        artist?.name?.toLowerCase().includes(searchTerm)
      );
    });

    const filteredArtists = artists.filter((artist) =>
      artist.name?.toLowerCase().includes(searchTerm),
    );

    const filteredAlbums = albums.filter((album) => {
      const artist = artists.find((item) => item.id === album.artistId);

      return (
        album.title?.toLowerCase().includes(searchTerm) ||
        artist?.name?.toLowerCase().includes(searchTerm)
      );
    });

    const filteredPlaylists = playlists.filter((playlist) =>
      (playlist.name || playlist.title || "")
        .toLowerCase()
        .includes(searchTerm),
    );

    setResults({
      tracks: filteredTracks,
      artists: filteredArtists,
      albums: filteredAlbums,
      playlists: filteredPlaylists,
    });
  }, [debouncedQuery]);

  // =========================
  // CLEAR SEARCH
  // =========================

  const handleClear = () => {
    setQuery("");
    setDebouncedQuery("");
  };

  // =========================
  // PLAY TRACK
  // =========================

  const handlePlayTrack = (track) => {
    playTrack(track, results.tracks);
  };

  const hasResults =
    results.tracks.length > 0 ||
    results.artists.length > 0 ||
    results.albums.length > 0 ||
    results.playlists.length > 0;

  // No results yet (idle state or "no matches") -> lock the page to the
  // available height so it can never scroll on mobile or desktop.
  // As soon as there are results, go back to normal document flow so the
  // page scrolls like before.
  const containerClassName = hasResults
    ? "space-y-8 pb-4"
    : "flex h-full min-h-0 flex-col space-y-8 overflow-hidden pb-4";

  return (
    <div className={containerClassName}>
      {/* =========================
          HEADER
      ========================= */}

      <div>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Search</h1>

        <p className="mt-2 text-text-muted">
          Find your favorite songs, artists, albums, and playlists.
        </p>
      </div>

      {/* =========================
          SEARCH INPUT
      ========================= */}

      <div className="relative max-w-2xl">
        <SearchIcon
          className="
            absolute
            left-4
            top-1/2
            h-5
            w-5
            -translate-y-1/2
            text-text-muted
          "
        />

        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="What do you want to listen to?"
          className="
            h-14
            w-full
            rounded-xl
            border
            border-elevated
            bg-surface
            pl-12
            pr-12
            text-text-primary
            outline-none
            transition-colors
            placeholder:text-text-muted
            focus:border-accent
          "
        />

        {query && (
          <button
            onClick={handleClear}
            className="
              absolute
              right-4
              top-1/2
              -translate-y-1/2
              text-text-muted
              transition-colors
              hover:text-text-primary
            "
            aria-label="Clear search"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* =========================
          BEFORE SEARCHING
      ========================= */}

      {!debouncedQuery && (
        <div
          className="
            flex
            flex-1
            min-h-0
            items-center
            justify-center
            rounded-xl
            bg-surface
            px-6
            text-center
          "
        >
          <div>
            <SearchIcon className="mx-auto h-10 w-10 text-text-muted" />

            <h2 className="mt-4 font-display text-xl font-bold">
              Search for music
            </h2>

            <p className="mt-2 text-sm text-text-muted">
              Search for songs, artists, albums, or playlists.
            </p>
          </div>
        </div>
      )}

      {/* =========================
          NO RESULTS
      ========================= */}

      {debouncedQuery && !hasResults && (
        <div
          className="
            flex
            flex-1
            min-h-0
            items-center
            justify-center
            rounded-xl
            bg-surface
            px-6
            text-center
          "
        >
          <div>
            <SearchIcon className="mx-auto h-10 w-10 text-text-muted" />

            <h2 className="mt-4 font-display text-xl font-bold">
              No results found
            </h2>

            <p className="mt-2 text-sm text-text-muted">
              No results found for{" "}
              <span className="text-text-primary">"{debouncedQuery}"</span>
            </p>
          </div>
        </div>
      )}

      {/* =========================
          RESULTS
      ========================= */}

      {debouncedQuery && hasResults && (
        <div className="space-y-12 pb-8">
          {/* =====================
              SONGS
          ===================== */}

          {results.tracks.length > 0 && (
            <section>
              <h2 className="mb-5 font-display text-2xl font-bold">Songs</h2>

              <div className="space-y-1">
                {results.tracks.map((track, index) => {
                  const artist = artists.find(
                    (item) => item.id === track.artistId,
                  );

                  return (
                    <div
                      key={track.id}
                      onClick={() => handlePlayTrack(track)}
                      className="
                        group
                        flex
                        cursor-pointer
                        items-center
                        gap-4
                        rounded-xl
                        p-3
                        transition-colors
                        hover:bg-surface
                      "
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                        <img
                          src={track.cover}
                          alt={track.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />

                        <div
                          className="
                            absolute
                            inset-0
                            flex
                            items-center
                            justify-center
                            bg-black/40
                            opacity-0
                            transition-opacity
                            group-hover:opacity-100
                          "
                        >
                          <Play className="h-5 w-5 fill-current text-white" />
                        </div>
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {track.title}
                        </p>

                        <p className="truncate text-xs text-text-muted">
                          {artist?.name || "Unknown Artist"}
                        </p>
                      </div>

                      <span className="hidden text-sm text-text-muted sm:block">
                        {index + 1}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* =====================
              ARTISTS
          ===================== */}

          {results.artists.length > 0 && (
            <section>
              <h2 className="mb-5 font-display text-2xl font-bold">Artists</h2>

              <div
                className="
                  grid
                  grid-cols-2
                  gap-5
                  sm:grid-cols-3
                  lg:grid-cols-4
                "
              >
                {results.artists.map((artist) => {
                  const artistTracks = tracks.filter(
                    (track) => track.artistId === artist.id,
                  );

                  return (
                    <button
                      key={artist.id}
                      onClick={() => navigate(`/artist/${artist.id}`)}
                      className="
                        group
                        rounded-xl
                        bg-surface
                        p-4
                        text-left
                        transition-colors
                        hover:bg-elevated
                      "
                    >
                      <img
                        src={artist.image}
                        alt={artist.name}
                        loading="lazy"
                        className="
                          mx-auto
                          aspect-square
                          w-full
                          max-w-40
                          rounded-full
                          object-cover
                        "
                      />

                      <h3 className="mt-4 truncate font-display font-semibold">
                        {artist.name}
                      </h3>

                      <p className="mt-1 text-sm text-text-muted">
                        {artistTracks.length}{" "}
                        {artistTracks.length === 1 ? "track" : "tracks"}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* =====================
              ALBUMS
          ===================== */}

          {results.albums.length > 0 && (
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
                {results.albums.map((album) => {
                  const artist = artists.find(
                    (item) => item.id === album.artistId,
                  );

                  return (
                    <button
                      key={album.id}
                      onClick={() => navigate(`/album/${album.id}`)}
                      className="group text-left"
                    >
                      <div className="overflow-hidden rounded-xl">
                        <img
                          src={album.cover}
                          alt={album.title}
                          loading="lazy"
                          className="
                            aspect-square
                            w-full
                            object-cover
                            transition-transform
                            duration-300
                            group-hover:scale-105
                          "
                        />
                      </div>

                      <h3 className="mt-3 truncate font-display font-semibold">
                        {album.title}
                      </h3>

                      <p className="mt-1 truncate text-sm text-text-muted">
                        {artist?.name || "Unknown Artist"}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* =====================
              PLAYLISTS
          ===================== */}

          {results.playlists.length > 0 && (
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
                {results.playlists.map((playlist) => (
                  <button
                    key={playlist.id}
                    onClick={() => navigate(`/playlist/${playlist.id}`)}
                    className="group text-left"
                  >
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src={playlist.cover}
                        alt={playlist.name || playlist.title}
                        loading="lazy"
                        className="
                          aspect-square
                          w-full
                          object-cover
                          transition-transform
                          duration-300
                          group-hover:scale-105
                        "
                      />
                    </div>

                    <h3 className="mt-3 truncate font-display font-semibold">
                      {playlist.name || playlist.title}
                    </h3>

                    <p className="mt-1 text-sm text-text-muted">Playlist</p>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};

export default Search;
