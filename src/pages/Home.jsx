import { Play } from "lucide-react";
import tracks from "../data/tracks";
import usePlayerStore from "../store/playerStore";

const Home = () => {
  const playTrack = usePlayerStore((state) => state.playTrack);

  const handlePlay = (track) => {
    playTrack(track, tracks);
  };

  return (
    <section>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold">Welcome back</h1>

        <p className="mt-2 text-text-muted">
          Pick a track and start listening.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tracks.slice(0, 6).map((track) => (
          <div
            key={track.id}
            className="
              flex items-center gap-4
              rounded-xl bg-surface p-4
              transition-colors
              hover:bg-elevated
            "
          >
            <img
              src={track.cover}
              alt={track.title}
              className="h-16 w-16 rounded-xl object-cover"
            />

            <div className="min-w-0 flex-1">
              <h2 className="truncate font-display font-semibold">
                {track.title}
              </h2>

              <p className="mt-1 text-sm text-text-muted">Track</p>
            </div>

            <button
              onClick={() => handlePlay(track)}
              className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-full bg-accent
                transition-transform
                hover:scale-105
              "
              aria-label={`Play ${track.title}`}
            >
              <Play className="h-5 w-5 fill-current text-white" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Home;
