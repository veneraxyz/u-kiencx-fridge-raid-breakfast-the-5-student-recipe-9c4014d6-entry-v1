import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outdir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outdir, { recursive: true });

const recipe = `The 10-Minute Sunrise Scramble — soft eggs, sweet peas and melted cheese piled on pan toast, all from one pan.

Ingredients (serves 1): 2 eggs, 50 g Greek yogurt, 1 slice bread, 60 g frozen peas and sweetcorn, 20 g grated cheddar, 1 tsp oil, salt, black pepper, pinch of smoked paprika.

Steps:
1. Heat the oil in a pan over medium heat. Toast the bread 1 minute per side until golden, then set it aside.
2. Tip the peas and sweetcorn into the same pan and cook 2 minutes, until hot and just starting to brown at the edges.
3. Whisk the eggs with the yogurt, salt and pepper until smooth and pale.
4. Pour the eggs over the veg, leave 20 seconds to set, then stir gently until soft curds form, about 2 minutes. Take off the heat while still glossy.
5. Spoon the scramble onto the toast and scatter the cheddar and paprika over it, so the cheese melts into the hot eggs. Eat straight away.

Protein: about 22 g per serving (2 eggs ~12 g, 50 g Greek yogurt ~5 g, 20 g cheddar ~5 g).`;

writeFileSync(join(outdir, "entry.txt"), recipe, "utf8");
