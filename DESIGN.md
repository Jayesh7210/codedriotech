# CodeDrio Technologies: design record

- **Job:** tell a business owner within seconds that this company builds software, then start a conversation by email.
- **Look:** flowing, not boxy. Sections meet on curves, controls are round, lists have no frames. White and royal blue,
  with the cyan and violet of the logo in pictures and gradients.
- **Pictures:** original 3D renders in the logo's colours: a ribbon for the hero (21 views in `public/img/hero`) and one
  object per service (`public/img/services/<slug>.webp`, 860 x 780, transparent).
- **Background:** `Backdrop.jsx` draws a ribbon of fine lines behind every section and places small 3D pieces at the
  edges. It runs only while the section is on screen and stands still under reduced motion.
- **Header:** a floating glass pill. It turns to dark glass with white text over `.band--navy`, `.brief` and `.ftr`, and
  goes nearly solid for visitors who ask for reduced transparency.
- **Lighthouse** (`src/components/Lighthouse.jsx`, home page): the beam sweeps, follows the mouse and lights the names in
  `technologies`. It holds still for visitors who ask for reduced motion. The questions list now lives on `/process` only.
- **Interaction:** the ribbon follows the pointer and can be dragged; service names change the picture; problems get an
  answer; the system diagram sends an update to every part; the process is a path to move along; the project sentence
  fills in the contact form; Drio answers when pressed. All in `src/components/Interactive.jsx`. Everything works by
  keyboard, and motion stops under reduced motion.

## Colours

| Token | Value | Use |
|---|---|---|
| `--base` | `#EBF3FF` | page ground, with white, blue and violet washes on top |
| `--navy` | `#0B1B33` | text, footer, system section |
| `--blue` | `#1D4ED8` | buttons, links, hero field, closing band |
| `--cyan`, `--violet` | `#19C3FF`, `#7A34F5` | logo accents in gradients and active states; never text on white |

## Type and layout

Archivo variable for everything, self-hosted. `--bend` sets how deep the curves between sections are. Breakpoints at 1023, 767 and 560px.

## Content rules

No invented clients, testimonials, numbers or products. Products appear only when real ones are in `src/data/site.js`.
