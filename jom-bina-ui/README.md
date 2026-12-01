# Jom Bina · Snack Scanner UI

Everything approved for the app, in one place.

## What's inside

```
jom-bina-ui/
├── screens/
│   ├── 00-flow-overview.png      All 8 screens side by side (good for slides)
│   ├── 01-setup-food-rules        .html + .png
│   ├── 02-setup-allergies         .html + .png
│   ├── 03-setup-spice             .html + .png
│   ├── 04-scanner                 .html + .png
│   ├── 05-scanning                .html + .png
│   ├── 06-results                 .html + .png
│   ├── 07-cant-detect             .html + .png
│   └── 08-my-food-needs           .html + .png
├── mascot/
│   ├── daun-01-hi.svg … daun-10-too-spicy.svg   Animated SVGs (CSS inside each file)
│   ├── png/                                     Still PNGs of each mood, transparent background
│   └── daun-all-moods.png                       All 10 moods on one sheet
└── design/
    └── tokens.css                Colours, type, radii, sizes, with what each colour means
```

Open any `.html` file in a browser. The buttons link to each other in flow order, and the choice chips on the setup screens and My food needs can be tapped. PNGs are 2× (780 px wide).

## The flow

1. **Setup**, before the first scan: three questions, one per screen, with a progress bar and Skip.
   - Food rules (multi-select, "None of these" clears the rest)
   - Allergies (multi-select, "No allergies" clears the rest)
   - Spice (pick one)
2. **Scanner:** the camera is the whole screen. Gallery button, shutter, and a gear for settings.
3. **Scanning:** your photo stays on screen while placeholder blocks shaped like the result load underneath.
4. **Results** (B + C hybrid): name → ① Before you eat (allergen + halal) → Allergens / Ingredients tabs → ② Ask before you eat → Scan another.
5. **Can't detect:** Snap another (big) or Choose from gallery.
6. **My food needs** (from the gear): same options as setup, editable any time.

## Colour rules

Colour only shows up when it means something:

| Colour | Means | Used on |
|---|---|---|
| Brand green `#22C55E` | Your next move | Shutter, Snap another, Scan another snack, play button, Daun |
| Deep green `#15803D` | Good news | Halal-friendly icon |
| Red outline `#DC2626` | This allergen IS in it | Allergen row, Contains pill, warning icon (outline + red text, no big fills) |
| Black `#111111` | Chosen / do this | Selected chips and tiles, step numbers, Ask the vendor card, Next / Save |
| Greys | You don't need to act on it | Everything else, including "Unlikely" allergens |

## Daun (mascot) usage

Every screen gets its own mood so he never repeats himself:

| Screen | Mood file |
|---|---|
| Setup 1 · Food rules | `daun-08-upside-down-menu.svg` |
| Setup 2 · Allergies | `daun-09-achoo.svg` |
| Setup 3 · Spice | `daun-10-too-spicy.svg` |
| Scanner | `daun-02-hungry.svg` |
| Scanning | `daun-03-scanning-magnifier.svg` |
| Results | `daun-05-took-a-bite.svg` |
| Can't detect | `daun-06-cant-tell-teary.svg` |
| My food needs | `daun-07-taking-notes.svg` |
| Spares | `daun-01-hi.svg`, `daun-04-found-star-eyes.svg` |

Each SVG carries its own animation and respects the phone's "reduce motion" setting. Use them with `<img src="daun-02-hungry.svg">`, or paste the SVG inline.

## Notes for building

- **Halal wording:** a photo can't confirm halal status, so the card says "Halal-friendly ingredients" and points to the stall's JAKIM halal logo. Plan three states: halal-friendly (deep green), contains pork/alcohol (red outline), not sure (grey).
- **AI results are a guess:** keep "It's probably…", the "Not it? See other guesses" link, and "Unlikely" (not "None") for allergens.
- **Font:** Plus Jakarta Sans from Google Fonts. The HTML files load it online.
- The food pictures in the mockups are drawn placeholders; the real app shows the user's photo there.

## Not included (dropped during design)

v1 and v2 screens, the earlier v3 Results and options A, B and C (merged into the hybrid), and the other mascot ideas (Daun v1, Onde, Lapis, Bungkus).
