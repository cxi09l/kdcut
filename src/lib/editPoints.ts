import type { TimelineClip, TimelineMarker } from '../types'

/** The nearest cut or marker strictly before (direction -1) or after (+1) a time, or null. */
export function nextEditPoint(
  time: number,
  clips: TimelineClip[],
  markers: TimelineMarker[],
  direction: 1 | -1,
): number | null {
  const points = [
    ...clips.flatMap((clip) => [clip.start, clip.start + clip.duration]),
    ...markers.map((marker) => marker.time),
  ]
  const candidates = points.filter((point) => (direction > 0 ? point > time + 0.01 : point < time - 0.01))
  if (candidates.length === 0) return null
  return direction > 0 ? Math.min(...candidates) : Math.max(...candidates)
}
