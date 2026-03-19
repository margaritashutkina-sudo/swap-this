// Static metadata for each item in data.json (keyed by id)
// swapBadgeType: "protein" → deep green badge
//                "neutral" → muted sage badge (swap is healthier but not the protein source)

export interface FoodMeta {
  cravingEmoji: string;
  swapEmoji: string;
  cravingCalories: string;
  swapCalories: string;
  cravingBadge: string;
  swapBadge: string;
  swapBadgeType: "protein" | "neutral";
}

export const foodMeta: Record<number, FoodMeta> = {
  //  id  craving→swap                             cravingEmoji  swapEmoji  cravingCal            swapCal               cravingBadge    swapBadge           swapBadgeType
  1:  { cravingEmoji:"🥔", swapEmoji:"🍿", cravingCalories:"274 cal / serving", swapCalories:"31 cal / serving",  cravingBadge:"High Sodium",  swapBadge:"Low Calorie",      swapBadgeType:"neutral"  },
  2:  { cravingEmoji:"🍫", swapEmoji:"🍫", cravingCalories:"235 cal / serving", swapCalories:"170 cal / serving", cravingBadge:"High Sugar",   swapBadge:"Antioxidants",     swapBadgeType:"neutral"  },
  3:  { cravingEmoji:"🍕", swapEmoji:"🥦", cravingCalories:"350 cal / serving", swapCalories:"210 cal / serving", cravingBadge:"High Fat",     swapBadge:"Low Carb",         swapBadgeType:"neutral"  },
  4:  { cravingEmoji:"🍦", swapEmoji:"🍇", cravingCalories:"290 cal / serving", swapCalories:"104 cal / serving", cravingBadge:"High Sugar",   swapBadge:"Low Calorie",      swapBadgeType:"neutral"  },
  5:  { cravingEmoji:"🍟", swapEmoji:"🍠", cravingCalories:"365 cal / serving", swapCalories:"130 cal / serving", cravingBadge:"High Fat",     swapBadge:"High Fiber",       swapBadgeType:"neutral"  },
  6:  { cravingEmoji:"🥣", swapEmoji:"🫙", cravingCalories:"210 cal / serving", swapCalories:"140 cal / serving", cravingBadge:"High Sugar",   swapBadge:"High Fiber",       swapBadgeType:"neutral"  },
  7:  { cravingEmoji:"🍿", swapEmoji:"🫓", cravingCalories:"400 cal / serving", swapCalories:"35 cal / serving",  cravingBadge:"High Fat",     swapBadge:"Low Calorie",      swapBadgeType:"neutral"  },
  8:  { cravingEmoji:"🐻", swapEmoji:"🥭", cravingCalories:"140 cal / serving", swapCalories:"110 cal / serving", cravingBadge:"High Sugar",   swapBadge:"Natural Sugar",    swapBadgeType:"neutral"  },
  9:  { cravingEmoji:"🍗", swapEmoji:"🍗", cravingCalories:"400 cal / serving", swapCalories:"250 cal / serving", cravingBadge:"High Fat",     swapBadge:"High Protein",     swapBadgeType:"protein"  },
  10: { cravingEmoji:"🍜", swapEmoji:"🥒", cravingCalories:"380 cal / serving", swapCalories:"20 cal / serving",  cravingBadge:"High Sodium",  swapBadge:"Low Calorie",      swapBadgeType:"neutral"  },
  11: { cravingEmoji:"😋", swapEmoji:"🍎", cravingCalories:"—",                  swapCalories:"95 cal / serving",  cravingBadge:"Low Protein",  swapBadge:"Low Calorie",      swapBadgeType:"neutral"  },
  12: { cravingEmoji:"😋", swapEmoji:"🍌", cravingCalories:"—",                  swapCalories:"105 cal / serving", cravingBadge:"Low Protein",  swapBadge:"Natural Energy",   swapBadgeType:"neutral"  },
  13: { cravingEmoji:"🥗", swapEmoji:"🥗", cravingCalories:"—",                  swapCalories:"150 cal / serving", cravingBadge:"Low Protein",  swapBadge:"Low Calorie",      swapBadgeType:"neutral"  },
  14: { cravingEmoji:"🌅", swapEmoji:"🥣", cravingCalories:"—",                  swapCalories:"280 cal / serving", cravingBadge:"High Sugar",   swapBadge:"Gut Health",       swapBadgeType:"neutral"  },
  15: { cravingEmoji:"💧", swapEmoji:"🧃", cravingCalories:"—",                  swapCalories:"120 cal / serving", cravingBadge:"High Sugar",   swapBadge:"Natural Vitamins", swapBadgeType:"neutral"  },
  16: { cravingEmoji:"☕", swapEmoji:"☕", cravingCalories:"190 cal / serving", swapCalories:"150 cal / serving", cravingBadge:"High Sugar",   swapBadge:"Lower Calorie",    swapBadgeType:"neutral"  },
  17: { cravingEmoji:"🥨", swapEmoji:"🫓", cravingCalories:"110 cal / serving", swapCalories:"130 cal / serving", cravingBadge:"High Sodium",  swapBadge:"High Fiber",       swapBadgeType:"neutral"  },
  18: { cravingEmoji:"🍩", swapEmoji:"🫙", cravingCalories:"290 cal / serving", swapCalories:"170 cal / serving", cravingBadge:"High Sugar",   swapBadge:"Healthy Fat",      swapBadgeType:"neutral"  },
  19: { cravingEmoji:"🌽", swapEmoji:"🫑", cravingCalories:"350 cal / serving", swapCalories:"80 cal / serving",  cravingBadge:"High Fat",     swapBadge:"Low Calorie",      swapBadgeType:"neutral"  },
  20: { cravingEmoji:"😋", swapEmoji:"🥒", cravingCalories:"—",                  swapCalories:"16 cal / serving",  cravingBadge:"Low Protein",  swapBadge:"Low Calorie",      swapBadgeType:"neutral"  },
  21: { cravingEmoji:"🍝", swapEmoji:"🍝", cravingCalories:"360 cal / serving", swapCalories:"240 cal / serving", cravingBadge:"High Carb",    swapBadge:"High Protein",     swapBadgeType:"protein"  },
  22: { cravingEmoji:"🥤", swapEmoji:"🥤", cravingCalories:"150 cal / serving", swapCalories:"0 cal / serving",   cravingBadge:"High Sugar",   swapBadge:"Zero Sugar",       swapBadgeType:"neutral"  },
  23: { cravingEmoji:"🍪", swapEmoji:"🍎", cravingCalories:"240 cal / serving", swapCalories:"200 cal / serving", cravingBadge:"High Sugar",   swapBadge:"Healthy Fat",      swapBadgeType:"neutral"  },
  24: { cravingEmoji:"🧅", swapEmoji:"🥬", cravingCalories:"300 cal / serving", swapCalories:"50 cal / serving",  cravingBadge:"High Fat",     swapBadge:"Low Calorie",      swapBadgeType:"neutral"  },
  25: { cravingEmoji:"😋", swapEmoji:"🫐", cravingCalories:"—",                  swapCalories:"80 cal / serving",  cravingBadge:"Low Protein",  swapBadge:"Antioxidants",     swapBadgeType:"neutral"  },
  26: { cravingEmoji:"🌯", swapEmoji:"🌯", cravingCalories:"—",                  swapCalories:"200 cal / serving", cravingBadge:"High Carb",    swapBadge:"High Fiber",       swapBadgeType:"neutral"  },
  27: { cravingEmoji:"🥤", swapEmoji:"🍓", cravingCalories:"430 cal / serving", swapCalories:"200 cal / serving", cravingBadge:"High Sugar",   swapBadge:"Natural Vitamins", swapBadgeType:"neutral"  },
  28: { cravingEmoji:"🥞", swapEmoji:"🍌", cravingCalories:"350 cal / serving", swapCalories:"220 cal / serving", cravingBadge:"High Carb",    swapBadge:"Natural",          swapBadgeType:"neutral"  },
  29: { cravingEmoji:"🧀", swapEmoji:"🍿", cravingCalories:"160 cal / serving", swapCalories:"31 cal / serving",  cravingBadge:"High Sodium",  swapBadge:"Low Calorie",      swapBadgeType:"neutral"  },
  30: { cravingEmoji:"🍞", swapEmoji:"🫓", cravingCalories:"200 cal / serving", swapCalories:"35 cal / serving",  cravingBadge:"High Carb",    swapBadge:"Low Calorie",      swapBadgeType:"neutral"  },
};

export function getMeta(id: number): FoodMeta {
  return (
    foodMeta[id] ?? {
      cravingEmoji: "🍽️",
      swapEmoji: "🥗",
      cravingCalories: "— cal / serving",
      swapCalories: "— cal / serving",
      cravingBadge: "High Cal",
      swapBadge: "Healthier Choice",
      swapBadgeType: "neutral",
    }
  );
}
