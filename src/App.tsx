import { useEffect, useRef, useState } from 'react'
import { Score } from './components/Score'
import { songs, tubes, type Pitch } from './music'
import './App.css'

function App() {
  const [songId, setSongId] = useState(songs[0].id)
  const song = songs.find(s => s.id === songId)!
  const [tempo, setTempo] = useState(song.tempo)
  const [playing, setPlaying] = useState(false)
  const [sound, setSound] = useState(true)
  const [current, setCurrent] = useState(-1)
  const audio = useRef<AudioContext | null>(null)
  const events = song.measures.flat()

  useEffect(() => {
    if (!playing) return
    const start = current < 0 ? 0 : current
    const event = events[start]
    if (!event) { setPlaying(false); setCurrent(-1); return }
    if (current < 0) { setCurrent(0); return }
    if (sound && event.type === 'note' && audio.current) {
      const ctx = audio.current
      const oscillator = ctx.createOscillator()
      const gain = ctx.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.value = tubes[event.pitch].frequency
      gain.gain.setValueAtTime(0.12, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + Math.min(event.beats * 60 / tempo, 0.7))
      oscillator.connect(gain).connect(ctx.destination)
      oscillator.start()
      oscillator.stop(ctx.currentTime + Math.min(event.beats * 60 / tempo, 0.7))
    }
    const timer = window.setTimeout(() => {
      if (start + 1 >= events.length) { setPlaying(false); setCurrent(-1) }
      else setCurrent(start + 1)
    }, event.beats * 60000 / tempo)
    return () => window.clearTimeout(timer)
  // events derives from song; changing tempo or sound deliberately reschedules the current note.
  }, [playing, current, tempo, sound, song])

  function chooseSong(id: string) {
    setPlaying(false); setCurrent(-1); setSongId(id)
    setTempo(songs.find(s => s.id === id)!.tempo)
  }
  function togglePlay() {
    if (!playing && sound) {
      audio.current ??= new AudioContext()
      void audio.current.resume()
    }
    setPlaying(!playing)
  }
  return <div className="app">
    <header className="topbar"><div className="brand"><span className="brand-icon">♫</span><span>little<span className="brand-accent">beats</span><small>BOOMWHACKER MUSIC</small></span></div><button className="fullscreen" onClick={() => document.fullscreenElement ? void document.exitFullscreen() : void document.documentElement.requestFullscreen()}>⛶ <span>Fullscreen</span></button></header>
    <main>
      <div className="intro"><div><div className="eyebrow"><span /> LET’S MAKE SOME MUSIC</div><h1>Ready, set, <em>play!</em></h1><p>Pick a song, grab your colors, and play along.</p></div><div className="intro-art" aria-hidden="true"><span>♪</span><span>♫</span><span>✳</span></div></div>
      <section className="song-section" aria-label="Choose a song"><div className="section-heading"><div><span className="step">01</span><h2>Choose your song</h2></div><span className="hint">A little music for everyone</span></div><div className="song-grid">{songs.map((s, i) => <button key={s.id} className={`song-card ${songId === s.id ? 'selected' : ''}`} onClick={() => chooseSong(s.id)}><span className={`song-art art-${i}`}>{i === 0 ? '♫' : '✳'}</span><span className="song-copy"><strong>{s.title}</strong><small>{s.subtitle}</small></span><span className="song-check">{songId === s.id ? '✓' : '→'}</span></button>)}</div></section>
      <section className="music-section"><div className="section-heading"><div><span className="step">02</span><h2>Let’s play along</h2></div><span className="hint">Follow the notes from left to right <b>→</b></span></div>
        <div className="music-card"><div className="music-header"><div><span className="score-kicker">NOW PLAYING</span><h3>{song.title}</h3><p>Play the color you see when it lights up.</p></div><span className="time-badge">♩ &nbsp;4 / 4</span></div>
          <Score song={song} current={current} />
          <div className="controls"><button className="play-button" onClick={togglePlay}>{playing ? 'Ⅱ' : '▶'} <span>{playing ? 'Pause' : current >= 0 ? 'Resume' : 'Play song'}</span></button><button className="reset" onClick={() => { setPlaying(false); setCurrent(-1) }} aria-label="Start over" title="Start over">↺</button><div className="control-divider" /><label className="tempo"><span>Tempo <strong>{tempo} BPM</strong></span><input type="range" min="60" max="160" value={tempo} onChange={e => setTempo(Number(e.target.value))} /></label><label className="sound"><input type="checkbox" checked={sound} onChange={e => setSound(e.target.checked)} /> Sound on</label></div>
        </div></section>
      <section className="legend"><div><span className="legend-icon">✦</span><div><h2>Meet your notes</h2><p>Each color has a sound of its own.</p></div></div><div className="legend-notes">{(Object.keys(tubes) as Pitch[]).map(p => <div key={p}><span style={{background: tubes[p].color}}>{tubes[p].label}</span><small>{p === 'C5' ? 'HIGH C' : p[0]}</small></div>)}</div></section>
    </main><footer>Made for little musicians and big imaginations. <span>♫</span></footer>
  </div>
}
export default App
