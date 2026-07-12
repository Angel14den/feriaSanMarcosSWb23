import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface CarouselProps<T> {
  items: T[]
  renderItem: (item: T) => React.ReactNode
  getKey: (item: T) => string
  intervalMs?: number
  accent?: 'cyan' | 'amber'
}

const CARD_CLASS = 'w-[86%] xs:w-[70%] sm:w-[52%] md:w-[38%] lg:w-[29%] xl:w-[24%]'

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
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const dragStartX = useRef(0)
  const pointerId = useRef<number | null>(null)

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
    if (isPaused || isDragging || n <= 1) return
    const id = setInterval(() => goTo(1), intervalMs)
    return () => clearInterval(id)
  }, [goTo, intervalMs, isPaused, isDragging, n])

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

  function handlePointerDown(e: React.PointerEvent) {
    if (n <= 1 || step === 0) return
    pointerId.current = e.pointerId
    dragStartX.current = e.clientX
    setIsDragging(true)
    setIsPaused(true)
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }

  function handlePointerMove(e: React.PointerEvent) {
    if (pointerId.current !== e.pointerId) return
    setDragOffset(e.clientX - dragStartX.current)
  }

  function endDrag(e: React.PointerEvent) {
    if (pointerId.current !== e.pointerId) return
    pointerId.current = null
    const threshold = Math.min(60, step * 0.18)
    if (dragOffset <= -threshold) goTo(1)
    else if (dragOffset >= threshold) goTo(-1)
    setDragOffset(0)
    setIsDragging(false)
    setIsPaused(false)
  }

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
      <div className="flex justify-end gap-3 mb-4 sm:mb-5">
        <button
          type="button"
          onClick={() => goTo(-1)}
          aria-label="Proyecto anterior"
          className={`nav-arrow ${arrowAccent} w-11 h-11 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-fog-100`}
        >
          <ChevronLeft size={18} strokeWidth={2.25} />
        </button>
        <button
          type="button"
          onClick={() => goTo(1)}
          aria-label="Siguiente proyecto"
          className={`nav-arrow ${arrowAccent} w-11 h-11 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-fog-100`}
        >
          <ChevronRight size={18} strokeWidth={2.25} />
        </button>
      </div>

      <div ref={viewportRef} className="overflow-hidden">
        <div
          className={`flex gap-4 sm:gap-6 md:gap-7 select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          style={{
            transform: `translateX(${dragOffset - index * step}px)`,
            transition: withTransition && !isDragging ? 'transform 700ms cubic-bezier(0.65, 0, 0.35, 1)' : 'none',
            touchAction: 'pan-y',
          }}
          onTransitionEnd={handleTransitionEnd}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={(e) => {
            if (pointerId.current === e.pointerId) endDrag(e)
          }}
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
