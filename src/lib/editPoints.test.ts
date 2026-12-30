import { describe, expect, it } from 'vitest'
import { nextEditPoint } from './editPoints'
import type { TimelineClip, TimelineMarker } from '../types'

const clip = (id: string, start: number, duration: number): TimelineClip => ({
  id,
  trackId: 'track_video',
  assetId: 'asset_1',
  kind: 'video',
  name: id,
  start,
  duration,
  trimIn: 0,
  trimOut: duration,
  volume: 1,
  opacity: 1,
})

const marker = (id: string, time: number): TimelineMarker => ({ id, time, label: id, color: '#ffcc00' })

describe('nextEditPoint', () => {
  const clips = [clip('a', 0, 4), clip('b', 6, 2)]

  it('finds the next cut after the playhead', () => {
    expect(nextEditPoint(1, clips, [], 1)).toBe(4)
    expect(nextEditPoint(4, clips, [], 1)).toBe(6)
    expect(nextEditPoint(6, clips, [], 1)).toBe(8)
  })

  it('finds the previous cut before the playhead', () => {
    expect(nextEditPoint(8, clips, [], -1)).toBe(6)
    expect(nextEditPoint(6, clips, [], -1)).toBe(4)
    expect(nextEditPoint(1, clips, [], -1)).toBe(0)
  })

  it('counts markers as edit points', () => {
    const markers = [marker('m', 5)]
    expect(nextEditPoint(4, clips, markers, 1)).toBe(5)
    expect(nextEditPoint(5, clips, markers, 1)).toBe(6)
    expect(nextEditPoint(6, clips, markers, -1)).toBe(5)
  })

  it('returns nothing when the playhead has nowhere to go', () => {
    expect(nextEditPoint(0, clips, [], -1)).toBeNull()
    expect(nextEditPoint(8, clips, [], 1)).toBeNull()
    expect(nextEditPoint(3, [], [], 1)).toBeNull()
  })

  it('does not jump to the point it is already on', () => {
    expect(nextEditPoint(4, clips, [marker('m', 4)], 1)).toBe(6)
    expect(nextEditPoint(4, clips, [marker('m', 4)], -1)).toBe(0)
  })
})
