// Shared emoji map for protein_boost item names (used in ProteinRescueCard + CategoryClient)
export const BOOST_EMOJI: Record<string, string> = {
  "Roasted Chickpeas":           "🫘",
  "Chocolate Protein Pudding":   "🍮",
  "Grilled Chicken Flatbread":   "🫓",
  "Greek Yogurt with Berries":   "🫐",
  "Air-fried Tofu Cubes":        "🧊",
  "Greek Yogurt with Granola":   "🥣",
  "Edamame with Salt":           "🌿",
  "Beef Jerky (Teriyaki)":       "🥩",
  "Grilled Chicken Skewers":     "🍢",
  "Bone Broth with Egg":         "🥚",
  "String Cheese Stick":         "🧀",
  "Handful of Almonds":          "🌰",
  "Tuna & Crackers":             "🐟",
  "2 Hard Boiled Eggs":          "🥚",
  "Whey Protein Shake":          "🥛",
  "Protein Iced Latte":          "☕",
  "Lupini Beans":                "🫘",
  "Protein Pancake":             "🥞",
  "Ground Turkey Taco Bowl":     "🌮",
  "Hummus & Carrot Sticks":      "🥕",
  "Red Lentil Pasta":            "🍝",
  "Clear Whey Protein Drink":    "💧",
  "Greek Yogurt with PB":        "🫙",
  "Crispy Air-fried Chickpeas":  "🫘",
  "Low-fat Skyr":                "🥛",
  "Smoked Salmon & Cream Cheese":"🐟",
  "Casein Night Shake":          "🥛",
  "Ricotta Pancakes":            "🥞",
  "Baked Cheese Crisps":         "🧀",
  "Nut Butter & Hemp Seeds":     "🌱",
};

export function getBoostEmoji(name: string): string {
  return BOOST_EMOJI[name] ?? "🍽️";
}
