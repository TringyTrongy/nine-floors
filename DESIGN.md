---
name: Nine Floors
description: A nine-storey painted building where one word goes up in nine Indian scripts.
colors:
  sky: "#7cc6ee"
  steel: "#1d2b3a"
  steel-light: "#33485e"
  paper: "#ffffff"
  lift-yellow: "#ffe27a"
  hover-sky: "#a9dcf6"
  cable: "#7f97ad"
  slab: "#f0ead8"
  pane: "#54708a"
  pane-foot: "#3c546b"
  pane-lit: "#fff6b8"
  brick: "#b8583c"
  mortar: "#e9c3a5"
  empty-chip: "#f2c3b1"
  pavement: "#c9bfa8"
  side-wall: "#7a2338"
  side-wall-band: "#4d1524"
  f0-wall: "#f6b81c"
  f0-board: "#fff3c4"
  f0-ink: "#a01238"
  f0-shade: "#f6b81c"
  f1-wall: "#c8203f"
  f1-board: "#8e1129"
  f1-ink: "#ffffff"
  f1-shade: "#4d0615"
  f2-wall: "#0f7c6c"
  f2-board: "#0a5a4e"
  f2-ink: "#ffe27a"
  f2-shade: "#04332b"
  f3-wall: "#f48fb1"
  f3-board: "#fff0f5"
  f3-ink: "#1f2a6b"
  f3-shade: "#f48fb1"
  f4-wall: "#26408f"
  f4-board: "#182c68"
  f4-ink: "#ffd23f"
  f4-shade: "#0a1740"
  f5-wall: "#f4f1e6"
  f5-board: "#ffffff"
  f5-ink: "#c8203f"
  f5-shade: "#f6b81c"
  f6-wall: "#ef6c2e"
  f6-board: "#fff3dc"
  f6-ink: "#a83208"
  f6-shade: "#f6b81c"
  f7-wall: "#8fca4d"
  f7-board: "#4b1766"
  f7-ink: "#eaffc7"
  f7-shade: "#2a0b3c"
  f8-wall: "#6b2f8f"
  f8-board: "#4a1c66"
  f8-ink: "#ffd7ea"
  f8-shade: "#25092f"
typography:
  display:
    fontFamily: "Baloo, B-devanagari, B-bengali, B-gurmukhi, B-gujarati, B-oriya, B-tamil, B-telugu, B-kannada, B-malayalam, system-ui, sans-serif"
    fontSize: "clamp(3.2rem, 5.6vw, 5.2rem)"
    fontWeight: 700
    lineHeight: 0.86
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Baloo, B-devanagari, system-ui, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 700
    lineHeight: 1.1
  lead:
    fontFamily: "Baloo, B-devanagari, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "Baloo, B-devanagari, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: "Baloo, B-devanagari, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1
  input:
    fontFamily: "Baloo, B-devanagari, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 700
    lineHeight: 1
  code:
    fontFamily: "ui-monospace, Consolas, monospace"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.4
rounded:
  none: "0px"
spacing:
  side: "clamp(1rem, 3vw, 3rem)"
  chip-gap: "0.5rem"
  block: "1.6rem"
components:
  button:
    textColor: "{colors.steel}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.25rem 1rem 0.1rem"
    height: "2.75rem"
  button-hover:
    backgroundColor: "{colors.hover-sky}"
  button-go:
    backgroundColor: "{colors.steel}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
  button-go-hover:
    backgroundColor: "{colors.steel-light}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.steel}"
    typography: "{typography.input}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.8rem 0.25rem"
    height: "3.5rem"
  plate:
    backgroundColor: "{colors.steel}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    height: "2.4rem"
  plate-current:
    backgroundColor: "{colors.lift-yellow}"
    textColor: "{colors.steel}"
  room-chip:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.2rem 0.2rem"
  room-chip-selected:
    backgroundColor: "{colors.lift-yellow}"
  room-chip-substitute:
    backgroundColor: "{colors.empty-chip}"
---

# Design System: Nine Floors

## Overview

**Creative North Star: "The Painted Building"**

A nine-storey building stands under a flat noon sky. Each floor belongs to one script and has its own enamel wall, sign board, slab and row of windows. A dark steel frame holds it together, a lift runs up one side and a yellow line follows one room through every floor. The voice is friendly, loud and painted by hand. The building is the explanation: the reading panel and the article beside and below it are plain, so the colour stays in the walls.

It is not a language-learning app, a heritage museum page or a code tutorial on a dark background.

**Key Characteristics:**
- Flat colour, square corners, heavy dark outlines.
- One rounded type family across all nine scripts.
- Every sign is real text in its own language.
- Empty rooms are shown (bricked) and named in words.

## Colors

A loud enamel palette of nine walls, held by one steel dark and one signal yellow on a sky blue.

### Primary
- **Steel** (`steel`): text, outlines, the building frame, plates, the primary button and the street edge.
- **Lift Yellow** (`lift-yellow`): where you are and what you chose. The lift car, the current floor's plate, the room line and tag, the selected chip and window ring, the text selection and the code chip.

### Secondary
- **Noon Sky** (`sky`): the page ground and the browser theme colour.
- **Hover Sky** (`hover-sky`): the hover fill of outline buttons.

### Tertiary: the nine floors

| Floor | Script | `lang` | Wall | Board | Ink | Shade |
|---|---|---|---|---|---|---|
| G | Devanagari | `hi` | #f6b81c | #fff3c4 | #a01238 | #f6b81c |
| 1 | Bengali | `bn` | #c8203f | #8e1129 | #ffffff | #4d0615 |
| 2 | Gurmukhi | `pa` | #0f7c6c | #0a5a4e | #ffe27a | #04332b |
| 3 | Gujarati | `gu` | #f48fb1 | #fff0f5 | #1f2a6b | #f48fb1 |
| 4 | Odia | `or` | #26408f | #182c68 | #ffd23f | #0a1740 |
| 5 | Tamil | `ta` | #f4f1e6 | #ffffff | #c8203f | #f6b81c |
| 6 | Telugu | `te` | #ef6c2e | #fff3dc | #a83208 | #f6b81c |
| 7 | Kannada | `kn` | #8fca4d | #4b1766 | #eaffc7 | #2a0b3c |
| 8 | Malayalam | `ml` | #6b2f8f | #4a1c66 | #ffd7ea | #25092f |

Wall is the floor, board is the sign's field, ink is the lettering and the board's trim, shade is the painted drop shadow behind the lettering.

### Neutral
- **Paper** (`paper`): the article band, the input and room chips.
- **Steel Light** (`steel-light`): the lift shaft and dark hovers.
- **Slab** (`slab`): the pale lip on top of every floor.
- **Glass** (`pane`, `pane-foot`, `pane-lit`): windows asleep and lit.
- **Masonry** (`brick`, `mortar`): empty rooms. **Empty Chip** (`empty-chip`): the same fact in the room list.
- **Street** (`pavement`, `side-wall`, `side-wall-band`, `cable`): the ground floor shopfronts, the side wall and the lift cable.

### Named Rules

**The Own Floor Rule.** A floor's four colours travel together. Where a script appears outside the building (the room 21 strip), it keeps its floor's wall and ink.

**The Ink Lives On The Board Rule.** Each floor's ink is tuned against its board. On the bare wall some pairs are too faint to read (Telugu and Kannada), so check the contrast before putting ink straight on a wall.

## Typography

**Display and body:** Baloo, by Ek Type, self-hosted as subsets: one Latin face (500 and 700) and nine Indic faces (700 only), each limited by `unicode-range`, all with `font-display: swap`.
**Mono:** the system monospace, only for the one line of code.

**Character:** round, heavy and hand-painted. The same hand writes every script.

### Hierarchy
- **Display** (700, `clamp(3.2rem, 5.6vw, 5.2rem)`, 0.86): the page title; 2.9rem at 860px and below. Headings wrap with `text-wrap: balance`.
- **Headline** (700, 1.7rem, 1.1): the current floor's name; 2rem for article headings.
- **Lead** (500, 1.1875rem, 1.4): the line under the title.
- **Body** (500, 1.0625rem, 1.5): running text. Article columns stop at 34rem, the footer at 46rem.
- **Label** (700): buttons and plates. The field label is 1.25rem.
- **Numbers:** plate offsets and the room sum use tabular figures.

### Sign lettering
A sign's size is a share of the floor height (700, line height 1.1, never wraps). Each script has its own size and vertical offset, so nine scripts look about equally tall and sit centred on the board.

| Floor | Script | Size (x floor height) | Vertical offset | Shade direction |
|---|---|---|---|---|
| G | Devanagari | 0.39 | 4% | down right |
| 1 | Bengali | 0.39 | 4% | down left |
| 2 | Gurmukhi | 0.39 | 4% | down left |
| 3 | Gujarati | 0.39 | 4% | down right |
| 4 | Odia | 0.36 | 0% | down right |
| 5 | Tamil | 0.36 | 4% | down left |
| 6 | Telugu | 0.33 | -4% | down right |
| 7 | Kannada | 0.33 | -6% | down right |
| 8 | Malayalam | 0.35 | 4% | down right |

A word too wide for its board shrinks to fit (board width less 14px, never below 6px). A combining mark shown alone gets a dotted circle in front of it.

### Named Rules

**The Measure Each Script Rule.** Never give all nine scripts one size. Set size and offset per script and check them on the board.

## Layout

**Wide screens.** The first screen is two columns: a reading desk (`minmax(20rem, 28rem)`) and the building (the rest), with a gap of `clamp(1.5rem, 4vw, 4rem)`, side padding of `side` and a height of at least `100svh`. The building stands on the bottom edge, closed by a 1.1rem steel street line. The desk runs top-aligned: title, lead, form, four preset words, then who lives where.

**Floor height** is one variable that drives the whole building: `max(4.9rem, (100svh - 8.6rem) / 9)`. Lettering, windows, hung details and the side wall bands all derive from it.

**Inside the building:** lift shaft 3.4rem, floors, side wall 1.1rem. Inside a floor: plate 9.4rem, board (fluid, at most 26rem), hung detail 5.6rem, gap 0.5rem, with the window row below at 0.28 of the floor height.

**Article.** A white band under the street in two columns of up to 34rem, gaps `2.6rem` by `clamp(2rem, 6vw, 6rem)`, footer across both.

**At 860px and below**, one column, in this order: title, lead, form, preset words, floor's room list, building, room explanation. The field label, hint and floor heading are not shown. Presets and room chips each become one sideways-scrolling row. The building goes edge to edge with floor height `clamp(3.8rem, (100svh - 23rem) / 9, 4.6rem)`, shaft 2.2rem, side wall 0.5rem, plate column 5.4rem (offset number hidden), hung column 2.6rem and windows 0.34 of the floor height. The article becomes one column.

## Elevation & Depth

Flat. There are no blurred shadows. Depth comes from paint and from building edges:

- **Slab:** 4px pale lip above each floor and 5px below in the wall colour mixed 45% with black.
- **Painted drop shade:** two 1px steps of hard `text-shadow` in the floor's shade, on sign lettering only.
- **Rings:** solid `box-shadow` outlines lift active windows above their neighbours.
- **Insets:** a 5px darker foot on each pane, a yellow 9px light over the street door.
- **Stacking:** boards sit above windows, lit windows above the room line, the line passes behind the signs.

## Shapes

Everything is square-cornered. Curves come only from the letters and a few drawn objects (dish, pots, plants). Outlines are heavy and steel: 5px around the building, 3px on controls and boards, 2px on small chips and the room line.

## Components

### Floor slab and plate
Each floor is a slab in its wall colour. Its plate, on the left, is a steel button with the script name (700, 1rem; 0.875rem narrow) and the offset (`+0` to `+1024`, 500). Hover turns it steel light. The floor the lift is on has a yellow plate and `aria-pressed="true"`. Plate and board both call the lift, unless text is being selected.

### Sign boards
Four paint styles repeat up the building, each in the floor's colours:

| Type | Floors | Build | Placement |
|---|---|---|---|
| Framed | G, 4, 8 | board field, 3px steel border | centred, centred, right |
| Ruled | 1, 5 | 4px ink bars top and bottom | left, centred |
| Inset | 2, 6 | board field with a 2px ink line inset | centred, left |
| Capped | 3, 7 | 10px ink blocks at both ends | right, centred |

Boards are at most 26rem wide and nearly the full height above the windows. An unpainted board holds a blank space.

### Windows
73 per floor, one for each room, 1px apart (0.5px narrow), in the same column on every floor. They are hidden from assistive technology.

| State | Look |
|---|---|
| Asleep | pane with darker foot |
| Bricked | brick courses with 1px mortar; no letter in the room |
| Lit | pale yellow, 2px steel ring, the letter in steel |
| Knocked | 2px steel ring on a bricked room the word asked for |
| On | 2px steel ring plus yellow to 4px; the chosen room on all floors |

Columns the current word uses widen (each up to 34px, or 24px when the row is 500px or less), the rest share what is left. Letters are up to 18px. Pressing a window row picks the nearest room the word uses on that floor.

### Lift
A steel light shaft with a 2px cable and a 5px steel right wall. The yellow car is one floor slot high and shows `G` or the floor number.

### Room line and tag
A 7px yellow line with steel edges (5px and 1px narrow) runs the height of the building through the chosen room's column, with a yellow "Room N" tag above its top. It is hidden when no room is chosen.

### Roof, side wall and street edge
- **Roof:** a flat silhouette of stairhead, water tank, dish and antenna in steel and white, 4.6rem high (2.9rem narrow).
- **Side wall:** a maroon strip banded once per floor.
- **Street edge:** a 2.5rem pavement strip (1.8rem narrow) with a lit doorway under the lift and four shutters in blue-grey, green and dark, then the steel street line.

### Hung details
Things people have hung on the building, to the right of the sign, 0.58 of the floor height, drawn inline with steel outlines: air conditioner (floors 4 and 8), potted plants (1 and 7), washing line (5), patched plaster (2). Ground floor, 3 and 6 have none. All are decorative.

### Buttons
Transparent, 3px steel border, square, at least 2.75rem high, hover `hover-sky`, disabled at 45% opacity. The primary "Paint it" button is solid steel with white text (1.25rem). The copy button names the current floor.

### Input
White, 3px steel border, 3.5rem high, large 700 text, joined to the primary button. Messages about letters with no room appear in bold below it.

### Room chips
White tiles with a 2px border: the letter (1.6rem) over its room number. Dashed borders on the empty chip colour mark a borrowed neighbour or an empty room (shown with a dash). Selected: yellow with a 3px steel outline. Under them, a sentence says who lives in the room and a sum shows the code point.

### Article strips
The room 21 strip is nine tiles in floor colours. The four-window strip enlarges lit and bricked windows with their sounds written beneath.

### Focus
A 3px white outline with a 6px steel ring around it, readable on any wall.

### Motion
Submitting a word, pressing a preset and first load run the ride: all signs and windows go dark, then every 210ms one floor is painted from the ground up. The lift moves 0.21s linear and each sign wipes in from the left over 0.34s (`cubic-bezier(.2,.7,.2,1)`). Typing paints every floor at once, with no animation.

**Reduced motion:** no lift transition and no wipe; all floors are painted at once.

### Accessibility
- Signs are selectable text with a `lang` per script.
- Plates and room chips are real buttons, so the pointer shortcuts on boards and windows are not the only way in. Chips are named "Room N, letter" or "Room N, empty".
- Messages for input problems, the room explanation and copy results are live regions. If copying fails, the text is printed.
- Forced colours: panes get a system border, lit panes use the highlight colour, the lift keeps its yellow.
- Without JavaScript the page says it is needed to paint the signs.

## Do's and Don'ts

### Do:
- **Do** give a new floor-level element the floor's wall, board, ink and shade, not a new colour.
- **Do** size and offset each script separately.
- **Do** use lift yellow for position and selection.
- **Do** show an empty room as empty, and say it in words.
- **Do** derive building sizes from the floor height.
- **Do** keep text as real text with its language marked.

### Don't:
- **Don't** round corners or add blurred shadows or glass effects.
- **Don't** draw sign lettering as images or outlines.
- **Don't** add a second display family; Baloo covers all nine scripts.
- **Don't** put the page on a dark tutorial background or dress it as a museum exhibit or a lesson app.
