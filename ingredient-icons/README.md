# Ingredient icons (37)

24×24 grid, 2px round line, no fill. Every icon uses `currentColor`, so it follows the text colour:

- normal ingredient card: grey (`#5F635C`)
- allergen card: red (`#DC2626`), plus the red outline and yellow hazard badge

## Files

- `svg/`: one file per icon, e.g. `svg/prawn.svg`
- `icons.js`: all icons in one file. `icon('prawn', 26)` returns the SVG markup
- `preview.png`: every icon on one sheet

## Names

chicken, beef, mutton, pork, fish, anchovies, prawn, squid, shell, egg, tofu, rice, noodles, flour, wheat, bread, coconut, chilli, sambal, onion, aromatics, leaf, vegetable, tomato, root, fruit, beans, peanut, tree-nut, sesame, milk, sugar, spices, oil, sauce, curry, jelly

Tip: ask ILMU to return each ingredient with one of these names as an `icon` field, so the app can show the right picture without guessing.
