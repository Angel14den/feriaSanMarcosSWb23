import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface CarouselProps<T> {
  items: T[]
  renderItem: (item: T) => React.ReactNode
  getKey: (item: T) => string
  intervalMs?: number
  accent?: 'cyan' | 'amber'
}

const CARD_CLASS = 'w-[82%] xs:w-[68%] sm:w-[52%] md:w-[38%] lg:w-[29%] xl:w-[24%]'

export default function Carousel<T>({
  items,
  renderItem,
  getKey,
  intervalMs = 3000,
  accent = 'cyan',
}: CarouselProps<T>) {
  const n = items.length
  const extended = [...items, ...items, ...items]
  const viewportRef = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const [index, setIndex] = useState(n)
  const [withTransition, setWithTransition] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    function measure() {
      const viewport = viewportRef.current
      if (!viewport) return
      const firstCard = viewport.querySelector<HTMLElement>('[data-carousel-card]')
      if (!firstCard) return
      const gap = parseFloat(getComputedStyle(viewport.firstElementChild as Element).columnGap || '28')
      setStep(firstCard.getBoundingClientRect().width + gap)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [items])

  const goTo = useCallback((direction: 1 | -1) => {
    setIndex((current) => current + direction)
  }, [])

  useEffect(() => {
    if (isPaused || n <= 1) return
    const id = setInterval(() => goTo(1), intervalMs)
    return () => clearInterval(id)
  }, [goTo, intervalMs, isPaused, n])

  function handleTransitionEnd() {
    if (index >= 2 * n) {
      setWithTransition(false)
      setIndex(index - n)
    } else if (index < n) {
      setWithTransition(false)
      setIndex(index + n)
    }
  }

  useEffect(() => {
    if (!withTransition) {
      const id = requestAnimationFrame(() => setWithTransition(true))
      return () => cancelAnimationFrame(id)
    }
  }, [withTransition])

  const arrowAccent =
    accent === 'cyan' ? 'hover:border-cyan-400/50' : 'hover:border-amber-400/50'

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="flex justify-end gap-3 mb-5">
        <button
          type="button"
          onClick={() => goTo(-1)}
          aria-label="Proyecto anterior"
          className={`nav-arrow ${arrowAccent} w-10 h-10 rounded-full flex items-center justify-center text-fog-100`}
        >
          <ChevronLeft size={18} strokeWidth={2.25} />
        </button>
        <button
          type="button"
          onClick={() => goTo(1)}
          aria-label="Siguiente proyecto"
          className={`nav-arrow ${arrowAccent} w-10 h-10 rounded-full flex items-center justify-center text-fog-100`}
        >
          <ChevronRight size={18} strokeWidth={2.25} />
        </button>
      </div>

      <div ref={viewportRef} className="overflow-hidden">
        <div
          className="flex gap-7"
          style={{
            transform: `translateX(-${index * step}px)`,
            transition: withTransition ? 'transform 700ms cubic-bezier(0.65, 0, 0.35, 1)' : 'none',
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {extended.map((item, i) => (
            <div key={`${getKey(item)}-${i}`} className={`shrink-0 ${CARD_CLASS}`}>
              {renderItem(item)}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
