import { useCallback, useEffect, useState } from 'react'
import { slides } from './slides.jsx'

const W = 1920
const H = 1080

function readHash() {
  const n = parseInt(window.location.hash.replace('#', ''), 10)
  return Number.isFinite(n) && n >= 1 && n <= slides.length ? n - 1 : 0
}

function useScale() {
  const calc = () => Math.min(window.innerWidth / W, window.innerHeight / H)
  const [scale, setScale] = useState(calc)
  useEffect(() => {
    const onResize = () => setScale(calc())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return scale
}

export default function App() {
  const [index, setIndex] = useState(readHash)
  const scale = useScale()

  const go = useCallback(
    (i) => setIndex(Math.max(0, Math.min(slides.length - 1, i))),
    [],
  )

  useEffect(() => {
    window.history.replaceState(null, '', `#${index + 1}`)
  }, [index])

  useEffect(() => {
    const onHash = () => setIndex(readHash())
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const k = e.key
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter', 'n'].includes(k)) {
        e.preventDefault()
        setIndex((i) => Math.min(slides.length - 1, i + 1))
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace', 'p'].includes(k)) {
        e.preventDefault()
        setIndex((i) => Math.max(0, i - 1))
      } else if (k === 'Home') {
        setIndex(0)
      } else if (k === 'End') {
        setIndex(slides.length - 1)
      } else if (k === 'f' || k === 'F') {
        if (document.fullscreenElement) document.exitFullscreen()
        else document.documentElement.requestFullscreen?.()
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('hashchange', onHash)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  const Slide = slides[index].component

  return (
    <>
      <div className="viewport">
        <div
          className="stage"
          style={{ width: W, height: H, transform: `scale(${scale})` }}
          key={index}
        >
          <Slide index={index} total={slides.length} />
        </div>
      </div>

      <div className="controls">
        <button onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide">
          ‹
        </button>
        <span>
          {index + 1} / {slides.length}
        </span>
        <button
          onClick={() => go(index + 1)}
          disabled={index === slides.length - 1}
          aria-label="Next slide"
        >
          ›
        </button>
      </div>

      {/* Every slide stacked, used only when printing to PDF */}
      <div className="print-deck">
        {slides.map(({ component: S, id }, i) => (
          <div className="print-page" key={id}>
            <div className="stage" style={{ width: W, height: H }}>
              <S index={i} total={slides.length} />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
