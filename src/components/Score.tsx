import { useEffect, useRef } from 'react'
import { Dot, Formatter, Renderer, Stave, StaveNote, Voice } from 'vexflow'
import { tubes, type Song } from '../music'

const duration: Record<number, string> = { 0.5: '8', 1: 'q', 1.5: 'q', 2: 'h', 4: 'w' }

export function Score({ song, current }: { song: Song; current: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    root.replaceChildren()
    let index = 0
    // Two measures per line keeps the notation readable on small screens.
    for (let line = 0; line < song.measures.length; line += 2) {
      const row = document.createElement('div')
      row.className = 'score-row'
      root.appendChild(row)
      const width = 760
      const renderer = new Renderer(row, Renderer.Backends.SVG)
      renderer.resize(width, 205)
      const context = renderer.getContext()
      for (let m = line; m < Math.min(line + 2, song.measures.length); m++) {
        const stave = new Stave((m - line) * 370 + 10, 20, 370)
        if (m === line) stave.addClef('treble').addTimeSignature('4/4')
        stave.setContext(context).draw()
        const notes = song.measures[m].map(event => {
          const active = index++ === current
          const note = new StaveNote({ keys: [event.type === 'note' ? `${event.pitch[0].toLowerCase()}/${event.pitch[1]}` : 'b/4'], duration: `${duration[event.beats]}${event.beats === 1.5 ? 'd' : ''}${event.type === 'rest' ? 'r' : ''}` })
          if (event.beats === 1.5) Dot.buildAndAttach([note])
          if (event.type === 'note') note.setStyle({ fillStyle: tubes[event.pitch].color, strokeStyle: tubes[event.pitch].color })
          if (active) note.setStyle({ fillStyle: '#242838', strokeStyle: '#242838' })
          return note
        })
        const voice = new Voice({ numBeats: 4, beatValue: 4 }).addTickables(notes)
        new Formatter().joinVoices([voice]).formatToStave([voice], stave)
        voice.draw(context, stave)
        notes.forEach((note, i) => {
          const event = song.measures[m][i]
          const label = document.createElement('span')
          const eventIndex = index - notes.length + i
          label.className = `note-label${eventIndex === current ? ' active' : ''}`
          label.style.left = `${(note.getAbsoluteX() + 5) / width * 100}%`
          label.style.background = event.type === 'note' ? tubes[event.pitch].color : '#87908e'
          label.textContent = event.type === 'note' ? tubes[event.pitch].label : '–'
          label.setAttribute('aria-label', event.type === 'note' ? event.pitch : 'Rest')
          row.appendChild(label)
        })
      }
    }
  }, [song, current])
  return <div className="score" ref={ref} aria-label={`Sheet music for ${song.title}`} />
}
