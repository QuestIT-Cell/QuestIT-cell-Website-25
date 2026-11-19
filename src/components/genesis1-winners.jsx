"use client";

// React's Imports
import { useEffect } from "react";

// Next's Imports
import Image from "next/image";
import Link from "next/link";

// App's Internal Imports
import { Button } from "@/components/ui/button";
import { WinnerPoster } from "@/components/genesis2-winners";
import genesis1_tracks from "@/constants/genesis1-winners";

// App's External Imports
import { motion, MotionConfig } from "framer-motion";
import { ArrowLeft, Trophy } from "lucide-react";
import confetti from "canvas-confetti";

// Same cyan as the Genesis 1.0 event card
const GENESIS_CYAN = ["#06b6d4", "#22d3ee", "#2dd4bf", "#ffffff"];

const celebrate = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const defaults = { startVelocity: 30, spread: 360, ticks: 70, zIndex: 12000, colors: GENESIS_CYAN };
  confetti({ ...defaults, particleCount: 80, origin: { x: 0.2, y: 0.3 } });
  confetti({ ...defaults, particleCount: 80, origin: { x: 0.8, y: 0.3 } });
};

// "TRACKS" title between two bracket lines, matching the Genesis 2.0 winners page
const TracksHeading = () => (
  <div className="mb-5 flex items-center gap-3 text-cyan-400/70">
    <span className="h-px flex-1 bg-current" />
    <span className="h-3 w-px bg-current" />
    <h2 className="px-2 font-[family-name:var(--font-tech)] text-xl sm:text-2xl font-semibold tracking-[0.25em] text-cyan-300">
      TRACKS
    </h2>
    <span className="h-3 w-px bg-current" />
    <span className="h-px flex-1 bg-current" />
  </div>
);

// Track card: the poster image, with its artwork cut-out growing out of the card on hover
const TrackCard = ({ track }) => {
  const box = track.cutout_box;

  return (
    <Link
      href={`/genesis-1-winners/${track.slug}`}
      aria-label={`${track.name} track winners`}
      style={{ "--track": track.color }}
      className="group relative block overflow-hidden rounded-2xl ring-1 ring-[var(--track)]/40 transition-all duration-300 hover:-translate-y-1 hover:ring-2 hover:ring-[var(--track)] hover:shadow-[0_0_40px_-8px_var(--track)]"
    >
      <Image
        src={track.card}
        alt={`Track ${track.number}: ${track.name}`}
        width={1374}
        height={1898}
        sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw"
        className="block h-auto w-full"
      />

      {/* The same card with the artwork painted out fades in on hover, so the original artwork
          doesn't show through the gaps of the grown cut-out as a second, smaller copy */}
      <Image
        src={track.plate}
        alt=""
        aria-hidden="true"
        width={1374}
        height={1898}
        sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Clipped to the card's artwork frame so the grown cut-out never spills over the name box */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: "inset(3% 4.8% 21.5% 4.8% round 3%)" }}
      >
        <div
          className="absolute origin-bottom transition-transform duration-500 group-hover:scale-110"
          style={{ left: `${box.left}%`, top: `${box.top}%`, width: `${box.width}%`, height: `${box.height}%` }}
        >
          <Image
            src={track.cutout}
            alt=""
            fill
            sizes="(min-width: 1024px) 220px, (min-width: 640px) 30vw, 60vw"
            className="object-contain transition-[filter] duration-500 group-hover:drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
          />
        </div>
      </div>
    </Link>
  );
};

// All three tracks of Genesis 1.0
export const Genesis1Tracks = () => {
  useEffect(() => {
    const timer = setTimeout(celebrate, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-black pt-32 lg:pt-40 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Kept short so the track cards fit on the first screen without scrolling */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 flex flex-col items-center text-center"
          >
            <Image
              src="/images/genesis1_tracks/genesis_logo.png"
              alt="Genesis 1.0"
              width={822}
              height={369}
              className="w-48 sm:w-60 h-auto object-contain"
              priority
            />
            <h1 className="mt-2 font-[family-name:var(--font-poster)] text-3xl sm:text-4xl uppercase tracking-[0.4em] pl-[0.4em] bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-500 bg-clip-text text-transparent">
              Winners
            </h1>
            <p className="mt-2 text-sm sm:text-base text-neutral-400">Pick a track to meet its winning teams 🎉</p>
          </motion.div>

          <TracksHeading />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-14 max-w-sm sm:max-w-2xl lg:max-w-5xl mx-auto">
            {genesis1_tracks.map((track, index) => (
              <motion.div
                key={track.slug}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 * (index + 1), duration: 0.6 }}
              >
                <TrackCard track={track} />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/events">
              <Button className="px-8 py-4 text-lg bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition duration-200 shadow-[0px_2px_0px_0px_#FFFFFF40_inset]">
                Back to Events
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};

// Track title, Genesis 1.0 logo and a congratulations line, matching the Genesis 2.0 track pages
const GenesisHeader = ({ heading, text }) => (
  <motion.div
    initial={{ opacity: 0, y: -30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="text-center mb-14 mt-20"
  >
    <div className="flex justify-center items-center gap-2.5 sm:gap-4 mb-6 sm:mb-8 px-2">
      <Trophy className="w-7 h-7 sm:w-14 sm:h-14 text-cyan-400 shrink-0" />
      <h1 className="text-2xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-teal-300 to-cyan-600 bg-clip-text text-transparent text-center">
        {heading}
      </h1>
      <Trophy className="w-7 h-7 sm:w-14 sm:h-14 text-cyan-400 shrink-0" />
    </div>

    <div className="flex justify-center mb-8">
      <Image
        src="/images/genesis1_tracks/genesis_logo.png"
        alt="Genesis 1.0 Logo"
        width={822}
        height={369}
        className="w-48 sm:w-64 h-auto object-contain"
        priority
      />
    </div>

    <p className="text-base md:text-xl text-neutral-300 max-w-3xl mx-auto">{text}</p>
  </motion.div>
);

// Team names on every track are sized by the longest one overall, so all three tracks match
const LONGEST_TEAM = genesis1_tracks
  .flatMap((t) => t.winners)
  .reduce((a, w) => (w.team.length > a.length ? w.team : a), "");

// One track's winning teams, each shown with its team photo
export const Genesis1TrackWinners = ({ slug }) => {
  const track = genesis1_tracks.find((t) => t.slug === slug);

  useEffect(() => {
    const timer = setTimeout(celebrate, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-black pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <GenesisHeader
            heading={track.name}
            text={`Congratulations to the winners of the ${track.name} track at Genesis 1.0! 🎉`}
          />
        </div>

        {/* Poster-style winner photos: each sits in a frame and the next one slides up over it */}
        <div className="genesis-winner-posters -mx-4 sm:-mx-6 lg:-mx-8 mb-16">
          {track.winners.map((winner, index) => (
            <WinnerPoster
              key={winner.team}
              winner={winner}
              track_name={track.name}
              longest_team={LONGEST_TEAM}
              event_label="Genesis 1.0"
              frame_class="border-cyan-500/30"
              number={`${String(index + 1).padStart(2, "0")} / ${String(track.winners.length).padStart(2, "0")}`}
            />
          ))}
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-center gap-4 text-center">
            <Link href="/genesis-1-winners">
              <Button className="w-full sm:w-auto px-8 py-4 text-lg bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition duration-200 shadow-[0px_2px_0px_0px_#FFFFFF40_inset] flex items-center justify-center gap-2">
                <ArrowLeft size={20} />
                All Tracks
              </Button>
            </Link>
            <Link href="/events">
              <Button className="w-full sm:w-auto px-8 py-4 text-lg bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg transition duration-200">
                Back to Events
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};
