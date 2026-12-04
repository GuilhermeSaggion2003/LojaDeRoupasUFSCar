import { useRef, type PointerEvent } from 'react'
import { Shirt } from 'lucide-react'
import { cn } from '../lib/utils'

/**
 * Balanço de pêndulo que vai perdendo força. `angulo` é o primeiro desvio;
 * o sinal define para que lado a etiqueta vai.
 */
function balanco(angulo: number): Keyframe[] {
  return [
    { transform: 'rotate(0deg)' },
    { transform: `rotate(${angulo}deg)`, offset: 0.18 },
    { transform: `rotate(${-angulo * 0.55}deg)`, offset: 0.42 },
    { transform: `rotate(${angulo * 0.25}deg)`, offset: 0.66 },
    { transform: `rotate(${-angulo * 0.08}deg)`, offset: 0.85 },
    { transform: 'rotate(0deg)' },
  ]
}

/**
 * Marca da loja como etiqueta de roupa pendurada por um fio (ver DESIGN.md).
 * O fio desce do topo da tela até o furo da etiqueta. A etiqueta balança uma
 * vez ao abrir a página e de novo quando é tocada, para o lado oposto ao toque.
 * Com prefers-reduced-motion, fica parada.
 */
export function BrandTag({ className }: { className?: string }) {
  const tagRef = useRef<HTMLDivElement>(null)

  function empurrar(event: PointerEvent<HTMLDivElement>) {
    const tag = tagRef.current
    if (!tag || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Tocar à esquerda do fio empurra a ponta para a direita, e vice-versa.
    const { left, width } = tag.getBoundingClientRect()
    const lado = event.clientX < left + width / 2 ? -1 : 1

    tag.getAnimations().forEach((animacao) => animacao.cancel())
    tag.animate(balanco(lado * 9), { duration: 1500, easing: 'ease-out' })
  }

  return (
    <div
      ref={tagRef}
      onPointerDown={empurrar}
      className={cn(
        // will-change + backface: a etiqueta gira numa camada própria, sem redesenhar a página.
        'relative flex w-32 origin-top cursor-grab touch-manipulation flex-col items-center select-none [backface-visibility:hidden] will-change-transform active:cursor-grabbing motion-safe:animate-balanco md:w-56',
        className,
      )}
    >
      {/* fio: atravessa o topo da etiqueta e termina no centro do furo */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-1/2 z-10 h-[calc(2.5rem+1.75rem)] w-px -translate-x-1/2 bg-tinta/45 md:h-[calc(18vh+2.25rem)]"
      />
      <span aria-hidden="true" className="block h-10 md:h-[18vh]" />

      <div className="w-full drop-shadow-[0_14px_18px_rgba(0,22,71,0.22)]">
        <div className="relative flex w-full flex-col bg-acao px-4 pt-12 pb-4 text-white [clip-path:polygon(24%_0,76%_0,100%_12%,100%_100%,0_100%,0_12%)] md:px-6 md:pt-16 md:pb-5">
          <span
            aria-hidden="true"
            className="absolute top-5 left-1/2 size-3.5 -translate-x-1/2 rounded-full bg-white md:top-7 md:size-4"
          />
          <Shirt className="size-6 md:size-7" strokeWidth={1.75} aria-hidden="true" />
          <p translate="no" className="mt-4 leading-none md:mt-5">
            <span className="block text-sm font-semibold md:text-base">LojaDeRoupas</span>
            <span className="mt-1 block text-[1.5rem] font-extrabold tracking-[-0.03em] md:text-[2.5rem]">
              UFSCar
            </span>
          </p>
          <p className="mt-5 border-t border-dashed border-white/55 pt-3 text-xs leading-snug text-white/90 md:mt-7 md:text-sm">
            Sistema de gestão da loja
          </p>
        </div>
      </div>
    </div>
  )
}
