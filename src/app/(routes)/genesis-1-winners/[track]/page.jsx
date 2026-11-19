// Next's Imports
import { notFound } from "next/navigation";

// App's Internal Imports
import { Genesis1TrackWinners } from "@/components/genesis1-winners";
import genesis1_tracks from "@/constants/genesis1-winners";

// The site is a static export, so every track page is built ahead of time
export const generateStaticParams = () => genesis1_tracks.map((track) => ({ track: track.slug }));
export const dynamicParams = false;

export const generateMetadata = async ({ params }) => {
  const { track: slug } = await params;
  const track = genesis1_tracks.find((t) => t.slug === slug);
  return { title: track ? `Genesis 1.0 ${track.name} Winners | QuestIT` : "Genesis 1.0 Winners | QuestIT" };
};

const Genesis1Track = async ({ params }) => {
  const { track: slug } = await params;
  if (!genesis1_tracks.some((t) => t.slug === slug)) notFound();
  return <Genesis1TrackWinners slug={slug} />;
};

export default Genesis1Track;
