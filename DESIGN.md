# CodeDrio Technologies: design record

- **Job:** tell a business owner within seconds that this company builds software, then start a conversation by email.
- **Look:** flowing, not boxy. Sections meet on curves, controls are round, lists have no frames. White and royal blue,
  with tangerine as the one accent. Gradients stay inside one colour: blue running into orange turns brown.
- **Pictures:** original 3D renders, one object per service (`public/img/services/<slug>.webp`, 860 x 780, transparent). Each part of an
  object is all blue, all orange or white. The logo mark follows the same rule: blue C and slash, orange D.
- **Hero** (`src/components/Sketch.jsx`): a pencil sketch of an app turns into the finished app along a moving line. The
  line sweeps by itself in a 9 second round and can be dragged; the mouse only tilts the picture. It holds still, half and half, under reduced motion.
- **Motion:** only the home page hero and the lighthouse move. Everywhere else nothing animates: states change at once.
  Both share one clock (`src/components/frames.js`): 60 frames a second at most, 30 for drifting pieces, waves and the idle beam, none off screen.
- **Problems** (`src/components/Problems.jsx`, home page): four problems, all readable at once. Each picture shows today in
  pencil with the finished software over it, in the same style as the hero. Nothing to press and nothing moves.
- **Background:** `Backdrop.jsx` puts still, layered folds of colour behind every section (`shape`: rise, dip or crest).
  The hero has small 3D pieces (`Floats`) instead, and the lighthouse has only its own light.
- **Header:** a floating glass pill. A sheen, a blue to orange tint, a bright rim and a clear shadow make the glass easy to see. It turns to dark glass with white text over `.band--navy`, `.brief` and `.ftr`, and
  goes nearly solid for visitors who ask for reduced transparency.
- **Lighthouse** (`src/components/Lighthouse.jsx`, home page): the beam crosses by itself and lights the names in
  `technologies` one by one. They stay lit for 3 seconds, fade together, and the beam crosses back. Under reduced motion
  it holds still with every name lit. The questions list now lives on `/process` only.
- **Interaction:** all services show with their pictures, and pointing at one shows it large; the system picture (`Network.jsx`) marks where a change starts and ticks every other part; the process (`Journey.jsx`) is a path to move along with a picture of what the client receives; the project sentence
  fills in the contact form; Drio answers when pressed. All in `src/components/Interactive.jsx`. Everything works by
  keyboard.

## Colours

| Token | Value | Use |
|---|---|---|
| `--base` | `#F3F5FC` | page ground, with white, blue and peach washes on top |
| `--navy` | `#101735` | text, footer, system section, and anything written on orange |
| `--blue` | `#2340C8` | buttons, links, key words, closing band |
| `--sky` | `#5B7BEA` | the lighter blue in gradients and marks |
| `--orange` | `#FF8A1F` | the accent: marks where you are (menu dot, current step, where a change starts) and one part of each picture; never text on a light ground |

## Type and layout

Archivo variable for everything, self-hosted, except the company name in the header, which is set in Protos. `--bend` sets how deep the curves between sections are. Breakpoints at 1023, 767 and 560px.

## Content rules

No invented clients, testimonials, numbers or products. Products appear only when real ones are in `src/data/site.js`.
