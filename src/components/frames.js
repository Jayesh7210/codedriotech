// One clock for everything that moves, so no animation runs at the full rate of a fast screen.
// A step does its work and returns how long it can wait for the next one, in ms, or null to stop.
export const SMOOTH = 16 // up to 60 a second
export const SLOW = 33 // about 30 a second, for gentle drifts
export const REST = 100 // nothing is changing: look again shortly

const EARLY = 2.5 // ask for the frame a little ahead, so a 60 Hz screen does not miss every other one
const steps = new Map()
let timer = 0, raf = 0

const plan = () => {
  if (raf) return
  clearTimeout(timer)
  if (!steps.size) return
  const due = Math.min(...[...steps.values()].map((s) => s.due))
  timer = setTimeout(() => { raf = requestAnimationFrame(frame) }, Math.max(0, due - EARLY - performance.now()))
}
const frame = (ms) => {
  raf = 0
  for (const [step, s] of steps) {
    if (ms < s.due - EARLY) continue
    const wait = step(Math.max(0, ms - s.last) / 1000)
    if (wait === null) steps.delete(step)
    else { s.last = ms; s.due = ms + wait }
  }
  plan()
}

/** Start a step, or bring the next run of a resting one forward. `step` receives the seconds since its last run. */
export const run = (step) => {
  const now = performance.now()
  const s = steps.get(step)
  if (s) s.due = Math.min(s.due, s.last + SMOOTH)
  else steps.set(step, { last: now, due: now })
  plan()
}
export const halt = (step) => { steps.delete(step); plan() }

/** Move the named looping CSS animations inside `el` by this clock, and only while `el` is on screen. */
export const driftWith = (el, name) => {
  const mine = () => el.getAnimations({ subtree: true }).filter((a) => a.animationName === name)
  const step = (dt) => {
    mine().forEach((a) => {
      if (a.playState === 'running') a.pause()
      a.currentTime += dt * 1000
    })
    return SLOW
  }
  const seen = new IntersectionObserver(([e]) => (e.isIntersecting ? run(step) : halt(step)))
  seen.observe(el)
  return () => { seen.disconnect(); halt(step) }
}
