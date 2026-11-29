import { describe, expect, it } from 'vitest'
import { songs, tubes } from './music'

describe('built-in songs', () => {
  it('uses complete 4/4 measures and supported pitches', () => {
    for (const song of songs) for (const measure of song.measures) {
      expect(measure.reduce((sum, event) => sum + event.beats, 0)).toBe(4)
      for (const event of measure) if (event.type === 'note') expect(tubes[event.pitch]).toBeDefined()
    }
  })
  it('distinguishes the two red C tubes', () => {
    expect(tubes.C4.color).toBe(tubes.C5.color)
    expect(tubes.C4.label).not.toBe(tubes.C5.label)
  })
})
