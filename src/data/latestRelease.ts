/**
 * The newest release.
 *
 * One place for the record that is currently out front. When the next single
 * lands, this file changes and the homepage follows; when a platform goes
 * live, it is one line here.
 *
 * Only platforms that are actually live belong in `platforms` — a link that
 * 404s on release day is worse than a link that is not there yet.
 */

export type ReleasePlatform = {
  label: string;
  href: string;
  /** The one a visitor should reach for first. */
  primary?: boolean;
};

export const LATEST_RELEASE = {
  kind: "Single",
  title: "Love Again",
  artist: "DashaDay",
  cover: "/image/albums/love-again.webp",
  /** The artwork, described for anyone who cannot see it. */
  coverAlt:
    "Love Again single cover — DashaDay in a white shirt and burgundy leather gloves, against a dark backdrop",
  /** Kept short: this sits under a 3000px cover, not in a press release. */
  blurb:
    "Falling for someone after you promised yourself you were finished with all that. Out now.",
  platforms: [
    { label: "Spotify", href: "https://open.spotify.com/album/2I7r3bjog3gj3cv3uCCKgh", primary: true },
    { label: "Apple Music", href: "https://music.apple.com/gb/album/love-again-single/6844675996" },
    { label: "YouTube", href: "https://www.youtube.com/watch?v=XWPqNanepdo" },
    // Deezer and Amazon are not listed: no Love Again URL has been supplied
    // for either, and a guessed link is worse than a missing one.
  ] satisfies ReleasePlatform[],
  /** Out everywhere now. */
  moreComing: false,
  /**
   * There is no music video for this one yet — the YouTube upload is the
   * official audio, four minutes of the track over the sleeve. It is named
   * as such rather than dressed up as a film, and the poster is the cover
   * it actually shows.
   */
  video: {
    /** Что это на самом деле — подпись под плеером берётся отсюда. */
    label: "The official audio",
    title: "DashaDay - Love Again (Official Audio)",
    youtubeId: "XWPqNanepdo",
    href: "https://youtu.be/XWPqNanepdo",
    poster: "/image/albums/love-again.webp",
  },
} as const;
