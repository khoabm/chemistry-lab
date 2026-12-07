import { useId, type CSSProperties } from 'react'
import type { ReactionEffect } from '../../../simulation/reactions/types'
import type { ContentsLayout } from './contentsPresentation'
import { precipitateColors, precipitateStyle } from './reactionPresentation'
import { completedPresentation, effectDurationMs, effectIsActive, type ReactionPresentation } from './reactionDynamics'
import { ImmersedGasVisual } from './ImmersedGasVisual'
import { bubbleCount } from './bubbleLayout'

// Fixed patterns keep renders deterministic without introducing particle state.
const bubblePositions = [0.12, 0.33, 0.67, 0.86, 0.5, 0.22, 0.77, 0.4, 0.6, 0.05, 0.92, 0.28, 0.72, 0.45] as const
const flocPositions = [0.08, 0.28, 0.52, 0.75, 0.92, 0.18, 0.4, 0.64, 0.84, 0.35, 0.56, 0.7] as const

export function ReactionEffectsVisual({ effects, layout, presentation = completedPresentation }: { effects: readonly ReactionEffect[]; layout: ContentsLayout; presentation?: ReactionPresentation }) {
  const liquidClipId = useId()
  const { x, width, surface, bottom, height } = layout
  const solidSample = effects.some((effect) => effect.type === 'gas' && effect.context === 'heated-solid')
  if (effects.length === 0) return null
  return <g className="reaction-effects" stroke="none">
    <defs><clipPath id={liquidClipId}><rect x={x} y={solidSample ? bottom - 55 : surface} width={width} height={solidSample ? 55 : height} /></clipPath></defs>
    <g clipPath={`url(#${liquidClipId})`}>
      {effects.map((effect) => {
        const active = effectIsActive(effect.type, presentation)
        const duration = { '--effect-duration': `${effectDurationMs[effect.type]}ms` } as CSSProperties
        switch (effect.type) {
          case 'precipitate': { const style = precipitateStyle(effect.texture); return (
            <g key={effect.id} data-reaction-effect="precipitate" data-precipitate-texture={effect.texture} className={`reaction-precipitate${active ? '' : ' is-settled'}`} fill={precipitateColors[effect.color]} style={duration}>
              {active && <g className="precipitate-cloud">
                <rect x={x} y={surface} width={width} height={height} fillOpacity="0.48" />
                {flocPositions.slice(0, 6).map((offset, index) => <ellipse key={offset}
                  cx={x + width * offset} cy={surface + height * (0.25 + index % 3 * 0.22)}
                  rx={width * 0.25} ry={height * 0.24} fillOpacity="0.45" stroke="#62736b" strokeOpacity="0.18" strokeWidth="0.4" />)}
              </g>}
              <g className="precipitate-bed">
                <path d={`M${x} ${bottom - 5}l${width * 0.15}-1 ${width * 0.15} 0.8 ${width * 0.2}-1.6 ${width * 0.2} 1 ${width * 0.15}-0.7 ${width * 0.15} 1.5v7H${x}Z`}
                  stroke={style.edgeColor} strokeOpacity="0.85" strokeWidth={style.edgeWidth} />
                <path className="deposit-texture" d={`M${x + 3} ${bottom - 3}h${width * 0.2}m3 1h${width * 0.15}m3-1h${width * 0.2}`}
                  fill="none" stroke="#62736b" strokeOpacity="0.4" strokeWidth="0.6" />
              </g>
              {flocPositions.slice(0, style.clumps).map((offset, index) => <path key={offset} className="precipitate-particle"
                d={`M${x + 2 + (width - 4) * offset} ${bottom - 5 - index % 3}l${-0.7 * style.size}${-0.5 * style.size} ${0.25 * style.size}${-0.75 * style.size} ${0.85 * style.size}${-0.2 * style.size} ${0.65 * style.size} ${0.75 * style.size}${-0.35 * style.size} ${0.75 * style.size}Z`}
                stroke={style.edgeColor} strokeOpacity="0.8" strokeWidth={style.edgeWidth * 0.55}
                style={{ '--fall-start': `${-height * (0.45 + index % 3 * 0.1)}px`, '--settle-delay': `${index % 4 * 0.22}s` } as CSSProperties} />)}
            </g>
          )}
          case 'gas': return active && (effect.context === 'immersed-solid' ? <ImmersedGasVisual key={effect.id} effect={effect} layout={layout} /> : (
            <g key={effect.id} data-reaction-effect="gas" data-gas-context={effect.context} data-gas-intensity={effect.intensity}
              className={`reaction-gas${effect.context === 'heated-solid' ? ' is-solid-gas' : ''}`} style={duration}>
              {bubblePositions.slice(0, bubbleCount(effect.context === 'heated-solid' ? 'heated-solid' : 'liquid', effect.intensity)).map((offset, index) => {
                const cx = x + 3 + (width - 6) * offset
                const fromSolid = effect.context === 'heated-solid'
                const cy = bottom - (fromSolid ? 9 : 4) - index % 3
                const radius = 1.3 + index % 3 * 0.5
                const timing = { '--bubble-delay': `${-index * 0.47}s`, '--bubble-duration': `${(fromSolid ? 3.6 : 2.2) + index % 3 * 0.35}s` } as CSSProperties
                return <g key={offset} style={timing}>
                  <g className="reaction-bubble" style={{ '--bubble-rise': `${(solidSample ? bottom - 48 : surface + 2) - cy}px`, '--bubble-sway': `${index % 2 ? 1 : -1}px` } as CSSProperties}>
                    <circle cx={cx} cy={cy} r={radius} fill={fromSolid ? 'none' : '#fffefa'} fillOpacity="0.3" stroke="#628794" strokeWidth="0.65" />
                    {!fromSolid && <circle cx={cx - radius * 0.3} cy={cy - radius * 0.35} r={radius * 0.28} fill="#fffefa" />}
                  </g>
                  {!fromSolid && <ellipse className="bubble-surface-ring" cx={cx} cy={surface + 0.7} rx={radius * 1.3} ry="0.65"
                    fill="none" stroke="#628794" strokeWidth="0.5" />}
                </g>
              })}
            </g>
          ))
          case 'solid-color-change':
          case 'solution-color-change':
          case 'surface-deposit': return null // Shared material composition owns these persistent effects.
          case 'temperature-rise': return active && (
            <g key={effect.id} data-reaction-effect="temperature-rise" className="reaction-warmth"
              transform={`translate(${x + width / 2}, ${surface + height / 2})`} style={duration}>
              {/* An explicit teaching symbol, not steam, a measured value or liquid color. */}
              <path d="M-2 3V-5a2 2 0 0 1 4 0v8a4 4 0 1 1-4 0Z" fill="#fffefa" stroke="#9c703a" strokeWidth="0.8" />
              <circle cx="0" cy="6" r="2" fill="#bc8545" />
              <path className="warmth-indicator" d="M0 6V-3M7 4V-4m-2 2 2-2 2 2" fill="none" stroke="#bc8545" strokeWidth="1.2" />
            </g>
          )
        }
      })}
    </g>
  </g>
}
