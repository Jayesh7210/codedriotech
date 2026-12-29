// Hand-drawn lines for the hero and the problem pictures.
/* Pencil strokes. The wobble comes from the coordinates, so server and browser draw the same line. */
const n = (v) => Math.round(v * 10) / 10
const wobble = (a, b) => Math.sin(a * 12.9 + b * 78.2) * 1.5
export const stroke = (x1, y1, x2, y2) => {
  const over = 3 / (Math.hypot(x2 - x1, y2 - y1) || 1) // pencil lines run a little past the corner
  const dx = (x2 - x1) * over, dy = (y2 - y1) * over
  return `M${n(x1 - dx)} ${n(y1 - dy + wobble(x1, y2))}Q${n((x1 + x2) / 2 + wobble(y1, x2))} ${n((y1 + y2) / 2 + wobble(x2, y1))} ${n(x2 + dx + wobble(y2, x1))} ${n(y2 + dy)}`
}
export const box = (x, y, w, h) =>
  stroke(x, y, x + w, y) + stroke(x + w, y, x + w, y + h) + stroke(x + w, y + h, x, y + h) + stroke(x, y + h, x, y)
export const scribble = (x, y, w) => {
  let d = `M${x} ${y}`
  for (let i = 0; i < Math.round(w / 9); i++) d += `q4.5 ${i % 2 ? 7 : -7} 9 0`
  return d
}
