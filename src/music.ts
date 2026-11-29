export type Pitch = 'C4' | 'D4' | 'E4' | 'F4' | 'G4' | 'A4' | 'B4' | 'C5'
export type Event = { type: 'note'; pitch: Pitch; beats: number } | { type: 'rest'; beats: number }
export type Song = { id: string; title: string; subtitle: string; tempo: number; measures: Event[][] }

export const tubes: Record<Pitch, { color: string; label: string; frequency: number }> = {
  C4: { color: '#df4440', label: 'C', frequency: 261.63 },
  D4: { color: '#ef873f', label: 'D', frequency: 293.66 },
  E4: { color: '#e8bc36', label: 'E', frequency: 329.63 },
  F4: { color: '#78ad57', label: 'F', frequency: 349.23 },
  G4: { color: '#47a6a1', label: 'G', frequency: 392 },
  A4: { color: '#5584c5', label: 'A', frequency: 440 },
  B4: { color: '#a36ab4', label: 'B', frequency: 493.88 },
  C5: { color: '#df4440', label: 'C⁺', frequency: 523.25 },
}
const n = (pitch: Pitch, beats = 1): Event => ({ type: 'note', pitch, beats })

export const songs: Song[] = [
  { id: 'bluey', title: 'Bluey Theme Song', subtitle: 'A playful melody', tempo: 110, measures: [
    [n('A4', .5), n('G4', .5), n('F4', .5), n('E4', .5), { type: 'rest', beats: .5 }, n('C4', .5), { type: 'rest', beats: .5 }, n('D4', .5)],
    [n('D4'), n('F4'), n('D4', .5), n('F4', .25), n('D4', .25), n('C4')],
    [n('A4', .5), n('G4', .5), n('F4', .5), n('E4', .5), { type: 'rest', beats: .5 }, n('C4', .5), { type: 'rest', beats: .5 }, n('D4', .5)],
    [n('D4'), n('F4'), { type: 'rest', beats: 2 }],
  ] },
  { id: 'wheels', title: 'The Wheels on the Bus', subtitle: 'A sing-along favorite', tempo: 110, measures: [
    [n('C4'), n('F4'), n('F4'), n('F4')], [n('F4'), n('A4'), n('C5', 2)],
    [n('A4'), n('F4'), n('F4', 2)], [n('E4'), n('C4'), n('C4', 2)],
    [n('C4'), n('F4'), n('F4'), n('F4')], [n('F4'), n('A4'), n('C5', 2)],
    [n('A4'), n('F4'), n('C4'), n('E4')], [n('F4', 4)],
  ] },
  { id: 'frere', title: 'Frère Jacques', subtitle: 'A gentle melody to begin with', tempo: 100, measures: [
    [n('C4'), n('D4'), n('E4'), n('C4')], [n('C4'), n('D4'), n('E4'), n('C4')],
    [n('E4'), n('F4'), n('G4', 2)], [n('E4'), n('F4'), n('G4', 2)],
    [n('G4', .5), n('A4', .5), n('G4', .5), n('F4', .5), n('E4'), n('C4')],
    [n('G4', .5), n('A4', .5), n('G4', .5), n('F4', .5), n('E4'), n('C4')],
    [n('C4'), n('G4'), n('C4', 2)], [n('C4'), n('G4'), n('C4', 2)],
  ] },
  { id: 'jingle', title: 'Jingle Bells', subtitle: 'The chorus everyone knows', tempo: 120, measures: [
    [n('E4'), n('E4'), n('E4', 2)], [n('E4'), n('E4'), n('E4', 2)],
    [n('E4'), n('G4'), n('C4', 1.5), n('D4', .5)], [n('E4', 4)],
    [n('F4'), n('F4'), n('F4', 1.5), n('F4', .5)], [n('F4'), n('E4'), n('E4'), n('E4', .5), n('E4', .5)],
    [n('E4'), n('D4'), n('D4'), n('E4')], [n('D4', 2), n('G4', 2)],
    [n('E4'), n('E4'), n('E4', 2)], [n('E4'), n('E4'), n('E4', 2)],
    [n('E4'), n('G4'), n('C4', 1.5), n('D4', .5)], [n('E4', 4)],
    [n('F4'), n('F4'), n('F4', 1.5), n('F4', .5)], [n('F4'), n('E4'), n('E4'), n('E4', .5), n('E4', .5)],
    [n('G4'), n('G4'), n('F4'), n('D4')], [n('C4', 4)],
  ] },
]
