import { useEffect, useRef, useState } from 'react'
import { Dot, Formatter, Renderer, Stave, StaveNote, Voice } from 'vexflow'
import { tubes, type Song } from '../music'

const duration: Record<number, string> = { 0.25: '16', 0.5: '8', 1: 'q', 1.5: 'q', 2: 'h', 4: 'w' }

export function Score({ song, current }: { song: Song; current: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(760)
  useEffect(() => {
    const root = ref.current
    if (!root || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width > 0) setWidth(Math.min(760, entry.contentRect.width))
    })
    observer.observe(root)
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const root = ref.current
    if (!root) return
    root.replaceChildren()
    let index = 0
    const measuresPerLine = width < 600 ? 1 : 2
    for (let line = 0; line < song.measures.length; line += measuresPerLine) {
      const row = document.createElement('div')
      row.className = 'score-row'
      root.appendChild(row)
      const renderer = new Renderer(row, Renderer.Backends.SVG)
      renderer.resize(width, 205)
      const context = renderer.getContext()
      const staveWidth = (width - 20) / measuresPerLine
      for (let m = line; m < Math.min(line + measuresPerLine, song.measures.length); m++) {
        const stave = new Stave((m - line) * staveWidth + 10, 20, staveWidth)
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
    if (current >= 0) {
      const active = root.querySelector('.note-label.active')
      const row = active?.closest('.score-row')
      if (row) {
        const bounds = row.getBoundingClientRect()
        if (bounds.top < 0 || bounds.bottom > window.innerHeight) {
          row.scrollIntoView?.({ block: 'nearest', behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
        }
      }
    }
  }, [song, current, width])
  return <div className="score" ref={ref} aria-label={`Sheet music for ${song.title}`} />
}
