import { PLAY_URL } from "@/lib/site";

/**
 * Google's official "Get it on Google Play" badge (English, PNG from Google's badge page).
 * The artwork is used exactly as Google supplies it: never recoloured, cropped or redrawn.
 * Its built-in transparent margin is the clear space Google asks for, so add no extra padding.
 * Keep the visible badge above Google's 28px minimum: 60px of artwork is about 40px of badge.
 */
const W = 646;
const H = 250;

export default function PlayBadge({ height = 84 }: { height?: number }) {
  return (
    <a className="play-badge" href={PLAY_URL} rel="noopener">
      <img
        src="/badges/google-play-badge.png"
        alt="Get it on Google Play"
        width={Math.round((height * W) / H)}
        height={height}
      />
    </a>
  );
}
