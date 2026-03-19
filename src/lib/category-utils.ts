// Maps category names (from data.json) to URL slugs and display titles

const CATEGORY_MAP: Record<string, { slug: string; title: string; emoji: string }> = {
  "Salty":               { slug: "salty",               title: "Salty Cravings",       emoji: "🧂" },
  "Sweet":               { slug: "sweet",               title: "Sweet Cravings",        emoji: "🍬" },
  "Crunchy":             { slug: "crunchy",             title: "Crunchy Snacks",        emoji: "💥" },
  "Late Night":          { slug: "late-night",          title: "Late Night Snacks",     emoji: "🌙" },
  "0 Prep Snacks":       { slug: "0-prep-snacks",       title: "0 Prep Snacks",         emoji: "⚡" },
  "5-Min Small Meals":   { slug: "5-min-small-meals",   title: "5-Min Small Meals",     emoji: "⏱️" },
  "High-Protein Drinks": { slug: "high-protein-drinks", title: "High-Protein Drinks",   emoji: "🥛" },
};

// category name → slug
export function toSlug(category: string): string {
  return CATEGORY_MAP[category]?.slug ?? category.toLowerCase().replace(/\s+/g, "-");
}

// slug → display title
export function toTitle(slug: string): string {
  const entry = Object.values(CATEGORY_MAP).find((v) => v.slug === slug);
  return entry?.title ?? slug.replace(/-/g, " ");
}

// slug → emoji
export function toEmoji(slug: string): string {
  const entry = Object.values(CATEGORY_MAP).find((v) => v.slug === slug);
  return entry?.emoji ?? "🍽️";
}

// slug → original category name (to filter data.json)
export function toCategoryName(slug: string): string {
  const entry = Object.entries(CATEGORY_MAP).find(([, v]) => v.slug === slug);
  return entry?.[0] ?? slug;
}

export const ALL_TAGS = Object.keys(CATEGORY_MAP);
