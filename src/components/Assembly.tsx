'use client'

import Image from 'next/image'
import { useState } from 'react'

// Each pass shares the same orthographic camera. Collapse along its projected axis.
const parts = [
  ['shaft', 1.88],
  ['wheel', 0.54],
  ['flange', -0.48],
  ['bearing', -1.38],
  ['fixings', -2.36],
] as const

export function Assembly() {
  const [exploded, setExploded] = useState(true)
  return (
    <figure className="assembly">
      <div
        className={exploded ? 'illustration' : 'illustration closed'}
        role="img"
        aria-label={
          exploded
            ? 'Exploded helical gear assembly with an orange bearing housing'
            : 'Assembled helical gear and bearing'
        }
      >
        <svg viewBox="0 0 730 576" aria-hidden="true" className="drawing">
          <path d="M15 507L710 72" strokeDasharray="15 4 3 4" />
          <path d="M90 82h14m-7-7v14m563 318h14m-7-7v14M530 55h14m-7-7v14M54 235h14m-7-7v14" />
        </svg>
        {parts.map(([name, distance]) => (
          <Image
            key={name}
            priority
            unoptimized
            width={1520}
            height={1200}
            alt=""
            src={'/drive/' + name + '.webp'}
            style={{
              transform: exploded
                ? 'translate(0, 0)'
                : `translate(${-11.402 * distance}%,${9.025 * distance}%)`,
            }}
          />
        ))}
        <Image
          src="/drive/assembled.webp"
          unoptimized
          loading="eager"
          width={1520}
          height={1200}
          alt=""
          className="finished"
        />
        <svg
          className={'leaders ' + (exploded ? '' : 'hidden-lines')}
          viewBox="0 0 730 576"
          aria-hidden="true"
        >
          <path d="M308 176 242 110H116M487 384l63 63h130M237 327l-58-58H56" />
          <g>
            <circle cx="308" cy="176" r="5" />
            <circle cx="487" cy="384" r="5" />
            <circle cx="237" cy="327" r="5" />
          </g>
          <text x="116" y="98">
            HELICAL GEAR
          </text>
          <text x="679" y="434" textAnchor="end">
            32 TEETH
          </text>
          <text x="56" y="257">
            HOUSING
          </text>
        </svg>
      </div>
      <figcaption aria-label="Assembly view">
        {[false, true].map((state) => (
          <button
            key={String(state)}
            type="button"
            aria-pressed={exploded === state}
            onClick={() => setExploded(state)}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              stroke="currentColor"
              fill="none"
              strokeWidth="1.6"
              strokeLinejoin="round"
            >
              <path
                d={
                  state
                    ? 'M2 7 12 2 22 7 12 12ZM2 12l10 5 10-5M2 17l10 5 10-5'
                    : 'M2.5 7 12 2 21.5 7v10L12 22 2.5 17ZM2.5 7l9.5 5 9.5-5M12 12v10'
                }
              />
            </svg>
            {state ? 'Exploded' : 'Assembled'}
          </button>
        ))}
      </figcaption>
    </figure>
  )
}
