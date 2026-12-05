# Design System Inspired by JellyKit

> Category: Developer Tools
> A warm-paper, neo-brutalist tool dashboard: cream surfaces, dark ink, 2px black borders, hard offset shadows and one butter-yellow action.

This style is inspired by [jellykit.site](https://jellykit.site/). It copies no logos or images.

## Color Palette

| Role | Light | Dark | Use |
|---|---|---|---|
| Background (`--bg`) | `#eee9df` | `#1b1b1a` | The page: warm paper. |
| Surface (`--surface`) | `#f8f5ee` | `#232321` | Cards, header bars, inputs. |
| Surface, warm (`--surface-warm`) | `#e4ddd0` | `#2c2c2a` | Pressed rows, table stripes. |
| Text (`--fg`) | `#2b2a27` | `#dcd8cf` | All main text. |
| Secondary text (`--muted`) | `#4a463f` | `#bcb7ac` | Descriptions and captions. |
| Metadata (`--meta`) | `#6b665c` | `#99938a` | Counts, times, hints. |
| Border (`--border`) | `#111111` | `#dcd8cf` | The 2px edge on cards, buttons and inputs. In dark mode the edge is light. |
| Primary action (`--accent`) | `#fadd7c` | `#ddc15c` | The yellow button and one highlight word. Text on it is `#2b2a27` (light) or `#111111` (dark). |
| Focus (`--focus`) | `#3554f5` | `#8ea2ff` | The 3px keyboard focus ring only. Links are not blue. |
| Table heading (`--head`) | `#e4ddd0` | `#2c2c2a` | The column heading row. |
| Row line (`--line`) | `#2b2a2724` | `#dcd8cf29` | Thin lines between table rows. |
| Success / warning / danger | `#12804a` / `#9a6500` / `#d4291b` | `#5fd99a` / `#f2c14e` / `#ff7a6e` | Status text and dots. |

**Category colours.** Each tool group has one pastel tile behind its icon: blue `#8196f5`, coral `#fa9387`, acid `#c9f07a`, yellow `#fadd7c`, lavender `#c9bcf5`, pink `#faaccf`, mint `#8be4b6`, orange `#fab775`, cyan `#7cdbe4`, magenta `#e788f5`, tan `#dcb996` and rose `#fa89ba`. Text on a tile is `#111111`. Use these tiles only to tell groups apart, never for status.

**Code colours.** Keys `#2f4fe0`, strings `#17733a`, numbers `#b04a00`, keywords `#9b21b8`, comments `#77736a`, functions `#00707f`. The dark theme has its own set in `tokens.css`.

## Typography

- **One family:** Inter Variable (`"Inter Variable", "Helvetica Neue", Arial, system-ui, sans-serif`) for display and body text.
- **Display:** weight 900, `66.6px`, line height `0.86`, letter-spacing `-0.055em`, all caps. Words sit tight together, like a stamp.
- **Section titles:** weight 900, `24px` and `21px`.
- **Body:** `13px`, line height `1.45`. Card titles are `14px` bold.
- **Labels:** `ui-monospace` in uppercase at `11px`, with wide letter-spacing. Use them for eyebrows, counters, keyboard keys and format tags (`PDF`, `JSON`).
- **Big numbers:** monospace, heavy, about `40px`, in stat rows.

## Voice & Tone

Short, direct and a little playful. Headlines are bold claims in capitals ("EVERYTHING YOU NEED."). Body text names the benefit in one line ("Your files never leave this device"). Button labels are verbs: "Choose file", "Paste", "Contact".

## Imagery & Iconography

- Line icons with a 2px stroke, in ink colour, at 16–20px.
- A tool icon sits on a small rounded pastel tile with a dark border.
- Keyboard shortcuts show as small bordered key caps (`⌘` `K`).
- No photos in the interface. A diagonal stripe pattern can fill a large drop zone.

## Components

### Links

- A link is in the text colour (`--fg`), in normal weight, with a 2px yellow underline (`--accent`) 3px below the text.
- The underline goes under the whole link, also when the link wraps to a second line.
- On hover, the link fills yellow and its text changes to `--accent-on`. The underline is then hidden.
- Keyboard focus shows a 3px outline in `--focus`, with a 2px gap.
- Commit hashes and file paths are links in this style, in the monospace font at 12px.
- Do not use blue for links.

### Buttons

- **Primary:** yellow fill (`--accent`), 2px `--border`, 4px radius, a 4px hard shadow, bold text.
- **Secondary:** `--surface` fill with the same border and shadow.
- **A link that acts as a button** ("View config"): a small secondary button with a 2px shadow. It turns yellow on hover.
- **Icon button** (back): a 32px square with one 16px line icon. Give it an `aria-label`.
- When pressed, a button moves into its shadow: `translate(2px, 2px)` and no shadow.

### Badges and tags

- A status badge has a 1.5px border, a 3px radius, 11px bold text and a pastel fill with `#111111` text.
- Map each status to one colour: OK and HTTP mint, gRPC blue, mTLS lavender, public coral, Tailscale cyan.
- A warning badge is yellow (`--accent`). A plain tag (a branch or a version) has the `--surface` fill.

### Tables

- Column headings are monospace, 11px, uppercase, with wide letter-spacing, on `--head`, with a 2px line below.
- Rows are separated by a thin `--line`. A row heading in a two-column facts table uses the thin line too.
- The last row has no bottom line, so it does not meet the box edge.

### Theme toggle

- A small button at the right of the tabs shows the current theme: a sun and "Light", or a moon and "Dark".
- A click switches the theme and saves the choice in the browser.
- Without a saved choice, the page follows the system setting.
- Set `data-theme` on the `html` element before the first paint, so the page does not flash.

## Layout & Spacing

- **Shell:** a fixed 248px sidebar at the left, a 56px top bar, and a fluid main area with a 40px gutter.
- **Spacing steps:** 8, 10, 12, 16, 20, 24, 32 and 40px. 10px is the most common gap inside cards.
- **Borders:** 2px, `#111111`, on every card, button, input and key cap.
- **Shadows:** hard offset, no blur, in `#3a3833`: 2px, 4px, 6px or 8px down and right. A pressed button moves into its shadow.
- **Radius:** 3px on key caps and tags, 4px on buttons, 10px on cards, a pill on badges.
- **Motion:** 90ms for hover and press, 150ms for larger changes, with `cubic-bezier(0.2, 0.8, 0.2, 1)`.

## Agent Prompt Guide

Build on warm paper `#eee9df` with cards in `#f8f5ee`. Give every card, button and input a 2px `#111111` border and a hard 4px offset shadow with no blur. Use Inter at weight 900 in tight capitals for headlines, and uppercase monospace for small labels. Put the yellow `#fadd7c` on the main action, on the active tab and filter, and under links. Links are ink text with a 2px yellow underline that fills yellow on hover, never blue. Use the pastel tiles only to mark categories. Keep the layout dense: a sidebar, a top bar and grids of bordered cards.
