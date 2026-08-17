import { useEffect, useRef, useState } from "react";
import { X, SkipBack, SkipForward, Play, Pause, Music2 } from "lucide-react";

import usePlayerStore from "../store/playerStore";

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

const NowPlaying = ({ onClose }) => {
  const imageRef = useRef(null);

  const [dominantColor, setDominantColor] = useState([22, 22, 29]);

  const currentTrack = usePlayerStore((state) => state.currentTrack);

  const isPlaying = usePlayerStore((state) => state.isPlaying);

  const progress = usePlayerStore((state) => state.progress);

  const duration = usePlayerStore((state) => state.duration);

  const togglePlay = usePlayerStore((state) => state.togglePlay);

  const next = usePlayerStore((state) => state.next);

  const prev = usePlayerStore((state) => state.prev);

  const seek = usePlayerStore((state) => state.seek);

  // =========================
  // COLOR THIEF
  // =========================

  useEffect(() => {
    if (!currentTrack?.cover) return;

    let isMounted = true;

    const extractColor = async () => {
      try {
        const module = await import("colorthief");

        const ColorThief = module.default || module;

        const image = imageRef.current;

        if (!image) return;

        const getColor = () => {
          try {
            const colorThief = new ColorThief();

            const color = colorThief.getColor(image);

            if (color && isMounted) {
              setDominantColor(color);
            }
          } catch (error) {
            console.log("Color extraction failed:", error);
          }
        };

        if (image.complete) {
          getColor();
        } else {
          image.addEventListener("load", getColor, { once: true });
        }
      } catch (error) {
        console.log("ColorThief loading failed:", error);
      }
    };

    extractColor();

    return () => {
      isMounted = false;
    };
  }, [currentTrack]);

  // =========================
  // SEEK
  // =========================

  const handleSeek = (event) => {
    seek(Number(event.target.value));
  };

  if (!currentTrack) {
    return null;
  }

  return (
    <div
      className="
        fixed
        inset-0
        z-[100]
        h-[100dvh]
        w-full
        overflow-hidden
        bg-background
      "
      style={{
        background: `
          radial-gradient(
            circle at top center,
            rgba(
              ${dominantColor[0]},
              ${dominantColor[1]},
              ${dominantColor[2]},
              0.38
            ),
            #0B0B10 65%
          )
        `,
      }}
    >
      {/* ==================================================
          CLOSE BUTTON
      ================================================== */}

      <button
        onClick={onClose}
        className="
          absolute
          right-4
          top-4
          z-50

          flex
          h-9
          w-9
          items-center
          justify-center

          rounded-full
          bg-surface/80
          text-text-muted
          backdrop-blur-md

          transition-colors
          hover:bg-elevated
          hover:text-text-primary

          sm:right-6
          sm:top-6
          sm:h-10
          sm:w-10
        "
        aria-label="Close now playing"
      >
        <X className="h-5 w-5" />
      </button>

      {/* ==================================================
          MOBILE LAYOUT
          ================================================== */}

      <div
        className="
          flex
          h-full
          w-full
          flex-col
          items-center

          px-5
          pt-16
          pb-5

          sm:px-8
          sm:pt-20
          sm:pb-8

          lg:hidden
        "
      >
        {/* MOBILE ARTWORK */}

        <div
          className="
            flex
            min-h-0
            w-full
            flex-1
            items-center
            justify-center
          "
        >
          <div
            className="
              aspect-square
              w-full

              max-w-[min(82vw,420px)]
              max-h-[48vh]

              overflow-hidden
              rounded-2xl
              shadow-2xl
            "
          >
            {currentTrack.cover ? (
              <img
                ref={imageRef}
                src={currentTrack.cover}
                alt={currentTrack.title}
                crossOrigin="anonymous"
                className="
                  h-full
                  w-full
                  object-cover
                "
              />
            ) : (
              <div
                className="
                  flex
                  h-full
                  w-full
                  items-center
                  justify-center
                  bg-surface
                "
              >
                <Music2
                  className="
                    h-14
                    w-14
                    text-text-muted
                  "
                />
              </div>
            )}
          </div>
        </div>

        {/* MOBILE PLAYER */}

        <div
          className="
            w-full
            shrink-0
          "
        >
          {/* TRACK INFO */}

          <div
            className="
              mt-4
              w-full
              text-center
            "
          >
            <h1
              className="
                truncate
                font-display
                text-lg
                font-bold

                sm:text-xl
              "
            >
              {currentTrack.title}
            </h1>

            <p
              className="
                mt-1
                truncate
                text-sm
                text-text-muted
              "
            >
              {currentTrack.artist || "Unknown Artist"}
            </p>
          </div>

          {/* PROGRESS */}

          <div
            className="
              mt-4
              w-full

              sm:mt-5
            "
          >
            <input
              type="range"
              min="0"
              max={duration || 0}
              step="0.1"
              value={Math.min(progress, duration || 0)}
              onChange={handleSeek}
              disabled={!duration}
              className="
                h-1
                w-full
                cursor-pointer
                accent-accent
                disabled:cursor-not-allowed
              "
            />

            <div
              className="
                mt-1.5
                flex
                justify-between
                text-[10px]
                text-text-muted
              "
            >
              <span>{formatTime(progress)}</span>

              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* CONTROLS */}

          <div
            className="
              mt-4
              flex
              items-center
              justify-center
              gap-8

              sm:mt-5
              sm:gap-10
            "
          >
            <button
              onClick={prev}
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                text-text-muted
                transition-colors
                hover:bg-surface
                hover:text-text-primary
              "
              aria-label="Previous track"
            >
              <SkipBack className="h-5 w-5" />
            </button>

            <button
              onClick={togglePlay}
              className="
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-full
                bg-accent
                text-white
                shadow-lg
                transition-transform
                hover:scale-105

                sm:h-15
                sm:w-15
              "
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause
                  className="
                    h-6
                    w-6
                    fill-current
                  "
                />
              ) : (
                <Play
                  className="
                    ml-0.5
                    h-6
                    w-6
                    fill-current
                  "
                />
              )}
            </button>

            <button
              onClick={next}
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                text-text-muted
                transition-colors
                hover:bg-surface
                hover:text-text-primary
              "
              aria-label="Next track"
            >
              <SkipForward className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* ==================================================
          LAPTOP / DESKTOP LAYOUT
          ================================================== */}

      <div
        className="
          hidden
          h-full
          w-full
          items-center
          justify-center

          px-8

          lg:flex
          lg:px-12
        "
      >
        <div
          className="
            flex
            w-full
            max-w-5xl
            items-center
            gap-12
          "
        >
          {/* DESKTOP ART */}

          <div
            className="
              flex
              w-1/2
              items-center
              justify-center
            "
          >
            <div
              className="
                w-full
                max-w-[460px]
                overflow-hidden
                rounded-2xl
                shadow-2xl
              "
            >
              {currentTrack.cover ? (
                <img
                  ref={imageRef}
                  src={currentTrack.cover}
                  alt={currentTrack.title}
                  crossOrigin="anonymous"
                  className="
                    aspect-square
                    w-full
                    object-cover
                  "
                />
              ) : (
                <div
                  className="
                    flex
                    aspect-square
                    w-full
                    items-center
                    justify-center
                    bg-surface
                  "
                >
                  <Music2 className="h-20 w-20 text-text-muted" />
                </div>
              )}
            </div>
          </div>

          {/* DESKTOP PLAYER */}

          <div
            className="
              w-1/2
              max-w-[480px]
            "
          >
            <h1
              className="
                truncate
                font-display
                text-3xl
                font-bold
              "
            >
              {currentTrack.title}
            </h1>

            <p
              className="
                mt-2
                truncate
                text-base
                text-text-muted
              "
            >
              {currentTrack.artist || "Unknown Artist"}
            </p>

            {/* PROGRESS */}

            <div className="mt-8">
              <input
                type="range"
                min="0"
                max={duration || 0}
                step="0.1"
                value={Math.min(progress, duration || 0)}
                onChange={handleSeek}
                disabled={!duration}
                className="
                  h-1
                  w-full
                  cursor-pointer
                  accent-accent
                "
              />

              <div
                className="
                  mt-2
                  flex
                  justify-between
                  text-xs
                  text-text-muted
                "
              >
                <span>{formatTime(progress)}</span>

                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* CONTROLS */}

            <div
              className="
                mt-8
                flex
                items-center
                gap-8
              "
            >
              <button
                onClick={prev}
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  text-text-muted
                  hover:bg-surface
                  hover:text-text-primary
                "
              >
                <SkipBack className="h-5 w-5" />
              </button>

              <button
                onClick={togglePlay}
                className="
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-full
                  bg-accent
                  text-white
                  shadow-lg
                  transition-transform
                  hover:scale-105
                "
              >
                {isPlaying ? (
                  <Pause className="h-6 w-6 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                )}
              </button>

              <button
                onClick={next}
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  text-text-muted
                  hover:bg-surface
                  hover:text-text-primary
                "
              >
                <SkipForward className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NowPlaying;
