import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Miso-Peanut Crunch Bowl
1 pack noodles+seasoning. Broth boost: 2 tsp miso, 1 tbsp peanut butter, 1 tsp chilli-crisp oil, 1 tsp rice vinegar, 1 tsp sesame oil. Protein: 6 frozen gyoza (or 80g tofu). Veg: 60g spinach, 50g sweetcorn, 1 spring onion sliced. Egg: 1. Top: 2 tbsp crispy shallots, 1 tsp sesame, pinch chilli flakes, 1/2 lime.
Cook: 1) High heat: boil 600ml; gyoza 4 min, out. 2) Medium-high: noodles 2 min, stir once; spinach+corn last 30s. 3) Off heat: stir seasoning+miso+peanut butter 20s to glossy, nutty; add vinegar, sesame+chilli oils. 4) Low: crack egg in, lid 2 min jammy (3 min set). 5) Serve in warm bowl: gyoza, egg, onion, shallots, sesame, flakes, lime.
Variations: A) 100g prawns not gyoza: 90s till pink. B) Spicy: tofu+1 tsp gochujang, lemon not lime, +1 tsp peanut.
Tips: 1) Warm bowl 30s—broth stays hot, noodles don't swell. 2) Taste: miso is salty, add seasoning slowly; vinegar last lifts richness. 3) Stop 20s early; noodles finish in broth, springy not soggy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
