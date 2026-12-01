// The user's food needs: options, saving on this phone, and the warnings they trigger.

export const DIETS = [
  { key: "halal", label: "Halal only" },
  { key: "vegetarian", label: "Vegetarian" },
  { key: "vegan", label: "Vegan" },
  { key: "noPork", label: "No pork" },
  { key: "noBeef", label: "No beef" },
];

// Keys match the backend's `allergens` object.
export const ALLERGENS = [
  { key: "peanuts", label: "Peanuts" },
  { key: "treeNuts", label: "Tree nuts" },
  { key: "egg", label: "Egg" },
  { key: "milk", label: "Milk" },
  { key: "gluten", label: "Gluten" },
  { key: "soy", label: "Soy" },
  { key: "fish", label: "Fish" },
  { key: "shellfish", label: "Shellfish" },
  { key: "sesame", label: "Sesame" },
  { key: "coconut", label: "Coconut" },
];

export const SPICE = [
  { key: "any", title: "Bring it on", sub: "Don't warn me", chillies: 3 },
  { key: "some", title: "A little is okay", sub: "Warn me if it's very spicy", chillies: 1 },
  { key: "none", title: "No spicy please", sub: "Warn me about any chilli", chillies: 0 },
];

export const EMPTY_NEEDS = { diets: [], allergies: [], spice: "any" };

const STORAGE_KEY = "jombina.needs";

export function loadNeeds() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function saveNeeds(needs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(needs));
  } catch {
    // private browsing: needs just won't be remembered
  }
}

// Multi-select toggle. `noneKey` ("None of these" / "No allergies") clears the rest.
export function toggle(list, key, noneKey = "none") {
  if (key === noneKey) return list.includes(key) ? [] : [key];
  const rest = list.filter((k) => k !== noneKey);
  return rest.includes(key) ? rest.filter((k) => k !== key) : [...rest, key];
}

const labelOf = (options, key) => options.find((o) => o.key === key)?.label ?? key;

// Plain text sent to the backend so ILMU can tailor the vendor question.
export function describeNeeds({ diets, allergies, spice }) {
  const parts = [];
  if (diets.length) parts.push(diets.map((k) => labelOf(DIETS, k)).join(", "));
  if (allergies.length) parts.push("allergic to " + allergies.map((k) => labelOf(ALLERGENS, k)).join(", "));
  if (spice === "none") parts.push("can't eat spicy food");
  if (spice === "some") parts.push("only mildly spicy food");
  return parts.join("; ");
}

function joinWords(words, last = "and") {
  return words.length < 2 ? words.join("") : words.slice(0, -1).join(", ") + ` ${last} ` + words.at(-1);
}

// Allergen keys found across the ingredients ILMU listed.
function allergensIn(result) {
  return new Set(result.ingredients.flatMap((i) => i.allergens));
}

// e.g. "Usually no egg, nuts or gluten." from the common allergens it doesn't have.
function usuallyNo(found) {
  const common = [["egg", ["egg"]], ["nuts", ["peanuts", "treeNuts"]], ["gluten", ["gluten"]], ["milk", ["milk"]]];
  const absent = common.filter(([, keys]) => !keys.some((k) => found.has(k))).map(([word]) => word);
  return absent.length ? `Usually no ${joinWords(absent, "or")}.` : "";
}

// Which of the user's diet rules this ingredient breaks (e.g. ["vegan"]).
export function dietClashes(ing, diets) {
  const has = (x) => ing.has.includes(x);
  const al = (x) => ing.allergens.includes(x);
  const meatOrSeafood = has("meat") || al("fish") || al("shellfish");
  const out = [];
  if (diets.includes("vegan") && (meatOrSeafood || al("egg") || al("milk"))) out.push("vegan");
  else if (diets.includes("vegetarian") && meatOrSeafood) out.push("vegetarian");
  if (diets.includes("noPork") && has("pork")) out.push("noPork");
  if (diets.includes("noBeef") && has("beef")) out.push("noBeef");
  if (diets.includes("halal") && (has("pork") || has("alcohol"))) out.push("halal");
  return out;
}

// Ingredient cards to flag in "What's inside": allergens, or clashes with the user's diet.
export function isFlagged(ing, needs, result) {
  return ing.allergens.length > 0 || dietClashes(ing, needs.diets).length > 0 || (tooSpicy(result, needs) && isChilli(ing));
}

const CHILLI = /chil|sambal|cili|cabai|pedas|curry|kari|rendang/i;
const isChilli = (ing) => ing.icon === "chilli" || ing.icon === "sambal" || CHILLI.test(ing.name);

// "No spicy please" warns on anything spicy; "A little is okay" only on hot.
export function tooSpicy(result, needs) {
  return (needs.spice === "none" && result.spice !== "none") || (needs.spice === "some" && result.spice === "hot");
}

const DIET_ROWS = {
  vegan: { title: "Not vegan", fallback: "animal products", dish: (has, found) => has("meat") || ["fish", "shellfish", "egg", "milk"].some((k) => found.has(k)) },
  vegetarian: { title: "Not vegetarian", fallback: "meat or seafood", dish: (has, found) => has("meat") || found.has("fish") || found.has("shellfish") },
  noPork: { title: "Has pork", fallback: "pork", dish: (has) => has("pork") },
  noBeef: { title: "Has beef", fallback: "beef", dish: (has) => has("beef") },
  halal: { title: "Not halal", fallback: "pork or alcohol", dish: (has, found, result) => result.halal === "not" },
};

// Rows for the "Before you eat" card. tone: "red" (can't / allergen), "good", "grey".
export function beforeYouEat(result, needs) {
  const rows = [];
  const found = allergensIn(result);
  const has = (x) => result.has.includes(x);

  // Diet clashes first, naming the ingredients: "Not vegan · Usually has chicken and egg."
  for (const diet of needs.diets) {
    const rule = DIET_ROWS[diet];
    if (!rule || (diet === "vegetarian" && needs.diets.includes("vegan"))) continue; // vegan already covers it
    const culprits = result.ingredients.filter((i) => dietClashes(i, [diet]).length).map((i) => i.name.toLowerCase());
    if (culprits.length || rule.dish(has, found, result))
      rows.push({ tone: "red", icon: "warn", title: rule.title, detail: `Usually has ${culprits.length ? joinWords(culprits) : rule.fallback}.` });
  }

  const all = ALLERGENS.filter((a) => found.has(a.key));
  const mine = all.filter((a) => needs.allergies.includes(a.key));
  const contains = [...mine, ...all.filter((a) => !mine.includes(a))]; // yours first

  if (contains.length) {
    const mineText = mine.length ? `You're allergic to ${joinWords(mine.map((a) => a.label.toLowerCase()))}. ` : "";
    rows.push({
      tone: "red", icon: "warn",
      title: "Contains " + joinWords(contains.map((a) => a.label.toLowerCase())),
      detail: mineText + usuallyNo(found),
    });
  } else {
    rows.push({ tone: "grey", icon: "check", title: "No common allergens", detail: usuallyNo(found) });
  }

  if (tooSpicy(result, needs)) {
    const chillies = result.ingredients.filter(isChilli).map((i) => i.name.toLowerCase());
    rows.push({
      tone: "red", icon: "chilli",
      title: result.spice === "hot" ? "Very spicy" : "Spicy",
      detail: `Usually has ${chillies.length ? joinWords(chillies) : "chilli"}. Ask for less chilli, or sambal on the side.`,
    });
  }

  if (result.halal === "friendly")
    rows.push({ tone: "good", icon: "shield", title: "Halal-friendly ingredients", detail: "No pork or alcohol usually. Look for the JAKIM halal logo to be sure." });
  else if (result.halal === "not") {
    if (!rows.some((r) => r.title === "Not halal"))
      rows.push({ tone: "red", icon: "warn", title: "Not halal", detail: "Usually has pork or alcohol." });
  }
  else
    rows.push({ tone: "grey", icon: "shield", title: "Not sure if halal", detail: "Ask the vendor or look for the JAKIM halal logo." });

  return rows;
}
