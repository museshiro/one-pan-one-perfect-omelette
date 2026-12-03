import { mkdirSync, writeFileSync } from "node:fs";

// One complete omelette recipe, plain text. The gate requires /output/entry.txt
// to be UTF-8 text of 1-1000 characters, so the recipe is kept under 1000.
const recipe = `Brown-Butter Gruyère Omelette (serves 1)
3 large eggs, 1 tbsp cold water, 1/4 tsp salt, pinch white pepper, 20 g butter, 40 g Gruyère, grated, 1 tbsp chopped chives.
Whisk eggs, water, salt, pepper 20 sec, just until blended. Melt butter in a 20 cm non-stick pan over medium heat 1 min, until foaming and nutty-amber. Pour in the eggs. Stir gently 15 sec, then leave 30 sec to set. While the top is still glossy, scatter Gruyère and half the chives over one half. Fold in thirds, slide onto a warm plate, rest 30 sec. Top with the rest of the chives.
Variations: (1) Smoked salmon — swap Gruyère for 30 g cream cheese and add 40 g smoked salmon after folding. (2) Mushroom-shallot — fry 60 g mushrooms and 1 shallot in the butter first, 2 min.
Tips: (1) Cold water, not milk, steams eggs fluffy. (2) Take the pan off the heat while the centre is still wet — residual heat finishes it golden, never rubbery. (3) Room-temperature eggs cook evenly; cold eggs seize.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
