export const SITE_NAME = "holdit.lol";

/** The tab title and the blue line in a search result. */
export const SEARCH_TITLE = "The Holdit wall · holdit.lol";

/** The grey lines under it. Under 155 characters, or the end is cut. */
export const SEARCH_DESCRIPTION =
  "Browse the Holdit wall, an experiment in sharing ad space where squares are sized by each holder’s share of live spend.";

/**
 * The homepage `h1`. `sr-only`, so it is crawled and read aloud but never seen.
 * Opens on `SEARCH_TITLE`'s phrase on purpose: Google substitutes its own title
 * when the h1 has nothing in common with the one you wrote, and these two had
 * no word in common at all.
 */
export const WALL_HEADING = "The Holdit wall";

/** Open Graph and Twitter card title. */
export const SHARE_TITLE = "The Holdit wall";

/** Open Graph and Twitter card description. */
export const SHARE_DESCRIPTION = "See who holds a square on the wall.";

/**
 * The long form, for JSON-LD only. Nothing renders it to a human, so it is
 * free to spend the words explaining the mechanism rather than selling.
 */
export const SITE_DESCRIPTION =
  "A wall of squares sized by each holder’s share of live spend. The map compresses the layout so small squares stay visible.";

/** Indexed legal pages. The homepage is listed separately — it changes with the wall. */
export const LEGAL_SLUGS = ["rules", "terms", "privacy"] as const;

export const LEGAL_LAST_MODIFIED: Record<(typeof LEGAL_SLUGS)[number], string> = {
  rules: "2026-08-28",
  terms: "2026-08-28",
  privacy: "2026-08-27",
};
